-- Migration: Add delivery_fee and final_total columns to orders table
-- This script should be run once to update the database schema

-- Add missing columns to orders table if they don't exist
ALTER TABLE orders 
  ADD COLUMN IF NOT EXISTS total_price DECIMAL(10, 2) DEFAULT 0 AFTER customer_email,
  ADD COLUMN IF NOT EXISTS delivery_fee DECIMAL(10, 2) DEFAULT 0 AFTER total_price,
  ADD COLUMN IF NOT EXISTS final_total DECIMAL(10, 2) DEFAULT 0 AFTER delivery_fee,
  MODIFY COLUMN status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending';

-- Add created_at to order_items if it doesn't exist
ALTER TABLE order_items 
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Update existing orders with total_amount if total_price is not set
UPDATE orders SET total_price = total_amount WHERE total_price = 0 AND total_amount > 0;
UPDATE orders SET final_total = total_amount WHERE final_total = 0 AND total_amount > 0;

-- Optional: Create index for better query performance
ALTER TABLE orders 
  ADD INDEX IF NOT EXISTS idx_email (customer_email),
  ADD INDEX IF NOT EXISTS idx_order_number (order_number);

ALTER TABLE order_items 
  ADD INDEX IF NOT EXISTS idx_created (created_at);

-- Verify the migration
-- Run this to check the current schema
-- DESCRIBE orders;
-- DESCRIBE order_items;
