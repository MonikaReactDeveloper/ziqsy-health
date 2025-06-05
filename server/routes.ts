import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEarlyAccessSignupSchema, insertInvestorInterestSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Early Access Signup
  app.post("/api/early-access", async (req, res) => {
    try {
      const validatedData = insertEarlyAccessSignupSchema.parse(req.body);
      
      // Check if email already exists
      const existingSignup = await storage.getEarlyAccessSignupByEmail(validatedData.email);
      if (existingSignup) {
        return res.status(400).json({ message: "Email already registered for early access" });
      }
      
      const signup = await storage.createEarlyAccessSignup(validatedData);
      res.json({ message: "Successfully joined early access!", signup });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get Early Access Signups (for admin purposes)
  app.get("/api/early-access", async (req, res) => {
    try {
      const signups = await storage.getEarlyAccessSignups();
      res.json(signups);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Investor Interest
  app.post("/api/investor-interest", async (req, res) => {
    try {
      const validatedData = insertInvestorInterestSchema.parse(req.body);
      const interest = await storage.createInvestorInterest(validatedData);
      res.json({ message: "Investor interest submitted successfully!", interest });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get Investor Interests (for admin purposes)
  app.get("/api/investor-interests", async (req, res) => {
    try {
      const interests = await storage.getInvestorInterests();
      res.json(interests);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
