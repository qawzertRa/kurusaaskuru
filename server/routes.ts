import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSwapSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize price simulation
  storage.simulatePriceUpdates();

  // Get all tokens
  app.get("/api/tokens", async (req, res) => {
    try {
      const tokens = await storage.getAllTokens();
      res.json(tokens);
    } catch (error) {
      console.error("Error fetching tokens:", error);
      res.status(500).json({ error: "Failed to fetch tokens" });
    }
  });

  // Get single token by ID
  app.get("/api/tokens/:id", async (req, res) => {
    try {
      const token = await storage.getToken(req.params.id);
      if (!token) {
        return res.status(404).json({ error: "Token not found" });
      }
      res.json(token);
    } catch (error) {
      console.error("Error fetching token:", error);
      res.status(500).json({ error: "Failed to fetch token" });
    }
  });

  // Create a swap
  app.post("/api/swap", async (req, res) => {
    try {
      const validatedData = insertSwapSchema.parse(req.body);
      
      // Verify tokens exist
      const fromToken = await storage.getToken(validatedData.fromTokenId);
      const toToken = await storage.getToken(validatedData.toTokenId);
      
      if (!fromToken || !toToken) {
        return res.status(400).json({ error: "Invalid token IDs" });
      }

      const swap = await storage.createSwap({
        ...validatedData,
        timestamp: Date.now(),
      });

      res.json({
        success: true,
        swap,
        fromToken,
        toToken,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid swap data", details: error.errors });
      }
      console.error("Error creating swap:", error);
      res.status(500).json({ error: "Failed to create swap" });
    }
  });

  // Get swap quote
  app.post("/api/swap/quote", async (req, res) => {
    try {
      const { fromTokenId, toTokenId, amount } = req.body;
      
      const fromToken = await storage.getToken(fromTokenId);
      const toToken = await storage.getToken(toTokenId);
      
      if (!fromToken || !toToken || !amount || amount <= 0) {
        return res.status(400).json({ error: "Invalid quote request" });
      }

      const rate = fromToken.price / toToken.price;
      const toAmount = amount * rate;
      const priceImpact = 0.1; // Mock 0.1% price impact

      res.json({
        fromToken,
        toToken,
        fromAmount: amount,
        toAmount,
        rate,
        priceImpact,
      });
    } catch (error) {
      console.error("Error calculating quote:", error);
      res.status(500).json({ error: "Failed to calculate quote" });
    }
  });

  // Get all swaps (for history)
  app.get("/api/swaps", async (req, res) => {
    try {
      const swaps = await storage.getAllSwaps();
      res.json(swaps);
    } catch (error) {
      console.error("Error fetching swaps:", error);
      res.status(500).json({ error: "Failed to fetch swaps" });
    }
  });

  // Mock wallet connection endpoint
  app.post("/api/wallet/connect", async (req, res) => {
    try {
      const { walletType } = req.body;
      
      res.json({
        success: true,
        address: `0x${Math.random().toString(16).substring(2, 42)}`,
        walletType: walletType || "privy",
        connected: true,
      });
    } catch (error) {
      console.error("Error connecting wallet:", error);
      res.status(500).json({ error: "Failed to connect wallet" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
