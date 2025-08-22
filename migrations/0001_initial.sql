-- Create users table
CREATE TABLE IF NOT EXISTS "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"password" text NOT NULL,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);

-- Create products table
CREATE TABLE IF NOT EXISTS "products" (
	"id" serial PRIMARY KEY NOT NULL,
	"group_code" text NOT NULL,
	"product_code" text NOT NULL,
	"sale_code" text NOT NULL,
	"product_name" text NOT NULL,
	"original_category" text NOT NULL,
	"ai_suggested_category" text NOT NULL,
	"final_category" text,
	"category_status" text DEFAULT 'unverified' NOT NULL,
	"attribute_status" text DEFAULT 'pending' NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);

-- Create product_attributes table
CREATE TABLE IF NOT EXISTS "product_attributes" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" integer NOT NULL,
	"attribute_name" text NOT NULL,
	"ai_recommended_value" text NOT NULL,
	"db_existing_value" text,
	"selected_value" text,
	"confidence" integer DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL
);

-- Create verification_batches table
CREATE TABLE IF NOT EXISTS "verification_batches" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"total_items" integer NOT NULL,
	"completed_items" integer DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"created_at" timestamp DEFAULT now()
);

-- Insert sample data
INSERT INTO "products" ("group_code", "product_code", "sale_code", "product_name", "original_category", "ai_suggested_category", "category_status", "attribute_status") VALUES
('EC', 'P00001', 'S00001', 'Example Product', '냉장식품 > 냉장간편식 > 냉장반찬', '냉장식품 > 냉장간편식 > 냉장반/죽', 'unverified', 'pending'),
('GS', 'P00002', 'S00002', '프리미엄 쌀밥', '냉장식품 > 즉석밥 > 쌀밥', '냉장식품 > 즉석밥 > 현미밥', 'unverified', 'pending');