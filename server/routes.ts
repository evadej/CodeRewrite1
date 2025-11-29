import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { caseSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/cases", async (_req, res) => {
    try {
      const cases = await storage.getCases();
      res.json({ cases });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cases" });
    }
  });

  app.get("/api/cases/:id", async (req, res) => {
    try {
      const caseItem = await storage.getCaseById(req.params.id);
      if (!caseItem) {
        return res.status(404).json({ error: "Case not found" });
      }
      res.json({ case: caseItem });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch case" });
    }
  });

  app.post("/api/cases", async (req, res) => {
    try {
      const payload = req.body;
      const merged = {
        ...payload,
        id: payload.id,
        tag: typeof payload.tag === "string" ? payload.tag : "",
        drops: payload.drops ?? [
          { name: `Выигрыш ${payload.name}`, chance: 100, rarity: payload.rarity },
        ],
      };
      const validated = caseSchema.parse(merged);
      const saved = await storage.upsertCase(validated);
      res.status(201).json({ case: saved });
    } catch (error: any) {
      res.status(400).json({ error: error?.message ?? "Invalid payload" });
    }
  });

  app.put("/api/cases/:id", async (req, res) => {
    try {
      const payload = req.body;
      const merged = {
        ...payload,
        id: req.params.id,
        tag: typeof payload.tag === "string" ? payload.tag : "",
        drops: payload.drops ?? [
          { name: `Выигрыш ${payload.name}`, chance: 100, rarity: payload.rarity },
        ],
      };
      const validated = caseSchema.parse(merged);
      const saved = await storage.upsertCase(validated);
      res.json({ case: saved });
    } catch (error: any) {
      res.status(400).json({ error: error?.message ?? "Invalid payload" });
    }
  });

  app.delete("/api/cases/:id", async (req, res) => {
    try {
      const removed = await storage.deleteCase(req.params.id);
      if (!removed) {
        return res.status(404).json({ error: "Case not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete case" });
    }
  });

  app.post("/api/open/:caseId", async (req, res) => {
    try {
      const caseItem = await storage.getCaseById(req.params.caseId);
      if (!caseItem) {
        return res.status(404).json({ error: "Case not found" });
      }

      const drop = await storage.rollDrop(caseItem);
      res.json({ drop, case: caseItem });
    } catch (error) {
      res.status(500).json({ error: "Failed to open case" });
    }
  });

  return httpServer;
}
