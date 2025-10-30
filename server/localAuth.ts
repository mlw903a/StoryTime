// Simplified auth for local development
import type { Express, RequestHandler } from "express";
import session from "express-session";
import { storage } from "./storage";
import MemoryStore from "memorystore";

export function getSession() {
  const MemoryStoreClass = MemoryStore(session);
  return session({
    secret: process.env.SESSION_SECRET || 'local-development-secret',
    store: new MemoryStoreClass({
      checkPeriod: 86400000 // prune expired entries every 24h
    }),
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // Allow HTTP for local development
      maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
    },
  });
}

// Mock user for local development
const mockUser = {
  claims: {
    sub: 'local-dev-user-123',
    email: 'test@example.com',
    first_name: 'Test',
    last_name: 'User',
    profile_image_url: null,
  },
  access_token: 'mock-access-token',
  refresh_token: 'mock-refresh-token',
  expires_at: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
};

export async function setupAuth(app: Express) {
  app.use(getSession());

  // Mock login endpoint for local development
  app.get("/api/login", async (req, res) => {
    // Create or update user in storage
    await storage.upsertUser({
      id: mockUser.claims.sub,
      email: mockUser.claims.email,
      firstName: mockUser.claims.first_name,
      lastName: mockUser.claims.last_name,
      profileImageUrl: mockUser.claims.profile_image_url,
    });

    // Set session
    req.session.user = mockUser;
    res.redirect('/');
  });

  // Mock callback endpoint
  app.get("/api/callback", (req, res) => {
    res.redirect('/');
  });

  // Logout endpoint
  app.get("/api/logout", (req, res) => {
    req.session.destroy(() => {
      res.redirect('/');
    });
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.session?.user;

  if (!user || !user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now > user.expires_at) {
    return res.status(401).json({ message: "Session expired" });
  }

  // Attach user to request for compatibility
  req.user = user;
  return next();
};
