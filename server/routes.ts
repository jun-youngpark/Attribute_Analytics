import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertProductAttributeSchema } from "@shared/schema";

// Group code 매핑
const GROUP_CODE_MAPPING: { [key: string]: string } = {
  EC: "롯데온",
  HM: "하이마트", 
  K7: "코리아세븐",
  MT: "롯데마트",
  SP: "롯데슈퍼"
};

const getCompanyName = (groupCode: string): string => {
  return GROUP_CODE_MAPPING[groupCode] || groupCode;
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Products routes
  app.get("/api/products", async (req, res) => {
    try {
      console.log('📦 Fetching products from database...');
      const products = await storage.getProducts();
      console.log(`✅ Retrieved ${products.length} products`);
      res.json(products);
    } catch (error) {
      console.error('❌ Error fetching products:', error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  // 카테고리 검증이 필요한 제품들만 가져오는 API (categoryStatus가 'unverified'인 제품들)
  app.get("/api/products/pending-categories", async (req, res) => {
    try {
      console.log('🔍 Fetching products with unverified categories...');
      const products = await storage.getProducts();
      console.log(`📦 Total products found: ${products.length}`);
      
      // categoryStatus가 'unverified'인 제품들만 필터링
      const unverifiedProducts = products.filter(product => 
        product.categoryStatus === 'unverified' || (product as any).category_status === 'unverified'
      );
      console.log(`✅ Unverified category products: ${unverifiedProducts.length}`);
      
      res.json(unverifiedProducts);
    } catch (error) {
      console.error('❌ Error fetching products with unverified categories:', error);
      res.status(500).json({ 
        message: "Failed to fetch products with unverified categories",
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // 속성 리뷰가 필요한 제품들만 가져오는 API (specific route must come before :id route)
  app.get("/api/products/pending-attributes", async (req, res) => {
    try {
      console.log('🔍 Fetching products with pending attributes...');
      const products = await storage.getProducts();
      console.log(`📦 Total products found: ${products.length}`);
      
      // 첫 번째 제품의 구조를 확인
      if (products.length > 0) {
        console.log('📋 First product structure:', JSON.stringify(products[0], null, 2));
      }
      
      // categoryStatus가 'verified'인 제품들만 필터링
      const verifiedProducts = products.filter(product => product.categoryStatus === 'verified' || (product as any).category_status === 'verified');
      console.log(`✅ Verified products: ${verifiedProducts.length}`);
      
      const productsWithPendingAttributes = [];
      
      for (const product of verifiedProducts) {
        try {
          console.log(`🔍 Checking product ${product.id} for pending attributes...`);
          
          // 각 제품의 속성들을 확인
          const attributes = await storage.getProductAttributes(product.id);
          console.log(`📋 Product ${product.id} has ${attributes.length} attributes`);
          
          // pending 상태의 속성이 있는지 확인
          const pendingAttributes = attributes.filter((attr: any) => attr.status === 'pending');
          console.log(`⏳ Product ${product.id} has ${pendingAttributes.length} pending attributes`);
          
          if (pendingAttributes.length > 0) {
            productsWithPendingAttributes.push({
              ...product,
              pendingAttributesCount: pendingAttributes.length
            });
          }
        } catch (productError) {
          console.error(`❌ Error checking product ${product.id}:`, productError);
          // 개별 제품 에러는 건너뛰고 다음 제품으로 계속 진행
          continue;
        }
      }
      
      console.log(`✅ Found ${productsWithPendingAttributes.length} products with pending attributes`);
      res.json(productsWithPendingAttributes);
    } catch (error) {
      console.error('❌ Error fetching products with pending attributes:', error);
      console.error('Full error details:', error);
      res.status(500).json({ 
        message: "Failed to fetch products with pending attributes",
        error: error instanceof Error ? error.message : String(error)
      });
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
      console.log('➕ Creating new product:', req.body);
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      console.log('✅ Product created with ID:', product.id);
      res.status(201).json(product);
    } catch (error) {
      console.error('❌ Error creating product:', error);
      res.status(400).json({ message: "Invalid product data" });
    }
  });

  app.patch("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      
      console.log(`🔄 Updating product ${id} with:`, updates);
      
      // 유효성 검사
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid product ID" });
      }
      
      const product = await storage.updateProduct(id, updates);
      console.log(`✅ Product ${id} updated successfully`);
      
      res.json(product);
    } catch (error) {
      console.error(`❌ Error updating product ${req.params.id}:`, error);
      res.status(400).json({ message: "Failed to update product", error: error instanceof Error ? error.message : String(error) });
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

  // 여러 속성을 한 번에 저장하는 배치 API
  app.post("/api/products/:id/attributes/batch", async (req, res) => {
    try {
      const productId = parseInt(req.params.id);
      const { attributes } = req.body;
      
      console.log(`📦 Saving attributes for product ${productId}:`, JSON.stringify(attributes, null, 2));
      
      if (!Array.isArray(attributes)) {
        return res.status(400).json({ message: "Attributes must be an array" });
      }
      
      const savedAttributes = [];
      
      // 기존 속성들을 먼저 조회
      const existingAttributes = await storage.getProductAttributes(productId);
      
      for (const attr of attributes) {
        console.log(`Processing attribute:`, JSON.stringify(attr, null, 2));
        
        // selectedValue는 옵션 ID이므로, 해당 옵션을 찾아서 실제 값을 가져와야 함
        const selectedOption = attr.options?.find((opt: any) => opt.id === attr.selectedValue);
        const actualValue = selectedOption?.value || attr.selectedValue || "";
        
        console.log(`Selected option:`, selectedOption);
        console.log(`Actual value:`, actualValue);
        
        // 기존 속성이 있는지 확인
        const existingAttr = existingAttributes.find((existing: any) => 
          existing.attributeName === attr.attributeName
        );
        
        if (existingAttr) {
          // 기존 속성 업데이트
          console.log(`Updating existing attribute ID ${existingAttr.id}`);
          try {
            const updatedAttribute = await storage.updateProductAttribute(existingAttr.id, {
              selectedValue: actualValue,
              confidence: selectedOption?.confidence || 100,
              status: 'verified'
            });
            savedAttributes.push(updatedAttribute);
          } catch (updateError) {
            console.error(`Failed to update attribute ${existingAttr.id}:`, updateError);
            throw updateError;
          }
        } else {
          // 새 속성 생성
          console.log(`Creating new attribute: ${attr.attributeName}`);
          const validatedData = insertProductAttributeSchema.parse({
            productId,
            attributeName: attr.attributeName,
            aiRecommendedValue: actualValue,
            dbExistingValue: null,
            selectedValue: actualValue,
            confidence: selectedOption?.confidence || 100,
            status: 'verified'
          });
          
          const savedAttribute = await storage.createProductAttribute(validatedData);
          savedAttributes.push(savedAttribute);
        }
      }
      
      console.log(`✅ Saved ${savedAttributes.length} attributes for product ${productId}`);
      res.status(201).json(savedAttributes);
    } catch (error) {
      console.error(`❌ Error saving attributes for product ${req.params.id}:`, error);
      res.status(400).json({ message: "Failed to save attributes", error: error instanceof Error ? error.message : String(error) });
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
      console.log('📊 Calculating dashboard stats...');
      const products = await storage.getProducts();
      const totalProducts = products.length;
      
      // 각 제품의 완료 상태를 정확히 계산
      let completedProducts = 0;
      let categoryVerifiedProducts = 0;
      
      for (const product of products) {
        // 카테고리가 verified인 제품 수
        if (product.categoryStatus === 'verified') {
          categoryVerifiedProducts++;
          
          // 해당 제품의 속성들을 확인
          const attributes = await storage.getProductAttributes(product.id);
          
          // 속성이 없거나 모든 속성이 verified면 완료로 간주
          const hasAttributes = attributes && attributes.length > 0;
          const allAttributesVerified = hasAttributes 
            ? attributes.every((attr: any) => attr.status === 'verified')
            : true; // 속성이 없으면 완료로 간주
            
          if (allAttributesVerified) {
            completedProducts++;
          }
        }
      }
      
      const pendingProducts = totalProducts - completedProducts;
      const completionRate = totalProducts > 0 ? (completedProducts / totalProducts * 100) : 0;

      const stats = {
        totalProducts,
        completedProducts,
        pendingProducts,
        categoryVerifiedProducts, // 카테고리만 완료된 제품 수 추가
        completionRate: parseFloat(completionRate.toFixed(1))
      };
      console.log('✅ Dashboard stats:', stats);
      
      res.json(stats);
    } catch (error) {
      console.error('❌ Error fetching dashboard stats:', error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Category-wise progress stats
  app.get("/api/dashboard/category-stats", async (req, res) => {
    try {
      console.log('📊 Calculating category-wise stats...');
      const products = await storage.getProducts();
      
      // 카테고리별로 제품들을 그룹화
      const categoryStats: { [key: string]: { total: number, verified: number } } = {};
      
      for (const product of products) {
        // finalCategory를 기준으로 대분류 추출
        const finalCategory = product.finalCategory || product.aiSuggestedCategory;
        let mainCategory = 'Unknown';
        
        if (typeof finalCategory === 'string') {
          mainCategory = finalCategory.split('>')[0] || 'Unknown';
        } else if (Array.isArray(finalCategory) && finalCategory.length > 0) {
          mainCategory = finalCategory[0].split('>')[0] || 'Unknown';
        }
        
        if (!categoryStats[mainCategory]) {
          categoryStats[mainCategory] = { total: 0, verified: 0 };
        }
        
        categoryStats[mainCategory].total++;
        
        // 카테고리가 verified이고 속성도 모두 verified인 경우만 verified로 계산
        if (product.categoryStatus === 'verified') {
          const attributes = await storage.getProductAttributes(product.id);
          const hasAttributes = attributes && attributes.length > 0;
          const allAttributesVerified = hasAttributes 
            ? attributes.every((attr: any) => attr.status === 'verified')
            : true;
            
          if (allAttributesVerified) {
            categoryStats[mainCategory].verified++;
          }
        }
      }
      
      // 상위 5개 카테고리만 선택하고 진행률 계산
      const categoryProgress = Object.entries(categoryStats)
        .map(([name, stats]) => ({
          name,
          progress: stats.total > 0 ? Math.round((stats.verified / stats.total) * 100) : 0,
          verified: stats.verified,
          total: stats.total
        }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 5);
      
      console.log('✅ Category stats:', categoryProgress);
      res.json(categoryProgress);
    } catch (error) {
      console.error('❌ Error fetching category stats:', error);
      res.status(500).json({ message: "Failed to fetch category stats" });
    }
  });

  // Group company stats
  app.get("/api/dashboard/group-stats", async (req, res) => {
    try {
      console.log('📊 Calculating group company stats...');
      const products = await storage.getProducts();
      
      // 그룹사별로 제품들을 그룹화
      const groupStats: { [key: string]: { total: number, completed: number } } = {};
      
      for (const product of products) {
        const companyName = getCompanyName(product.groupCode);
        
        if (!groupStats[companyName]) {
          groupStats[companyName] = { total: 0, completed: 0 };
        }
        
        groupStats[companyName].total++;
        
        // 카테고리가 verified이고 속성도 모두 verified인 경우만 completed로 계산
        if (product.categoryStatus === 'verified') {
          const attributes = await storage.getProductAttributes(product.id);
          const hasAttributes = attributes && attributes.length > 0;
          const allAttributesVerified = hasAttributes 
            ? attributes.every((attr: any) => attr.status === 'verified')
            : true;
            
          if (allAttributesVerified) {
            groupStats[companyName].completed++;
          }
        }
      }
      
      // 결과 포맷팅
      const groupCompanyStatus = Object.entries(groupStats)
        .map(([name, stats]) => ({
          name,
          completed: stats.completed,
          total: stats.total,
          percentage: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0
        }))
        .sort((a, b) => b.total - a.total);
      
      console.log('✅ Group company stats:', groupCompanyStatus);
      res.json(groupCompanyStatus);
    } catch (error) {
      console.error('❌ Error fetching group company stats:', error);
      res.status(500).json({ message: "Failed to fetch group company stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
