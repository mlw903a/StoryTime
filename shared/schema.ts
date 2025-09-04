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
  totalPages: 3,
  coverImage: "/images/good-to-go-cover.jpg",
  settings: {
    autoAdvance: true,
    showText: true,
    playbackSpeed: 1.0
  }
};

export const goodToGoPages: BookPage[] = [
  {
    id: "page-1",
    bookId: "good-to-go-1",
    pageNumber: 1,
    imageUrl: "/images/good-to-go-page-1.jpg",
    audioUrl: "/audio/good-to-go-page-1.mp3",
    text: "The first thing Gilly-Ann would do when her bare bottomed feet brushed the bright red rug was to reach for her bluest blue, blue socks, a green dress with bows, and the only pair of boots that could go as far as Gilly-Ann. But this morning when she reached for her boots...Gilly-Ann saw light brown freckles on the bright blue toes. When she tried to wipe them away, the freckles grew!",
    altText: "Gilly-Ann sitting on the floor putting on her blue boots, noticing freckles on them"
  },
  {
    id: "page-2", 
    bookId: "good-to-go-1",
    pageNumber: 2,
    imageUrl: "/images/good-to-go-page-2.jpg",
    audioUrl: "/audio/good-to-go-page-2.mp3",
    text: "With her right boot in one hand and her left in the other, she raced to the breakfast table. Momsy and Pops were just sitting down to blueberry muffins and orange cheese eggs. \"Look!\" she howled. \"When I clean my boots, the dirt gets bigger!\" \"Gilly-Ann,\" Pops corrected quietly, \"say good morning and sit down.\" Gilly-Ann sat down. Momsy reached for a boot to take a look. \"You can't clean the dirt away because it isn't dirt. These boots are getting a little worn. That's what happens when you wear them every day.\" \"I need new boots,\" Gilly-Ann announced through a mouth of spongy eggs.",
    altText: "Family breakfast scene with Gilly-Ann showing her boots to parents and dog present"
  },
  {
    id: "page-3",
    bookId: "good-to-go-1", 
    pageNumber: 3,
    imageUrl: "/images/good-to-go-page-3.jpg",
    audioUrl: "/audio/good-to-go-page-3.mp3",
    text: "\"Nonsense,\" said Pops. \"Those boots have many miles left to run.\" Gilly-Ann stopped eating. She might not even have swallowed. How could she wear boots that had freckles on the toes? But she waited until... she heard the door close. Pops had left for work.",
    altText: "Pops and Momsy having a conversation about the boots while Gilly-Ann listens"
  }
];
