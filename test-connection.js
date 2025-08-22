import postgres from 'postgres';
import dotenv from 'dotenv';
dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:54322/postgres';
console.log('🔗 Testing connection to:', DATABASE_URL);

const sql = postgres(DATABASE_URL, {
  connect_timeout: 5
});

async function testConnection() {
  try {
    console.log('⏳ Testing database connection...');
    const result = await sql`SELECT COUNT(*) as count FROM products LIMIT 1`;
    console.log('✅ Database connection successful!');
    console.log('📊 Product count:', result[0].count);
    
    // Test the specific query that's failing
    console.log('⏳ Testing pending attributes query...');
    const products = await sql`SELECT * FROM products WHERE category_status = 'verified' LIMIT 5`;
    console.log('✅ Verified products:', products.length);
    
    if (products.length > 0) {
      console.log('First product data:', products[0]);
      console.log('⏳ Testing product attributes query...');
      const attributes = await sql`SELECT * FROM product_attributes WHERE product_id = ${products[0].id}`;
      console.log('✅ Product attributes:', attributes.length);
      if (attributes.length > 0) {
        console.log('First attribute:', attributes[0]);
      }
    }
    
    await sql.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
}

testConnection();