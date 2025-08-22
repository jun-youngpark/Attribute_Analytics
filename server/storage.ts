import { 
  products, 
  productAttributes, 
  verificationBatches,
  users, 
  type User, 
  type InsertUser,
  type Product,
  type InsertProduct,
  type ProductAttribute,
  type InsertProductAttribute,
  type VerificationBatch,
  type InsertVerificationBatch
} from "@shared/schema";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Product methods
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, updates: Partial<Product>): Promise<Product>;
  
  // Product attribute methods
  getProductAttributes(productId: number): Promise<ProductAttribute[]>;
  createProductAttribute(attribute: InsertProductAttribute): Promise<ProductAttribute>;
  updateProductAttribute(id: number, updates: Partial<ProductAttribute>): Promise<ProductAttribute>;
  
  // Verification batch methods
  getVerificationBatches(): Promise<VerificationBatch[]>;
  createVerificationBatch(batch: InsertVerificationBatch): Promise<VerificationBatch>;
  updateVerificationBatch(id: number, updates: Partial<VerificationBatch>): Promise<VerificationBatch>;
}

// MemStorage class removed - using Supabase only

// Database connection with logging
const DATABASE_URL = (process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:54322/postgres').trim();
console.log('🔗 Connecting to database:', DATABASE_URL);

let sql;
if (process.env.NODE_ENV === 'production' && DATABASE_URL.includes('/cloudsql/')) {
  // Cloud SQL Unix socket connection - parse manually without URL constructor
  console.log('Using Cloud SQL socket connection');
  try {
    const match = DATABASE_URL.match(/postgresql:\/\/([^:]+):([^@]+)@\/([^?]+)\?host=(.+)/);
    if (match) {
      const [, username, password, database, socketPath] = match;
      console.log('Parsed connection details:', { username, database, socketPath: socketPath.substring(0, 50) + '...' });
      sql = postgres({
        host: socketPath,
        database: database,
        username: username,
        password: password,
        debug: false,
        onnotice: (notice) => console.log('PostgreSQL Notice:', notice),
      });
    } else {
      throw new Error('Invalid Cloud SQL connection string format');
    }
  } catch (error) {
    console.error('Error parsing Cloud SQL connection string:', error);
    throw error;
  }
} else {
  // Standard connection
  sql = postgres(DATABASE_URL, {
    debug: false,  // Disable query logging for cleaner output
    onnotice: (notice) => console.log('PostgreSQL Notice:', notice),
  });
}
const db = drizzle(sql);

export class PostgresStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Product methods
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
    return result[0];
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(insertProduct).returning();
    return result[0];
  }

  async updateProduct(id: number, updates: Partial<Product>): Promise<Product> {
    const result = await db.update(products)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    
    if (result.length === 0) {
      throw new Error("Product not found");
    }
    return result[0];
  }

  // Product attribute methods
  async getProductAttributes(productId: number): Promise<ProductAttribute[]> {
    return await db.select().from(productAttributes).where(eq(productAttributes.productId, productId));
  }

  async createProductAttribute(insertAttribute: InsertProductAttribute): Promise<ProductAttribute> {
    const result = await db.insert(productAttributes).values(insertAttribute).returning();
    return result[0];
  }

  async updateProductAttribute(id: number, updates: Partial<ProductAttribute>): Promise<ProductAttribute> {
    const result = await db.update(productAttributes)
      .set(updates)
      .where(eq(productAttributes.id, id))
      .returning();
    
    if (result.length === 0) {
      throw new Error("Product attribute not found");
    }
    return result[0];
  }

  // Verification batch methods
  async getVerificationBatches(): Promise<VerificationBatch[]> {
    return await db.select().from(verificationBatches);
  }

  async createVerificationBatch(insertBatch: InsertVerificationBatch): Promise<VerificationBatch> {
    const result = await db.insert(verificationBatches).values(insertBatch).returning();
    return result[0];
  }

  async updateVerificationBatch(id: number, updates: Partial<VerificationBatch>): Promise<VerificationBatch> {
    const result = await db.update(verificationBatches)
      .set(updates)
      .where(eq(verificationBatches.id, id))
      .returning();
    
    if (result.length === 0) {
      throw new Error("Verification batch not found");
    }
    return result[0];
  }
}

// Always use PostgreSQL storage with Supabase
console.log('DATABASE_URL:', DATABASE_URL);
console.log('Using storage: PostgresStorage');
export const storage = new PostgresStorage();
