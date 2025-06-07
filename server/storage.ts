import { 
  users, 
  earlyAccessSignups,
  investorInterests,
  type User, 
  type InsertUser,
  type EarlyAccessSignup,
  type InsertEarlyAccessSignup,
  type InvestorInterest,
  type InsertInvestorInterest
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createEarlyAccessSignup(signup: InsertEarlyAccessSignup): Promise<EarlyAccessSignup>;
  getEarlyAccessSignups(): Promise<EarlyAccessSignup[]>;
  getEarlyAccessSignupByEmail(email: string): Promise<EarlyAccessSignup | undefined>;
  
  createInvestorInterest(interest: InsertInvestorInterest): Promise<InvestorInterest>;
  getInvestorInterests(): Promise<InvestorInterest[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createEarlyAccessSignup(insertSignup: InsertEarlyAccessSignup): Promise<EarlyAccessSignup> {
    const [signup] = await db
      .insert(earlyAccessSignups)
      .values(insertSignup)
      .returning();
    return signup;
  }

  async getEarlyAccessSignups(): Promise<EarlyAccessSignup[]> {
    return await db.select().from(earlyAccessSignups);
  }

  async getEarlyAccessSignupByEmail(email: string): Promise<EarlyAccessSignup | undefined> {
    const [signup] = await db.select().from(earlyAccessSignups).where(eq(earlyAccessSignups.email, email));
    return signup || undefined;
  }

  async createInvestorInterest(insertInterest: InsertInvestorInterest): Promise<InvestorInterest> {
    const [interest] = await db
      .insert(investorInterests)
      .values(insertInterest)
      .returning();
    return interest;
  }

  async getInvestorInterests(): Promise<InvestorInterest[]> {
    return await db.select().from(investorInterests);
  }
}

export const storage = new DatabaseStorage();
