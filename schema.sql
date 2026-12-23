-- Cloudflare D1 (SQLite) Schema for Shree Lakshmi Textiles & Cosmetics
-- Run: wrangler d1 execute shree_lakshmi_store --file=schema.sql

CREATE TABLE IF NOT EXISTS categories (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  route TEXT NOT NULL,
  eyebrow TEXT,
  description TEXT,
  image TEXT,
  accent_label TEXT
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category_slug TEXT NOT NULL REFERENCES categories(slug),
  description TEXT NOT NULL,
  highlights_json TEXT DEFAULT '[]',
  original_price INTEGER NOT NULL,
  offer_price INTEGER NOT NULL,
  unit TEXT DEFAULT 'pc',
  stock INTEGER DEFAULT 0,
  availability TEXT DEFAULT 'in_stock',
  image TEXT NOT NULL,
  brand TEXT NOT NULL,
  gtin TEXT,
  featured INTEGER DEFAULT 0,
  best_seller INTEGER DEFAULT 0,
  popularity INTEGER DEFAULT 50,
  is_demo_price INTEGER DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  created_at TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  address_json TEXT NOT NULL,
  subtotal INTEGER NOT NULL,
  discount_total INTEGER NOT NULL,
  shipping_fee INTEGER NOT NULL,
  total_amount INTEGER NOT NULL,
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  name TEXT NOT NULL,
  unit_price INTEGER NOT NULL,
  original_price INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  unit TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  source TEXT DEFAULT 'contact',
  status TEXT DEFAULT 'new'
);
