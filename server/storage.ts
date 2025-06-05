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

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private earlyAccessSignups: Map<number, EarlyAccessSignup>;
  private investorInterests: Map<number, InvestorInterest>;
  private currentUserId: number;
  private currentSignupId: number;
  private currentInterestId: number;

  constructor() {
    this.users = new Map();
    this.earlyAccessSignups = new Map();
    this.investorInterests = new Map();
    this.currentUserId = 1;
    this.currentSignupId = 1;
    this.currentInterestId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createEarlyAccessSignup(insertSignup: InsertEarlyAccessSignup): Promise<EarlyAccessSignup> {
    const id = this.currentSignupId++;
    const signup: EarlyAccessSignup = { 
      id, 
      email: insertSignup.email,
      userType: insertSignup.userType,
      newsletter: insertSignup.newsletter ?? false,
      createdAt: new Date() 
    };
    this.earlyAccessSignups.set(id, signup);
    return signup;
  }

  async getEarlyAccessSignups(): Promise<EarlyAccessSignup[]> {
    return Array.from(this.earlyAccessSignups.values());
  }

  async getEarlyAccessSignupByEmail(email: string): Promise<EarlyAccessSignup | undefined> {
    return Array.from(this.earlyAccessSignups.values()).find(
      (signup) => signup.email === email,
    );
  }

  async createInvestorInterest(insertInterest: InsertInvestorInterest): Promise<InvestorInterest> {
    const id = this.currentInterestId++;
    const interest: InvestorInterest = { 
      id, 
      name: insertInterest.name,
      email: insertInterest.email,
      investmentRange: insertInterest.investmentRange,
      message: insertInterest.message ?? null,
      createdAt: new Date() 
    };
    this.investorInterests.set(id, interest);
    return interest;
  }

  async getInvestorInterests(): Promise<InvestorInterest[]> {
    return Array.from(this.investorInterests.values());
  }
}

export const storage = new MemStorage();
