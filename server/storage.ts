import { type Book, type BookPage, type InsertBook, type InsertBookPage, goodToGoBook, goodToGoPages, mttBook, mttPages, hereBook, herePages } from "@shared/schema";

export interface Subscriber {
  email: string;
  hasAccess: boolean;
  stripeCustomerId?: string;
  stripePaymentIntentId?: string;
  createdAt: Date;
}

export interface IStorage {
  getBook(id: string): Promise<Book | undefined>;
  getBookBySlug(slug: string): Promise<Book | undefined>;
  getBookPages(bookId: string): Promise<BookPage[]>;
  createBook(book: InsertBook): Promise<Book>;
  createBookPage(page: InsertBookPage): Promise<BookPage>;
  getAllBooks(): Promise<Book[]>;
  
  // Subscriber management
  createSubscriber(email: string): Promise<Subscriber>;
  getSubscriber(email: string): Promise<Subscriber | undefined>;
  grantAccess(email: string, stripePaymentIntentId: string): Promise<Subscriber>;
  hasAccess(email: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private books: Map<string, Book>;
  private bookPages: Map<string, BookPage[]>;
  private subscribers: Map<string, Subscriber>;

  constructor() {
    this.books = new Map();
    this.bookPages = new Map();
    this.subscribers = new Map();
    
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

  async createSubscriber(email: string): Promise<Subscriber> {
    const subscriber: Subscriber = {
      email,
      hasAccess: false,
      createdAt: new Date(),
    };
    this.subscribers.set(email.toLowerCase(), subscriber);
    return subscriber;
  }

  async getSubscriber(email: string): Promise<Subscriber | undefined> {
    return this.subscribers.get(email.toLowerCase());
  }

  async grantAccess(email: string, stripePaymentIntentId: string): Promise<Subscriber> {
    const subscriber = this.subscribers.get(email.toLowerCase());
    if (!subscriber) {
      throw new Error('Subscriber not found');
    }
    subscriber.hasAccess = true;
    subscriber.stripePaymentIntentId = stripePaymentIntentId;
    return subscriber;
  }

  async hasAccess(email: string): Promise<boolean> {
    const subscriber = this.subscribers.get(email.toLowerCase());
    return subscriber?.hasAccess ?? false;
  }
}

export const storage = new MemStorage();
