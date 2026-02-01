# E-Commerce Fleuriste - Guide de Configuration

## 🌸 Vue d'ensemble

Ce projet est un site e-commerce pour une fleuriste utilisant Next.js, TypeScript et MySQL.

## 🛠️ Prérequis

- Node.js 18+
- MySQL 8.0+
- npm ou pnpm

## 📋 Installation

### 1. Cloner et installer les dépendances

```bash
cd e-commerce-flower-website
pnpm install
# ou
npm install
```

### 2. Configurer la base de données MySQL

**Créer la base de données:**

```sql
CREATE DATABASE fleuriste;
```

**Exécuter les scripts SQL:**

```bash
# Depuis votre client MySQL
mysql -u root -p fleuriste < scripts/mysql-schema.sql
mysql -u root -p fleuriste < scripts/mysql-migration-images.sql
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env.local` à la racine du projet:

```env
# Database Configuration
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=votre_mot_de_passe
MYSQL_DATABASE=fleuriste
MYSQL_PORT=3306
```

### 4. Lancer l'application

```bash
pnpm dev
# ou
npm run dev
```

L'application sera disponible à `http://localhost:3000`

## 📁 Structure du Projet

### Pages Client (Public)

- `/` - Page d'accueil avec produits en vedette
- `/boutique` - Liste complète des produits avec filtres
- `/categories` - Liste des catégories
- `/categories/[slug]` - Produits par catégorie
- `/produit/[slug]` - Détail du produit
- `/services` - Services offerts
- `/panier` - Panier d'achat
- `/commande` - Formulaire de commande
- `/contact` - Page de contact

### Pages Admin

- `/admin` - Tableau de bord
- `/admin/login` - Connexion
- `/admin/produits` - Gestion des produits
- `/admin/categories` - Gestion des catégories
- `/admin/services` - Gestion des services
- `/admin/commandes` - Gestion des commandes

### API Endpoints

```
GET  /api/products                 - Récupérer tous les produits
GET  /api/products/[slug]          - Récupérer un produit par slug
POST /api/products                 - Créer un produit (admin)
PUT  /api/products                 - Modifier un produit (admin)

GET  /api/categories               - Récupérer toutes les catégories
GET  /api/categories/[slug]        - Récupérer une catégorie avec ses produits
POST /api/categories               - Créer une catégorie (admin)
PUT  /api/categories               - Modifier une catégorie (admin)
DELETE /api/categories             - Supprimer une catégorie (admin)

GET  /api/services                 - Récupérer tous les services
POST /api/services                 - Créer un service (admin)
PUT  /api/services                 - Modifier un service (admin)
DELETE /api/services               - Supprimer un service (admin)

POST /api/orders                   - Créer une commande
GET  /api/orders                   - Récupérer les commandes (admin)

POST /api/auth/login               - Connexion admin
POST /api/upload                   - Télécharger des images
```

## 🎯 Améliorations Apportées

### 1. **Optimisation des Appels API**

- Ajout du paramètre `cache: "revalidate"` pour les requêtes fetch
- Utilisation d'endpoints spécifiques pour les détails
- Filtrage côté serveur plutôt que client

### 2. **Nouveaux Endpoints**

- `GET /api/products/[slug]` - Récupère un produit directement par son slug
- `GET /api/categories/[slug]` - Récupère une catégorie avec ses produits

### 3. **Validation Robuste**

- Vérification des réponses HTTP avant traitement
- Gestion améliorée des arrays null/undefined
- Messages d'erreur dans les logs

### 4. **Fallback Gracieux**

- Les pages utilisent les données mockées en cas d'erreur de base de données
- L'application reste fonctionnelle même sans connexion BDD

## 🗄️ Schéma de Base de Données

### Table `products`

```sql
- id (INT PRIMARY KEY AUTO_INCREMENT)
- category_id (INT FOREIGN KEY)
- name (VARCHAR(255))
- slug (VARCHAR(255) UNIQUE)
- description (TEXT)
- price (DECIMAL(10, 2))
- old_price (DECIMAL(10, 2))
- image (VARCHAR(255))
- images (JSON) - Tableau d'URLs d'images
- stock (INT)
- featured (BOOLEAN)
- active (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Table `categories`

```sql
- id (INT PRIMARY KEY AUTO_INCREMENT)
- name (VARCHAR(255))
- slug (VARCHAR(255) UNIQUE)
- description (TEXT)
- image (VARCHAR(255))
- icon (VARCHAR(100))
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Table `services`

```sql
- id (INT PRIMARY KEY AUTO_INCREMENT)
- name (VARCHAR(255))
- slug (VARCHAR(255) UNIQUE)
- description (TEXT)
- image (VARCHAR(255))
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Table `orders`

```sql
- id (INT PRIMARY KEY AUTO_INCREMENT)
- order_number (VARCHAR(50) UNIQUE)
- customer_name (VARCHAR(255))
- customer_email (VARCHAR(255))
- customer_phone (VARCHAR(20))
- delivery_address (TEXT)
- delivery_city (VARCHAR(100))
- delivery_date (DATE)
- delivery_time (TIME)
- message (TEXT)
- card_message (TEXT)
- total_amount (DECIMAL(10, 2))
- status (ENUM('pending','confirmed','delivered','cancelled'))
- created_at (TIMESTAMP)
```

## 🚀 Déploiement

### Sur Vercel (Recommandé)

1. Pousser le code sur GitHub
2. Connecter le repo à Vercel
3. Configurer les variables d'environnement
4. Déployer automatiquement

### Sur un serveur personnalisé

```bash
# Build
pnpm build

# Start
pnpm start
```

## 🔐 Sécurité

- ✅ Validation des entrées utilisateur
- ✅ Préparation des requêtes SQL (prévention de l'injection)
- ✅ Variables d'environnement sensibles non exposées
- ✅ Authentification admin sécurisée
- ⚠️ À implémenter: HTTPS, CSRF protection, Rate limiting

## 📝 Notes Important

1. **Images**: Les images sont stockées dans le dossier `/public/uploads`
2. **Panier**: Géré côté client avec Context API
3. **Sessions**: À implémenter pour l'authentification persistante
4. **Emails**: À configurer pour les confirmations de commande

## 🐛 Troubleshooting

### Connexion BDD refusée

- Vérifier que MySQL est lancé
- Vérifier les identifiants dans `.env.local`
- Vérifier que la base de données existe

### Images non affichées

- Vérifier que le dossier `/public/uploads` existe
- Vérifier les permissions de fichier
- Vérifier que les chemins d'images dans la BD sont corrects

### Erreurs TypeScript

```bash
pnpm build
# pour vérifier les erreurs de compilation
```

## 📞 Support

Pour plus d'informations, consultez:

- Documentation Next.js: https://nextjs.org/docs
- Documentation MySQL: https://dev.mysql.com/doc
- Radix UI Components: https://www.radix-ui.com
