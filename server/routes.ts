import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertProductAttributeSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Products routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const product = await storage.getProduct(id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ message: "Invalid product data" });
    }
  });

  app.patch("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      const product = await storage.updateProduct(id, updates);
      res.json(product);
    } catch (error) {
      res.status(400).json({ message: "Failed to update product" });
    }
  });

  // Product attributes routes
  app.get("/api/products/:id/attributes", async (req, res) => {
    try {
      const productId = parseInt(req.params.id);
      const attributes = await storage.getProductAttributes(productId);
      res.json(attributes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product attributes" });
    }
  });

  app.post("/api/products/:id/attributes", async (req, res) => {
    try {
      const productId = parseInt(req.params.id);
      const validatedData = insertProductAttributeSchema.parse({
        ...req.body,
        productId,
      });
      const attribute = await storage.createProductAttribute(validatedData);
      res.status(201).json(attribute);
    } catch (error) {
      res.status(400).json({ message: "Invalid attribute data" });
    }
  });

  // Verification batches routes
  app.get("/api/verification-batches", async (req, res) => {
    try {
      const batches = await storage.getVerificationBatches();
      res.json(batches);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch verification batches" });
    }
  });

  // Dashboard stats endpoint
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const products = await storage.getProducts();
      const totalProducts = products.length;
      const completedProducts = products.filter(p => 
        p.categoryStatus === "approved" && p.attributeStatus === "completed"
      ).length;
      const pendingProducts = totalProducts - completedProducts;
      const completionRate = totalProducts > 0 ? (completedProducts / totalProducts * 100) : 0;

      res.json({
        totalProducts,
        completedProducts,
        pendingProducts,
        completionRate: parseFloat(completionRate.toFixed(1))
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
