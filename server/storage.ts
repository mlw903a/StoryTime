import { type Book, type BookPage, type InsertBook, type InsertBookPage, goodToGoBook, goodToGoPages, mttBook, mttPages, hereBook, herePages } from "@shared/schema";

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
    
    // Initialize with book data
    this.books.set(goodToGoBook.id, goodToGoBook);
    this.bookPages.set(goodToGoBook.id, goodToGoPages);
    
    this.books.set(mttBook.id, mttBook);
    this.bookPages.set(mttBook.id, mttPages);
    
    this.books.set(hereBook.id, hereBook);
    this.bookPages.set(hereBook.id, herePages);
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
      id: `book-${Date.now()}`,
      title: insertBook.title,
      slug: insertBook.slug,
      description: insertBook.description ?? null,
      ageRange: insertBook.ageRange ?? null,
      totalPages: insertBook.totalPages,
      coverImage: insertBook.coverImage ?? null,
      settings: insertBook.settings ?? null,
    };
    this.books.set(book.id, book);
    return book;
  }

  async createBookPage(insertPage: InsertBookPage): Promise<BookPage> {
    const page: BookPage = {
      id: `page-${Date.now()}`,
      bookId: insertPage.bookId,
      pageNumber: insertPage.pageNumber,
      imageUrl: insertPage.imageUrl,
      audioUrl: insertPage.audioUrl ?? null,
      text: insertPage.text ?? null,
      altText: insertPage.altText ?? null,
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
