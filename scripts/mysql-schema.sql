-- Elmalhi Fleurs - MySQL Database Schema
-- Compatible with Hostinger MySQL
-- Create database (run this first if needed)
-- CREATE DATABASE IF NOT EXISTS fleuriste CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE fleuriste;
-- Categories table
CREATE TABLE
    IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL UNIQUE,
        description TEXT,
        image VARCHAR(500),
        icon VARCHAR(100) DEFAULT 'fa-seedling',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug)
    ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Products table
CREATE TABLE
    IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category_id INT,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL UNIQUE,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        old_price DECIMAL(10, 2),
        image VARCHAR(500),
        stock INT DEFAULT 0,
        featured TINYINT (1) DEFAULT 0,
        active TINYINT (1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug),
        INDEX idx_category (category_id),
        INDEX idx_featured (featured),
        INDEX idx_active (active),
        FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL
    ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Services table
CREATE TABLE
    IF NOT EXISTS services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL UNIQUE,
        description TEXT,
        image VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug)
    ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Orders table
CREATE TABLE
    IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_number VARCHAR(50) NOT NULL UNIQUE,
        customer_name VARCHAR(255) NOT NULL,
        customer_email VARCHAR(255) NOT NULL,
        customer_phone VARCHAR(50) NOT NULL,
        delivery_address TEXT NOT NULL,
        delivery_city VARCHAR(100) NOT NULL,
        delivery_date DATE,
        delivery_time VARCHAR(50),
        message TEXT,
        card_message TEXT,
        total_amount DECIMAL(10, 2) NOT NULL,
        status ENUM ('pending', 'confirmed', 'delivered', 'cancelled') DEFAULT 'pending',
        is_read TINYINT (1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_order_number (order_number),
        INDEX idx_status (status),
        INDEX idx_created (created_at)
    ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Order items table
CREATE TABLE
    IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT,
        product_name VARCHAR(255) NOT NULL,
        quantity INT NOT NULL DEFAULT 1,
        price DECIMAL(10, 2) NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE SET NULL
    ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Admins table
CREATE TABLE
    IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Insert default admin (password: admin123 - hashed with bcrypt)
-- You should change this password after first login!
INSERT INTO
    admins (username, email, password)
VALUES
    (
        'admin',
        'admin@fleuriste.com',
        '$2a$10$rRyBsGSHK6.uc8/VW6g9z.0TNqB1ELqB7MnBzPgVtVD8qKvGaKVOi'
    ) ON DUPLICATE KEY
UPDATE username = username;

-- Insert sample categories
INSERT INTO
    categories (name, slug, description, image, icon)
VALUES
    (
        'Bouquets',
        'bouquets',
        'Nos magnifiques bouquets de fleurs fraîches',
        'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400&h=400&fit=crop',
        'fa-seedling'
    ),
    (
        'Roses',
        'roses',
        'Collection de roses élégantes',
        'https://images.unsplash.com/photo-1518882605630-8eb771e15b07?w=400&h=400&fit=crop',
        'fa-seedling'
    ),
    (
        'Plantes',
        'plantes',
        'Plantes vertes et fleuries',
        'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop',
        'fa-seedling'
    ),
    (
        'Occasions Spéciales',
        'occasions-speciales',
        'Pour tous vos événements',
        'https://images.unsplash.com/photo-1522057384400-681b421cfebc?w=400&h=400&fit=crop',
        'fa-seedling'
    ),
    (
        'Compositions Florales',
        'compositions-florales',
        'Arrangements artistiques',
        'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=400&fit=crop',
        'fa-seedling'
    ),
    (
        'Fleurs de Saison',
        'saison',
        'Fleurs fraîches de saison',
        'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
        'fa-seedling'
    ) ON DUPLICATE KEY
UPDATE name = name;

-- Insert sample products
INSERT INTO
    products (
        category_id,
        name,
        slug,
        description,
        price,
        old_price,
        image,
        stock,
        featured,
        active
    )
VALUES
    (
        1,
        'Bouquet Harmonie',
        'bouquet-harmonie',
        'Ce magnifique bouquet de fleurs est une véritable ode à la beauté et à la délicatesse.',
        400.00,
        450.00,
        'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&h=600&fit=crop',
        30,
        1,
        1
    ),
    (
        5,
        'Composition Élégance',
        'composition-elegance',
        'Compositions florales artistiques alliant créativité et élégance.',
        540.00,
        600.00,
        'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&h=600&fit=crop',
        41,
        1,
        1
    ),
    (
        1,
        'Bouquet Rose Tendre',
        'bouquet-rose-tendre',
        'La corolle est un tourbillon de pétales de soie, serrés les uns contre les autres en une spirale parfaite.',
        240.00,
        300.00,
        'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&h=600&fit=crop',
        40,
        0,
        1
    ),
    (
        2,
        'Roses Raffinées',
        'roses-raffinees',
        'Ce Rose raffiné associe des fleurs soigneusement sélectionnées dans une palette de couleurs fraîches.',
        320.00,
        400.00,
        'https://images.unsplash.com/photo-1518882605630-8eb771e15b07?w=600&h=600&fit=crop',
        10,
        1,
        1
    ),
    (
        4,
        'Célébration',
        'celebration',
        'Bouquet parfait pour célébrer tous vos moments spéciaux avec élégance.',
        350.00,
        400.00,
        'https://images.unsplash.com/photo-1522057384400-681b421cfebc?w=600&h=600&fit=crop',
        10,
        1,
        1
    ) ON DUPLICATE KEY
UPDATE name = name;

-- Insert sample services
INSERT INTO
    services (name, slug, description, image)
VALUES
    (
        'Décoration Florale Vitrine',
        'decoration-florale-vitrine',
        'Sublimez votre devanture de magasin avec nos créations florales sur mesure.',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
    ),
    (
        'Mariage et Événement',
        'mariage-et-evenement',
        'Des compositions florales exceptionnelles pour votre jour spécial.',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop'
    ),
    (
        'Décoration Salle Anniversaire',
        'decoration-salle-anniversaire',
        'Transformez votre espace en un lieu magique pour votre anniversaire.',
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop'
    ),
    (
        'Abonnement Floral',
        'abonnement-floral',
        'Recevez régulièrement des fleurs fraîches chez vous ou au bureau.',
        'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&h=400&fit=crop'
    ),
    (
        'Cadeaux d''Affaires',
        'cadeaux-affaires',
        'Impressionnez vos partenaires avec des compositions florales professionnelles.',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop'
    ),
    (
        'Livraison à Domicile',
        'livraison-domicile',
        'Commander un bouquet de fleurs avec livraison rapide à domicile.',
        'https://images.unsplash.com/photo-1556909190-bba70f35c2cb?w=600&h=400&fit=crop'
    ) ON DUPLICATE KEY
UPDATE name = name;