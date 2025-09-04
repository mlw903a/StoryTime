import { type Book, type BookPage, type InsertBook, type InsertBookPage, goodToGoBook, goodToGoPages } from "@shared/schema";

export interface IStorage {
  getBook(id: string): Promise<Book | undefined>;
  getBookBySlug(slug: string): Promise<Book | undefined>;
  getBookPages(bookId: string): Promise<BookPage[]>;
  createBook(book: InsertBook): Promise<Book>;
  createBookPage(page: InsertBookPage): Promise<BookPage>;
  getAllBooks(): Promise<Book[]>;
}

export class MemStorage implements IStorage {
  private books: Map<string, Book>;
  private bookPages: Map<string, BookPage[]>;

  constructor() {
    this.books = new Map();
    this.bookPages = new Map();
    
    // Initialize with Good to Go book data
    this.books.set(goodToGoBook.id, goodToGoBook);
    this.bookPages.set(goodToGoBook.id, goodToGoPages);
  }

  async getBook(id: string): Promise<Book | undefined> {
    return this.books.get(id);
  }

  async getBookBySlug(slug: string): Promise<Book | undefined> {
    return Array.from(this.books.values()).find(book => book.slug === slug);
  }

  async getBookPages(bookId: string): Promise<BookPage[]> {
    return this.bookPages.get(bookId) || [];
  }

  async createBook(insertBook: InsertBook): Promise<Book> {
    const book: Book = {
      ...insertBook,
      id: `book-${Date.now()}`,
    };
    this.books.set(book.id, book);
    return book;
  }

  async createBookPage(insertPage: InsertBookPage): Promise<BookPage> {
    const page: BookPage = {
      ...insertPage,
      id: `page-${Date.now()}`,
    };
    
    const existingPages = this.bookPages.get(insertPage.bookId) || [];
    existingPages.push(page);
    this.bookPages.set(insertPage.bookId, existingPages);
    
    return page;
  }

  async getAllBooks(): Promise<Book[]> {
    return Array.from(this.books.values());
  }
}

export const storage = new MemStorage();
