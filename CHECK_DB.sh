#!/bin/bash
# Script to check and fix database schema

echo "🔍 Vérification du schéma de base de données..."
echo ""

# Commands to run in MySQL:
cat << 'EOF'
# Connecte-toi à ta base de données et exécute ceci:

-- Vérifier les colonnes de la table orders
DESCRIBE orders;

-- Si des colonnes manquent, exécute:
ALTER TABLE orders 
  ADD COLUMN IF NOT EXISTS total_price DECIMAL(10, 2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS delivery_fee DECIMAL(10, 2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS final_total DECIMAL(10, 2) DEFAULT 0,
  MODIFY COLUMN status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending';

-- Vérifier order_items
DESCRIBE order_items;

-- Ajouter created_at si manquant
ALTER TABLE order_items 
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Vérifier que tout est bon
SELECT TABLE_NAME, COLUMN_NAME, COLUMN_TYPE FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN ('orders', 'order_items');
EOF

echo ""
echo "Alternatives:"
echo "1. phpMyAdmin: Va dans Bases de données > fleuriste > Structure"
echo "2. Command line: mysql -u root -p fleuriste < scripts/migration-orders-update.sql"
