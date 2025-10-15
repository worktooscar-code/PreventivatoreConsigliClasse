import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTeacherCalculationSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create a new calculation
  app.post("/api/calculations", async (req, res) => {
    try {
      const validatedData = insertTeacherCalculationSchema.parse(req.body);
      const calculation = await storage.createCalculation(validatedData);
      res.json(calculation);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        console.error("Failed to create calculation:", error);
        res.status(500).json({ error: "Failed to save calculation" });
      }
    }
  });

  // Get all calculations
  app.get("/api/calculations", async (req, res) => {
    try {
      const calculations = await storage.getCalculations();
      res.json(calculations);
    } catch (error) {
      console.error("Failed to fetch calculations:", error);
      res.status(500).json({ error: "Failed to fetch calculations" });
    }
  });

  // Get calculation by ID
  app.get("/api/calculations/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({ error: "Invalid ID parameter" });
        return;
      }
      
      const calculation = await storage.getCalculationById(id);
      if (!calculation) {
        res.status(404).json({ error: "Calculation not found" });
        return;
      }
      res.json(calculation);
    } catch (error) {
      console.error("Failed to fetch calculation:", error);
      res.status(500).json({ error: "Failed to fetch calculation" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
