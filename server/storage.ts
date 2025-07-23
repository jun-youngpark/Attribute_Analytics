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

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private products: Map<number, Product>;
  private productAttributes: Map<number, ProductAttribute>;
  private verificationBatches: Map<number, VerificationBatch>;
  private currentUserId: number;
  private currentProductId: number;
  private currentAttributeId: number;
  private currentBatchId: number;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.productAttributes = new Map();
    this.verificationBatches = new Map();
    this.currentUserId = 1;
    this.currentProductId = 1;
    this.currentAttributeId = 1;
    this.currentBatchId = 1;
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample products
    const sampleProducts = [
      {
        groupCode: "EC",
        productCode: "P00001",
        saleCode: "S00001",
        productName: "Example Product",
        originalCategory: "냉장식품 > 냉장간편식 > 냉장반찬",
        aiSuggestedCategory: "냉장식품 > 냉장간편식 > 냉장반/죽",
        categoryStatus: "unverified" as const,
        attributeStatus: "pending" as const,
      },
      {
        groupCode: "GS",
        productCode: "P00002",
        saleCode: "S00002",
        productName: "프리미엄 쌀밥",
        originalCategory: "냉장식품 > 즉석밥 > 쌀밥",
        aiSuggestedCategory: "냉장식품 > 즉석밥 > 현미밥",
        categoryStatus: "unverified" as const,
        attributeStatus: "pending" as const,
      }
    ];

    sampleProducts.forEach(productData => {
      const product: Product = {
        id: this.currentProductId++,
        ...productData,
        finalCategory: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.products.set(product.id, product);
    });
  }

  // User methods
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

  // Product methods
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = this.currentProductId++;
    const product: Product = {
      ...insertProduct,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: number, updates: Partial<Product>): Promise<Product> {
    const product = this.products.get(id);
    if (!product) {
      throw new Error("Product not found");
    }
    const updatedProduct = { 
      ...product, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  // Product attribute methods
  async getProductAttributes(productId: number): Promise<ProductAttribute[]> {
    return Array.from(this.productAttributes.values()).filter(
      attr => attr.productId === productId
    );
  }

  async createProductAttribute(insertAttribute: InsertProductAttribute): Promise<ProductAttribute> {
    const id = this.currentAttributeId++;
    const attribute: ProductAttribute = { ...insertAttribute, id };
    this.productAttributes.set(id, attribute);
    return attribute;
  }

  async updateProductAttribute(id: number, updates: Partial<ProductAttribute>): Promise<ProductAttribute> {
    const attribute = this.productAttributes.get(id);
    if (!attribute) {
      throw new Error("Product attribute not found");
    }
    const updatedAttribute = { ...attribute, ...updates };
    this.productAttributes.set(id, updatedAttribute);
    return updatedAttribute;
  }

  // Verification batch methods
  async getVerificationBatches(): Promise<VerificationBatch[]> {
    return Array.from(this.verificationBatches.values());
  }

  async createVerificationBatch(insertBatch: InsertVerificationBatch): Promise<VerificationBatch> {
    const id = this.currentBatchId++;
    const batch: VerificationBatch = {
      ...insertBatch,
      id,
      createdAt: new Date(),
    };
    this.verificationBatches.set(id, batch);
    return batch;
  }

  async updateVerificationBatch(id: number, updates: Partial<VerificationBatch>): Promise<VerificationBatch> {
    const batch = this.verificationBatches.get(id);
    if (!batch) {
      throw new Error("Verification batch not found");
    }
    const updatedBatch = { ...batch, ...updates };
    this.verificationBatches.set(id, updatedBatch);
    return updatedBatch;
  }
}

export const storage = new MemStorage();
