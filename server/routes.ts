import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import Stripe from "stripe";
import { setupAuth, isAuthenticated } from "./localAuth";

// Initialize Stripe (optional for local development)
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== 'sk_test_dummy_key_for_local_dev') {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16",
  });
}

// Server-side price constant (in cents)
const SUBSCRIPTION_PRICE_CENTS = 999; // $9.99

// Email whitelist for free access (admin can grant free subscriptions)
// Note: All emails are automatically normalized to lowercase for comparison
const FREE_ACCESS_EMAILS = [
  'test-free@example.com',  // Test email for whitelist functionality
  'zane@oceanbags.com',     // Free access for Zane
  'mark@oceanbags.com',     // Free access for Mark
  // Add emails here to grant free access without payment
  // Example: 'admin@example.com', 'teacher@school.edu'
].map(email => email.toLowerCase());

// Mailchimp configuration (optional for local development)
let MAILCHIMP_API_KEY: string | null = null;
let MAILCHIMP_DC: string | null = null;
if (process.env.MAILCHIMP_API_KEY && process.env.MAILCHIMP_API_KEY !== 'dummy_key_for_local_dev') {
  MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
  MAILCHIMP_DC = MAILCHIMP_API_KEY.split('-')[1];
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Replit Auth (IMPORTANT: must be called before routes)
  await setupAuth(app);

  // Auth route - get current user
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Get all books
  app.get("/api/books", async (req, res) => {
    try {
      const books = await storage.getAllBooks();
      res.json(books);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch books" });
    }
  });

  // Get book by slug
  app.get("/api/books/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const book = await storage.getBookBySlug(slug);
      
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      
      res.json(book);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch book" });
    }
  });

  // Get book pages
  app.get("/api/books/:bookId/pages", async (req, res) => {
    try {
      const { bookId } = req.params;
      const pages = await storage.getBookPages(bookId);
      res.json(pages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch book pages" });
    }
  });

  // Get book pages by slug
  app.get("/api/books/slug/:slug/pages", async (req, res) => {
    try {
      const { slug } = req.params;
      const book = await storage.getBookBySlug(slug);
      
      if (!book) {
        return res.status(404).json({ error: "Book not found" });
      }
      
      const pages = await storage.getBookPages(book.id);
      res.json(pages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch book pages" });
    }
  });

  // Subscribe email to Mailchimp and create subscriber (requires authentication)
  app.post("/api/subscribe", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const email = user?.email || req.body.email;
      
      if (!email || !z.string().email().safeParse(email).success) {
        return res.status(400).json({ error: "Valid email is required" });
      }

      // Add to Mailchimp
      const mailchimpResponse = await fetch(
        `https://${MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${Buffer.from(`anystring:${MAILCHIMP_API_KEY}`).toString('base64')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email_address: email,
            status: 'subscribed',
          }),
        }
      );

      const mailchimpData = await mailchimpResponse.json();
      
      if (!mailchimpResponse.ok && mailchimpData.title !== 'Member Exists') {
        console.error('Mailchimp error:', mailchimpData);
        return res.status(500).json({ error: "Failed to subscribe to mailing list" });
      }

      // Create subscriber in our storage linked to user
      const existingSubscriber = await storage.getSubscriber(email);
      if (!existingSubscriber) {
        await storage.createSubscriber(email, userId);
      }

      res.json({ success: true, message: "Email subscribed successfully" });
    } catch (error: any) {
      console.error('Subscribe error:', error);
      res.status(500).json({ error: "Failed to subscribe: " + error.message });
    }
  });

  // Check if email is whitelisted and grant free access (requires authentication)
  app.post("/api/check-whitelist", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const email = user?.email || req.body.email;
      
      if (!email || !z.string().email().safeParse(email).success) {
        return res.status(400).json({ error: "Valid email is required" });
      }

      // Check if email is in whitelist
      const isWhitelisted = FREE_ACCESS_EMAILS.includes(email.toLowerCase());
      
      if (isWhitelisted) {
        // Ensure subscriber exists and linked to user
        let subscriber = await storage.getSubscriber(email);
        if (!subscriber) {
          subscriber = await storage.createSubscriber(email, userId);
        }

        // Grant free access with special payment ID
        await storage.grantAccess(email, 'whitelist-free-access', userId);

        return res.json({ 
          isWhitelisted: true, 
          hasAccess: true,
          message: "Free access granted"
        });
      }

      res.json({ 
        isWhitelisted: false, 
        hasAccess: false 
      });
    } catch (error: any) {
      console.error('Whitelist check error:', error);
      res.status(500).json({ error: "Failed to check whitelist: " + error.message });
    }
  });

  // Create Stripe payment intent for one-time purchase (requires authentication)
  app.post("/api/create-payment", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const email = user?.email || req.body.email;
      
      if (!email || !z.string().email().safeParse(email).success) {
        return res.status(400).json({ error: "Valid email is required" });
      }

      // Ensure subscriber exists and linked to user
      let subscriber = await storage.getSubscriber(email);
      if (!subscriber) {
        subscriber = await storage.createSubscriber(email, userId);
      }

      // Create Stripe payment intent with server-defined price
      const paymentIntent = await stripe.paymentIntents.create({
        amount: SUBSCRIPTION_PRICE_CENTS,
        currency: "usd",
        metadata: {
          email,
          userId,
        },
      });

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id 
      });
    } catch (error: any) {
      console.error('Payment creation error:', error);
      res.status(500).json({ error: "Failed to create payment: " + error.message });
    }
  });

  // Confirm payment and grant access (requires authentication)
  app.post("/api/confirm-payment", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const email = user?.email || req.body.email;
      const { paymentIntentId } = req.body;
      
      if (!email || !paymentIntentId) {
        return res.status(400).json({ error: "Email and payment intent ID are required" });
      }

      // Verify payment with Stripe
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      // Validate payment details
      if (paymentIntent.status !== 'succeeded') {
        return res.status(400).json({ error: "Payment not completed" });
      }
      
      if (paymentIntent.amount !== SUBSCRIPTION_PRICE_CENTS) {
        return res.status(400).json({ error: "Invalid payment amount" });
      }
      
      if (paymentIntent.currency !== 'usd') {
        return res.status(400).json({ error: "Invalid currency" });
      }
      
      if (paymentIntent.metadata.email !== email) {
        return res.status(400).json({ error: "Email mismatch" });
      }

      // Grant access linked to user
      await storage.grantAccess(email, paymentIntentId, userId);

      res.json({ success: true, hasAccess: true });
    } catch (error: any) {
      console.error('Payment confirmation error:', error);
      res.status(500).json({ error: "Failed to confirm payment: " + error.message });
    }
  });

  // Check if current authenticated user has access
  app.get("/api/check-access", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const hasAccess = await storage.hasAccessByUserId(userId);
      res.json({ hasAccess });
    } catch (error) {
      res.status(500).json({ error: "Failed to check access" });
    }
  });

  // Legacy endpoint - check if user has access by email (kept for backwards compatibility)
  app.get("/api/check-access/:email", async (req, res) => {
    try {
      const { email } = req.params;
      const hasAccess = await storage.hasAccess(email);
      res.json({ hasAccess });
    } catch (error) {
      res.status(500).json({ error: "Failed to check access" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
