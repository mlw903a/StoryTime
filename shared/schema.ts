import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const books = pgTable("books", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  ageRange: text("age_range"),
  totalPages: integer("total_pages").notNull(),
  coverImage: text("cover_image"),
  settings: json("settings").$type<BookSettings>().default({
    autoAdvance: true,
    showText: true,
    playbackSpeed: 1.0
  }),
});

export const bookPages = pgTable("book_pages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  bookId: varchar("book_id").notNull().references(() => books.id),
  pageNumber: integer("page_number").notNull(),
  imageUrl: text("image_url").notNull(),
  audioUrl: text("audio_url"),
  text: text("text"),
  altText: text("alt_text"),
});

export type BookSettings = {
  autoAdvance: boolean;
  showText: boolean;
  playbackSpeed: number;
};

export const insertBookSchema = createInsertSchema(books).omit({
  id: true,
});

export const insertBookPageSchema = createInsertSchema(bookPages).omit({
  id: true,
});

export type InsertBook = z.infer<typeof insertBookSchema>;
export type InsertBookPage = z.infer<typeof insertBookPageSchema>;
export type Book = typeof books.$inferSelect;
export type BookPage = typeof bookPages.$inferSelect;

// Static data for Good to Go book
export const goodToGoBook: Book = {
  id: "good-to-go-1",
  title: "Good to Go",
  slug: "good-to-go",
  description: "The story of Gilly-Ann and her beloved blue boots",
  ageRange: "5-9 years",
  totalPages: 26,
  coverImage: "/images/good-to-go-cover.jpg",
  settings: {
    autoAdvance: true,
    showText: true,
    playbackSpeed: 1.0
  }
};

export const goodToGoPages: BookPage[] = Array.from({ length: 26 }, (_, i) => ({
  id: `page-${i + 1}`,
  bookId: "good-to-go-1",
  pageNumber: i + 1,
  imageUrl: `/images/good-to-go-page-${i + 1}.jpg`,
  audioUrl: `/audio/good-to-go-page-${i + 1}.mp3`,
  text: `Story text for page ${i + 1}`,
  altText: `Good to Go story page ${i + 1}`
}));
