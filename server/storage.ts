import { 
  type Book, 
  type BookPage, 
  type InsertBook, 
  type InsertBookPage, 
  type User,
  type UpsertUser,
  type Subscriber as DBSubscriber,
  goodToGoBook, 
  goodToGoPages, 
  mttBook, 
  mttPages, 
  hereBook, 
  herePages 
} from "@shared/schema";

// In-memory representation of subscriber
export interface Subscriber {
  userId?: string;
  email: string;
  hasAccess: boolean;
  stripePaymentIntentId?: string;
  createdAt: Date;
}

export interface IStorage {
  // Book operations
  getBook(id: string): Promise<Book | undefined>;
  getBookBySlug(slug: string): Promise<Book | undefined>;
  getBookPages(bookId: string): Promise<BookPage[]>;
  createBook(book: InsertBook): Promise<Book>;
  createBookPage(page: InsertBookPage): Promise<BookPage>;
  getAllBooks(): Promise<Book[]>;
  
  // User operations (Replit Auth - IMPORTANT: mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Subscriber management
  createSubscriber(email: string, userId?: string): Promise<Subscriber>;
  getSubscriber(email: string): Promise<Subscriber | undefined>;
  getSubscriberByUserId(userId: string): Promise<Subscriber | undefined>;
  grantAccess(email: string, stripePaymentIntentId: string, userId?: string): Promise<Subscriber>;
  hasAccess(email: string): Promise<boolean>;
  hasAccessByUserId(userId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private books: Map<string, Book>;
  private bookPages: Map<string, BookPage[]>;
  private subscribers: Map<string, Subscriber>;
  private users: Map<string, User>;

  constructor() {
    this.books = new Map();
    this.bookPages = new Map();
    this.subscribers = new Map();
    this.users = new Map();
    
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

  // User operations (Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id!);
    const now = new Date();
    
    const user: User = {
      id: userData.id!,
      email: userData.email ?? null,
      firstName: userData.firstName ?? null,
      lastName: userData.lastName ?? null,
      profileImageUrl: userData.profileImageUrl ?? null,
      createdAt: existingUser?.createdAt ?? now,
      updatedAt: now,
    };
    
    this.users.set(user.id, user);
    return user;
  }

  // Subscriber operations
  async createSubscriber(email: string, userId?: string): Promise<Subscriber> {
    const subscriber: Subscriber = {
      userId,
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

  async getSubscriberByUserId(userId: string): Promise<Subscriber | undefined> {
    return Array.from(this.subscribers.values()).find(sub => sub.userId === userId);
  }

  async grantAccess(email: string, stripePaymentIntentId: string, userId?: string): Promise<Subscriber> {
    const subscriber = this.subscribers.get(email.toLowerCase());
    if (!subscriber) {
      throw new Error('Subscriber not found');
    }
    subscriber.hasAccess = true;
    subscriber.stripePaymentIntentId = stripePaymentIntentId;
    if (userId) {
      subscriber.userId = userId;
    }
    return subscriber;
  }

  async hasAccess(email: string): Promise<boolean> {
    const subscriber = this.subscribers.get(email.toLowerCase());
    return subscriber?.hasAccess ?? false;
  }

  async hasAccessByUserId(userId: string): Promise<boolean> {
    const subscriber = await this.getSubscriberByUserId(userId);
    return subscriber?.hasAccess ?? false;
  }
}

export const storage = new MemStorage();
