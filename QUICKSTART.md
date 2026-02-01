# 🚀 Guide de Démarrage Rapide

## ⚡ 5 Minutes pour Lancer le Projet

### 1️⃣ Préparer MySQL (1 min)

```bash
# Lancer MySQL
# Windows: Ouvrir Services ou XAMPP/WAMP
# Linux: sudo systemctl start mysql
# macOS: brew services start mysql

# Créer la base de données
mysql -u root -p
```

```sql
CREATE DATABASE fleuriste;
EXIT;
```

### 2️⃣ Configurer le Projet (1 min)

```bash
# Aller au dossier du projet
cd e:\ENSAM\S8\e-commerce-flower-website

# Créer le fichier .env.local
# Windows (PowerShell):
# @"
# MYSQL_HOST=localhost
# MYSQL_USER=root
# MYSQL_PASSWORD=
# MYSQL_DATABASE=fleuriste
# MYSQL_PORT=3306
# "@ | Out-File -Encoding UTF8 .env.local

# Ou créer manuellement le fichier .env.local avec ce contenu
```

### 3️⃣ Installer les Dépendances (2 min)

```bash
npm install
# ou
pnpm install
```

### 4️⃣ Initialiser la Base de Données (30 sec)

```bash
# Importer le schéma
mysql -u root -p fleuriste < scripts/mysql-schema.sql

# Importer les données d'images
mysql -u root -p fleuriste < scripts/mysql-migration-images.sql
```

### 5️⃣ Lancer le Serveur (30 sec)

```bash
npm run dev
# ou
pnpm dev
```

🎉 **Accédez à** `http://localhost:3000`

---

## 📱 Pages Disponibles

### 👥 Client (Public)

- 🏠 **Accueil**: `http://localhost:3000`
- 🛍️ **Boutique**: `http://localhost:3000/boutique`
- 🏷️ **Catégories**: `http://localhost:3000/categories`
- 🌸 **Services**: `http://localhost:3000/services`
- 🛒 **Panier**: `http://localhost:3000/panier`
- 📦 **Commande**: `http://localhost:3000/commande`
- 📞 **Contact**: `http://localhost:3000/contact`

### 👨‍💼 Admin (Protégé)

- 🔐 **Connexion**: `http://localhost:3000/admin/login`
- 📊 **Tableau de bord**: `http://localhost:3000/admin`
- 📦 **Produits**: `http://localhost:3000/admin/produits`
- 🏷️ **Catégories**: `http://localhost:3000/admin/categories`
- 🌸 **Services**: `http://localhost:3000/admin/services`
- 📋 **Commandes**: `http://localhost:3000/admin/commandes`

---

## 🔑 Identifiants Admin (Par défaut)

Pour créer un compte admin dans MySQL:

```sql
INSERT INTO admins (username, email, password)
VALUES ('admin', 'admin@fleuriste.com', SHA2('admin123', 256));
```

**Identifiants:**

- 👤 Username: `admin`
- 🔑 Password: `admin123`

---

## 📸 Ajouter du Contenu

### Ajouter un Produit via Admin

1. Aller à `/admin/produits`
2. Cliquer "Ajouter un produit"
3. Remplir le formulaire:
   - Nom du produit
   - Catégorie
   - Prix
   - Image
   - Stock
   - Description
4. Cliquer "Ajouter"

### Ajouter une Catégorie

1. Aller à `/admin/categories`
2. Cliquer "Ajouter une catégorie"
3. Remplir:
   - Nom
   - Description
   - Image
4. Cliquer "Ajouter"

---

## 🗂️ Structure des Dossiers

```
e-commerce-flower-website/
├── app/                      # Pages et API Next.js
│   ├── (client)/            # Pages publiques
│   │   ├── page.tsx         # Accueil
│   │   ├── boutique/        # Boutique
│   │   ├── categories/      # Catégories
│   │   ├── produit/         # Détails produit
│   │   ├── services/        # Services
│   │   ├── panier/          # Panier
│   │   ├── commande/        # Commande
│   │   └── contact/         # Contact
│   ├── admin/               # Pages administrateur
│   │   ├── page.tsx         # Tableau de bord
│   │   ├── produits/        # Gestion produits
│   │   ├── categories/      # Gestion catégories
│   │   ├── services/        # Gestion services
│   │   └── commandes/       # Gestion commandes
│   └── api/                 # API Routes
│       ├── products/
│       ├── categories/
│       ├── services/
│       ├── orders/
│       ├── auth/
│       └── upload/
├── components/              # Composants React
│   ├── client/              # Composants client
│   ├── admin/               # Composants admin
│   └── ui/                  # Composants UI (Shadcn)
├── lib/                     # Utilitaires
│   ├── db.ts               # Connexion MySQL
│   ├── data.ts             # Données mockées
│   ├── cart-context.tsx    # Panier (Context)
│   └── auth-context.tsx    # Auth (Context)
├── public/                  # Fichiers statiques
│   └── uploads/             # Images uploadées
└── scripts/                 # Scripts SQL
    ├── mysql-schema.sql     # Schéma de BD
    └── mysql-migration-images.sql
```

---

## 🐛 Dépannage Rapide

| Problème                      | Solution                                |
| ----------------------------- | --------------------------------------- |
| **Erreur MySQL**              | Vérifier `MYSQL_HOST` dans `.env.local` |
| **Port 3000 occupé**          | `npm run dev -- -p 3001`                |
| **Images ne s'affichent pas** | Créer `public/uploads/`                 |
| **Module non trouvé**         | `npm install` à nouveau                 |
| **Styles bizarres**           | `rm -rf .next && npm run dev`           |

Voir **TROUBLESHOOTING.md** pour plus de détails.

---

## 📚 Ressources

- 📖 **README.md** - Documentation complète
- 🔧 **TROUBLESHOOTING.md** - Résolution des problèmes
- 📡 **API_DOCUMENTATION.md** - Documentation des API
- 🎨 **Components** - Shadcn UI Components
- 🗄️ **MySQL** - Base de données

---

## ✅ Checklist

- [ ] MySQL lancé
- [ ] `.env.local` créé
- [ ] `npm install` exécuté
- [ ] Schema SQL importé
- [ ] `npm run dev` en cours
- [ ] Accessible à `http://localhost:3000`
- [ ] Admin créé dans la BD
- [ ] Images uploadées (optionnel)

---

## 🎯 Prochaines Étapes

1. **Ajouter des produits** via admin
2. **Personnaliser** les couleurs dans `tailwind.config.ts`
3. **Configurer** les images de marque
4. **Tester** le panier et la commande
5. **Déployer** sur Vercel ou un serveur

---

**Besoin d'aide?** Voir TROUBLESHOOTING.md ou consultez la documentation officielle.

Happy Coding! 🌸
