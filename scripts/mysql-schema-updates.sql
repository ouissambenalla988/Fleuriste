-- MySQL Schema Updates - Run this to add missing tables/columns
-- Update orders table to add missing fields
ALTER TABLE orders MODIFY total_amount DECIMAL(10, 2) DEFAULT NULL,
ADD COLUMN total_price DECIMAL(10, 2) AFTER total_amount,
ADD COLUMN delivery_fee DECIMAL(10, 2) DEFAULT 0 AFTER total_price,
ADD COLUMN final_total DECIMAL(10, 2) AFTER delivery_fee,
ADD COLUMN is_read TINYINT (1) DEFAULT 0 AFTER status;

-- Backfill total_amount if missing
UPDATE orders
SET
    total_amount = COALESCE(total_amount, final_total, total_price, 0)
WHERE
    total_amount IS NULL;

-- Update orders table naming consistency
ALTER TABLE orders
RENAME COLUMN total_amount TO total_price_old;

-- Create contact_messages table if it doesn't exist
CREATE TABLE
    IF NOT EXISTS contact_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        subject VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        read_status TINYINT (1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_created (created_at),
        INDEX idx_email (email)
    ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Add images column to products if it doesn't exist
ALTER TABLE products
ADD COLUMN images JSON DEFAULT NULL AFTER image;

-- Add images column to categories if it doesn't exist
ALTER TABLE categories
ADD COLUMN images JSON DEFAULT NULL AFTER image;

-- Add images column to services if it doesn't exist
ALTER TABLE services
ADD COLUMN images JSON DEFAULT NULL AFTER image;