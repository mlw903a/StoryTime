import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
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

  const httpServer = createServer(app);
  return httpServer;
}
