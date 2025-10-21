import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, json, timestamp, index, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Replit Auth: Session storage table
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Replit Auth: User storage table
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Subscribers table - links users to their subscriptions
export const subscribers = pgTable("subscribers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  email: varchar("email").notNull().unique(),
  hasAccess: boolean("has_access").default(false),
  paymentId: varchar("payment_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Subscriber = typeof subscribers.$inferSelect;
export type InsertSubscriber = typeof subscribers.$inferInsert;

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
  totalPages: 27,
  coverImage: "/images/good-to-go-cover.jpg",
  settings: {
    autoAdvance: true,
    showText: true,
    playbackSpeed: 1.0
  }
};

export const goodToGoPages: BookPage[] = Array.from({ length: 27 }, (_, i) => ({
  id: `page-${i}`,
  bookId: "good-to-go-1",
  pageNumber: i,
  imageUrl: `/images/good-to-go-page-${i}.jpg`,
  audioUrl: `/audio/good-to-go-page-${i}.mp3`,
  text: `Story text for page ${i}`,
  altText: `Good to Go story page ${i}`
}));

// Static data for My Tiny Tiger (MTT) book
export const mttBook: Book = {
  id: "mtt-1",
  title: "My Tiny Tiger",
  slug: "mtt",
  description: "An adorable story about a tiny tiger's adventures",
  ageRange: "3-7 years",
  totalPages: 38,
  coverImage: "/images/mtt-cover.jpg",
  settings: {
    autoAdvance: true,
    showText: true,
    playbackSpeed: 1.0
  }
};

export const mttPages: BookPage[] = Array.from({ length: 38 }, (_, i) => ({
  id: `mtt-page-${i}`,
  bookId: "mtt-1",
  pageNumber: i,
  imageUrl: `/images/mtt-page-${i + 1}.jpg`,
  audioUrl: `/audio/mtt-page-${i + 1}.mp3`,
  text: `My Tiny Tiger story text for page ${i + 1}`,
  altText: `My Tiny Tiger story page ${i + 1}`
}));

// Static data for Here book
export const hereBook: Book = {
  id: "here-1",
  title: "Here",
  slug: "here",
  description: "A beautiful visual story",
  ageRange: "3-8 years",
  totalPages: 23,
  coverImage: "/images/here-cover.jpg",
  settings: {
    autoAdvance: false,
    showText: true,
    playbackSpeed: 1.0
  }
};

export const herePages: BookPage[] = Array.from({ length: 23 }, (_, i) => ({
  id: `here-page-${i}`,
  bookId: "here-1",
  pageNumber: i,
  imageUrl: `/images/here-page-${i}.jpg`,
  audioUrl: null, // No audio for this book
  text: null,
  altText: `Here story page ${i}`
}));
