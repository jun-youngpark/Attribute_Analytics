import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  groupCode: text("group_code").notNull(),
  productCode: text("product_code").notNull(),
  saleCode: text("sale_code").notNull(),
  productName: text("product_name").notNull(),
  originalCategory: text("original_category").notNull(),
  aiSuggestedCategory: text("ai_suggested_category").notNull(),
  finalCategory: text("final_category"),
  categoryStatus: text("category_status").notNull().default("unverified"), // unverified, verified, approved
  attributeStatus: text("attribute_status").notNull().default("pending"), // pending, in_progress, completed
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const productAttributes = pgTable("product_attributes", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  attributeName: text("attribute_name").notNull(),
  aiRecommendedValue: text("ai_recommended_value").notNull(),
  dbExistingValue: text("db_existing_value"),
  selectedValue: text("selected_value"),
  confidence: integer("confidence").notNull().default(0), // AI confidence percentage
  status: text("status").notNull().default("pending"), // pending, selected
});

export const verificationBatches = pgTable("verification_batches", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  totalItems: integer("total_items").notNull(),
  completedItems: integer("completed_items").notNull().default(0),
  status: text("status").notNull().default("active"), // active, completed, paused
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertProductSchema = createInsertSchema(products);
export const insertProductAttributeSchema = createInsertSchema(productAttributes);
export const insertVerificationBatchSchema = createInsertSchema(verificationBatches);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type ProductAttribute = typeof productAttributes.$inferSelect;
export type InsertProductAttribute = z.infer<typeof insertProductAttributeSchema>;
export type VerificationBatch = typeof verificationBatches.$inferSelect;
export type InsertVerificationBatch = z.infer<typeof insertVerificationBatchSchema>;
