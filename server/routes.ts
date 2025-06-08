import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEarlyAccessSignupSchema, insertInvestorInterestSchema } from "@shared/schema";
import { z } from "zod";
import ExcelJS from "exceljs";
import { sendPartnerNotification } from "./email";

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
      
      // Send email notification to admin
      const emailSent = await sendPartnerNotification({
        name: validatedData.name,
        email: validatedData.email,
        message: validatedData.message,
      });
      
      if (!emailSent) {
        console.error("Failed to send email notification for partner interest");
      }
      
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

  // Excel Export Endpoint
  app.get("/api/export/excel", async (req, res) => {
    try {
      // Fetch all data
      const earlyAccessData = await storage.getEarlyAccessSignups();
      const investorData = await storage.getInvestorInterests();

      // Create workbook
      const workbook = new ExcelJS.Workbook();
      
      // Early Access Sheet
      const earlyAccessSheet = workbook.addWorksheet("Early Access Signups");
      earlyAccessSheet.columns = [
        { header: "ID", key: "id", width: 10 },
        { header: "Email", key: "email", width: 30 },
        { header: "User Type", key: "userType", width: 20 },
        { header: "Newsletter", key: "newsletter", width: 15 },
        { header: "Created At", key: "createdAt", width: 20 }
      ];
      
      earlyAccessData.forEach(signup => {
        earlyAccessSheet.addRow({
          id: signup.id,
          email: signup.email,
          userType: signup.userType,
          newsletter: signup.newsletter ? "Yes" : "No",
          createdAt: signup.createdAt?.toISOString().split('T')[0] || ""
        });
      });

      // Partner Interest Sheet
      const partnerSheet = workbook.addWorksheet("Partner Interest");
      partnerSheet.columns = [
        { header: "ID", key: "id", width: 10 },
        { header: "Name", key: "name", width: 25 },
        { header: "Email", key: "email", width: 30 },
        { header: "Message", key: "message", width: 40 },
        { header: "Created At", key: "createdAt", width: 20 }
      ];
      
      investorData.forEach(interest => {
        partnerSheet.addRow({
          id: interest.id,
          name: interest.name,
          email: interest.email,
          message: interest.message || "",
          createdAt: interest.createdAt?.toISOString().split('T')[0] || ""
        });
      });

      // Style headers
      [earlyAccessSheet, partnerSheet].forEach(sheet => {
        sheet.getRow(1).eachCell(cell => {
          cell.font = { bold: true };
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFE0E0E0' }
          };
        });
      });

      // Set response headers
      const fileName = `ziqsy-form-data-${new Date().toISOString().split('T')[0]}.xlsx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

      // Write to response
      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      console.error("Excel export error:", error);
      res.status(500).json({ message: "Failed to export data" });
    }
  });

  // Serve documentation download
  app.get("/download-documentation", (req, res) => {
    try {
      const fs = require('fs');
      const path = require('path');
      const htmlPath = path.join(process.cwd(), "website-documentation.html");
      
      if (fs.existsSync(htmlPath)) {
        res.setHeader('Content-Type', 'text/html');
        res.setHeader('Content-Disposition', 'attachment; filename="ziqsy-website-documentation.html"');
        res.sendFile(htmlPath);
      } else {
        res.status(404).send('Documentation file not found');
      }
    } catch (error) {
      console.error("Documentation download error:", error);
      res.status(500).send('Error downloading documentation');
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
