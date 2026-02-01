# 🔧 Configuration et Setup

Ce guide explique comment configurer correctement le projet pour utiliser le nouveau système de gestion des images.

---

## 📋 Prérequis

- Node.js 18+
- MySQL 8.0+
- npm ou pnpm
- Un éditeur de code (VS Code recommandé)

---

## 🚀 Installation Complète

### 1️⃣ Cloner et Installer

```bash
# Aller au dossier
cd e:\ENSAM\S8\e-commerce-flower-website

# Installer les dépendances
npm install
# ou
pnpm install
```

### 2️⃣ Créer la Structure de Dossiers

**Windows:**

```bash
scripts/setup-directories.bat
```

**Linux/Mac:**

```bash
bash scripts/setup-directories.sh
```

**Ou manuellement:**

```bash
mkdir -p public/uploads/products
mkdir -p public/uploads/temp
```

### 3️⃣ Configurer la Base de Données

**Créer la base de données:**

```bash
mysql -u root -p
```

```sql
CREATE DATABASE fleuriste;
EXIT;
```

**Importer le schéma:**

```bash
mysql -u root -p fleuriste < scripts/mysql-schema.sql
```

**Importer les données (optionnel):**

```bash
mysql -u root -p fleuriste < scripts/mysql-migration-images.sql
```

### 4️⃣ Configurer les Variables d'Environnement

Créer `.env.local` à la racine:

```env
# Database
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=votre_mot_de_passe
MYSQL_DATABASE=fleuriste
MYSQL_PORT=3306

# API
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 5️⃣ Lancer le Serveur

```bash
npm run dev
```

Accessible à: `http://localhost:3000`

---

## 🔐 Créer un Compte Admin

### Depuis MySQL

```sql
-- Se connecter à MySQL
mysql -u root -p fleuriste

-- Créer un admin
INSERT INTO admins (username, email, password)
VALUES ('admin', 'admin@fleuriste.com', SHA2('admin123', 256));

-- Vérifier
SELECT * FROM admins;
```

### Identifiants Par Défaut

- **Username:** admin
- **Password:** admin123
- **Email:** admin@fleuriste.com

**⚠️ Important:** Changez le mot de passe après le premier login!

---

## 📁 Vérifier la Structure

### Structure Créée

Après le setup, vous devriez avoir:

```
e-commerce-flower-website/
├── public/
│   ├── uploads/
│   │   ├── products/      ✅ (vide au départ)
│   │   └── temp/          ✅ (vide au départ)
│   └── ...
├── app/
├── lib/
│   └── file-manager.ts    ✅ (nouveau)
├── scripts/
│   ├── setup-directories.bat
│   ├── setup-directories.sh
│   └── ...
└── .env.local             ✅ (créé)
```

### Vérifier dans l'Explorateur

**Windows:**

```
Ouvrez: e:\ENSAM\S8\e-commerce-flower-website\public\uploads\
Vous devez voir:
  ├── products/  (dossier vide)
  └── temp/      (dossier vide)
```

**Linux/Mac:**

```bash
ls -la public/uploads/
# Output:
# drwxr-xr-x  products
# drwxr-xr-x  temp
```

---

## ✅ Tester la Configuration

### Test 1: Serveur lancé?

```bash
npm run dev
```

Vous devriez voir:

```
> next dev

  ▲ Next.js 14.x
  - Local:        http://localhost:3000
```

### Test 2: Page d'accueil accessible?

Allez à: `http://localhost:3000`

Vous devriez voir la page d'accueil du site.

### Test 3: Admin accessible?

Allez à: `http://localhost:3000/admin/login`

Connectez-vous avec:

- **Username:** admin
- **Password:** admin123

### Test 4: Ajouter un Produit?

1. Allez à `/admin/produits`
2. Cliquez "Ajouter un Produit"
3. Uploadez une image
4. Remplissez les infos
5. Cliquez "Ajouter"

**Résultat attendu:**

- ✅ Produit ajouté
- ✅ Images dans `/public/uploads/products/1/`
- ✅ Produit visible sur le site

---

## 🐛 Problèmes Courants

### Erreur: "Cannot find module 'mysql2'"

```bash
# Solution: Réinstaller les dépendances
npm install
```

### Erreur: "ECONNREFUSED 127.0.0.1:3306"

```
Signifie: MySQL n'est pas lancé

Solution:
- Démarrer MySQL depuis Services Windows
- Ou: mysql.server start (macOS)
- Ou: sudo systemctl start mysql (Linux)
```

### Erreur: "Unknown database 'fleuriste'"

```sql
-- Solution: Créer la base
mysql -u root -p
CREATE DATABASE fleuriste;
source scripts/mysql-schema.sql;
EXIT;
```

### Erreur: "Access denied for user 'root'@'localhost'"

```bash
# Vérifier .env.local
MYSQL_USER=root
MYSQL_PASSWORD=votre_mot_de_passe  # À mettre à jour
```

### Images ne s'upload pas

```bash
# Vérifier les dossiers
ls -la public/uploads/  # Linux/Mac
dir public\uploads\     # Windows

# Si manquants:
mkdir -p public/uploads/products
mkdir -p public/uploads/temp
```

---

## 🔄 Configuration pour Équipes

### Si Vous Êtes Plusieurs

1. **Partager le code:**

   ```bash
   git clone [repository]
   cd e-commerce-flower-website
   npm install
   ```

2. **Partager la BD (optionnel):**
   - Créer une base données MySQL accessible
   - Partager les credentials

3. **Ne pas commiter:**
   - `.env.local` (variables sensibles)
   - `node_modules/`
   - `public/uploads/` (images locales)

4. **Fichier `.gitignore` (déjà présent):**
   ```
   .env.local
   node_modules/
   .next/
   public/uploads/
   ```

---

## 🚀 Déploiement Préparation

### Avant de Déployer

1. **Vérifier la config:**

   ```bash
   # Environnement de production
   MYSQL_HOST=prod-db.example.com
   MYSQL_USER=prod_user
   MYSQL_PASSWORD=strong_password
   MYSQL_DATABASE=fleuriste
   ```

2. **Créer les dossiers:**

   ```bash
   mkdir -p /srv/uploads/products
   mkdir -p /srv/uploads/temp
   chmod 755 /srv/uploads/
   ```

3. **Tester localement:**

   ```bash
   npm run build
   npm start
   ```

4. **Vérifier les permissions:**
   - Dossier uploads accessible en lecture/écriture
   - Base de données accessible

---

## 📊 Commandes Utiles

### Développement

```bash
# Lancer le serveur
npm run dev

# Build
npm run build

# Production
npm start

# Linter
npm run lint
```

### Base de Données

```bash
# Accéder à MySQL
mysql -u root -p fleuriste

# Backup
mysqldump -u root -p fleuriste > backup.sql

# Restore
mysql -u root -p fleuriste < backup.sql

# Supprimer tout et réinitialiser
mysql -u root -p
DROP DATABASE fleuriste;
CREATE DATABASE fleuriste;
source scripts/mysql-schema.sql;
```

### Fichiers

```bash
# Lister les uploads
ls -R public/uploads/

# Compter les images
find public/uploads -type f | wc -l

# Nettoyer les fichiers temporaires
rm -rf public/uploads/temp/*

# Vérifier la taille
du -sh public/uploads/
```

---

## 📱 Configuration pour Développement Mobile

### Accéder depuis Votre Téléphone

1. **Trouver votre IP locale:**

   ```bash
   # Windows
   ipconfig

   # Linux/Mac
   ifconfig
   ```

2. **Démarrer avec cette IP:**

   ```bash
   npm run dev -- -H 0.0.0.0
   ```

3. **Accéder depuis le téléphone:**

   ```
   http://votre_ip_locale:3000
   ```

   Exemple: `http://192.168.1.100:3000`

---

## 🔒 Configuration Sécurité (Production)

### Variables à Sécuriser

```env
# SENSIBLE - Ne pas commiter
MYSQL_PASSWORD=secret_strong_password
JWT_SECRET=very_long_random_string
API_KEY=api_key_secret

# Peut être public
NEXT_PUBLIC_API_URL=https://www.votresite.com
MYSQL_HOST=prod.db.server.com
```

### HTTPS

```env
# En production, forcer HTTPS
NEXT_PUBLIC_API_URL=https://www.votresite.com
```

### Database Sécurité

```sql
-- Créer un utilisateur limité pour l'application
CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON fleuriste.* TO 'app_user'@'localhost';
FLUSH PRIVILEGES;

-- Utiliser 'app_user' en production
```

---

## 📚 Voir Aussi

- **QUICKSTART.md** - Démarrage rapide
- **TROUBLESHOOTING.md** - Problèmes et solutions
- **README.md** - Documentation générale
- **FINAL_SUMMARY.md** - Résumé du projet

---

## ✅ Checklist de Configuration

- [ ] Node.js installé
- [ ] MySQL installé et lancé
- [ ] Dossiers créés (`products/` et `temp/`)
- [ ] `.env.local` configuré
- [ ] Base de données créée
- [ ] Schema importé
- [ ] `npm install` exécuté
- [ ] `npm run dev` fonctionne
- [ ] Admin créé et testable
- [ ] Produit test ajouté

---

**Configuration terminée!** 🎉

Prochaine étape: Voir **[QUICKSTART.md](QUICKSTART.md)** ou **[ADMIN_GUIDE.md](ADMIN_GUIDE.md)**
