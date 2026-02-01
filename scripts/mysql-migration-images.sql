-- Migration pour ajouter le support des images multiples
-- Exécutez ce script après avoir créé les tables de base

-- Ajouter une colonne images (JSON) pour stocker plusieurs images
ALTER TABLE products 
ADD COLUMN images TEXT NULL AFTER image;

-- Pour les produits existants, migrer l'image unique vers images (format JSON)
UPDATE products 
SET images = CONCAT('["', image, '"]') 
WHERE image IS NOT NULL AND images IS NULL;

-- Optionnel: Créer une table pour les images de produits (alternative plus normalisée)
-- Décommentez si vous préférez cette approche
/*
CREATE TABLE IF NOT EXISTS product_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
*/


