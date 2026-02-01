# Guide de Résolution des Problèmes Courants

## 🔧 Installation et Configuration

### Erreur: Module "mysql2" non trouvé

**Solution:**

```bash
pnpm install
# ou
npm install
```

### Erreur: Port 3000 déjà utilisé

**Solution:**

```bash
# Utiliser un port différent
next dev -p 3001
```

## 🗄️ Base de Données

### Erreur: "ECONNREFUSED 127.0.0.1:3306"

**Signifie:** MySQL n'est pas lancé

**Solutions:**

1. Sur Windows:

   ```bash
   # Lancer MySQL depuis les Services Windows
   # Ou via XAMPP/WAMP
   ```

2. Sur Linux:

   ```bash
   sudo systemctl start mysql
   ```

3. Sur macOS:
   ```bash
   brew services start mysql
   ```

### Erreur: "Access denied for user 'root'@'localhost'"

**Signifie:** Mauvais mot de passe ou utilisateur

**Solutions:**

1. Vérifier le `.env.local`
2. Réinitialiser le mot de passe MySQL:
   ```bash
   mysql -u root
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'nouveau_mot_de_passe';
   FLUSH PRIVILEGES;
   ```

### Erreur: "Unknown database 'fleuriste'"

**Signifie:** La base de données n'existe pas

**Solution:**

```bash
mysql -u root -p
CREATE DATABASE fleuriste;
USE fleuriste;
source scripts/mysql-schema.sql;
source scripts/mysql-migration-images.sql;
```

## 📸 Images et Uploads

### Les images n'apparaissent pas

**Vérifications:**

1. Créer le dossier uploads:

   ```bash
   mkdir -p public/uploads
   ```

2. Vérifier les permissions:

   ```bash
   # Linux/Mac
   chmod 755 public/uploads
   ```

3. Vérifier les chemins dans la base de données:

   ```sql
   SELECT id, image FROM products LIMIT 5;
   ```

4. Vérifier que les images existent:
   ```bash
   ls public/uploads/
   ```

### Erreur lors du upload d'images

**Solutions:**

1. Vérifier le `app/api/upload/route.ts`
2. Vérifier les permissions du dossier uploads
3. Limiter la taille des fichiers si nécessaire

## 🔐 Authentification

### Problème de connexion admin

1. Vérifier l'enregistrement de l'admin dans la BD:

   ```sql
   SELECT * FROM admins;
   ```

2. Créer un compte admin:
   ```sql
   INSERT INTO admins (username, email, password)
   VALUES ('admin', 'admin@fleuriste.com', SHA2('password123', 256));
   ```

## 🎨 Interface Utilisateur

### Problème: Styles CSS non appliqués

**Solutions:**

1. Reconstruire le projet:

   ```bash
   rm -rf .next
   npm run build
   ```

2. Vérifier tailwind.config.ts

3. Redémarrer le serveur de développement:
   ```bash
   npm run dev
   ```

## 🚀 Déploiement

### Erreur lors du build en production

1. Vérifier les variables d'environnement:

   ```bash
   echo $MYSQL_HOST
   ```

2. S'assurer que la base de données est accessible depuis le serveur

3. Vérifier les logs:
   ```bash
   npm run build -- --debug
   ```

## 📊 Vérifications Utiles

### Vérifier la connexion à la base de données

Créer un fichier test dans `lib/test-db.ts`:

```typescript
import { query } from "@/lib/db";

export async function testConnection() {
  try {
    const result = await query("SELECT 1");
    console.log("✅ Connexion BDD OK");
    return true;
  } catch (error) {
    console.error("❌ Erreur connexion BDD:", error);
    return false;
  }
}
```

Puis importer et appeler dans une page.

### Vérifier les variables d'environnement

Créer un fichier `lib/check-env.ts`:

```typescript
export function checkEnvironment() {
  console.log("MYSQL_HOST:", process.env.MYSQL_HOST);
  console.log("MYSQL_DATABASE:", process.env.MYSQL_DATABASE);
  console.log("MYSQL_USER:", process.env.MYSQL_USER);
  // Ne pas afficher le mot de passe!
}
```

## 📚 Ressources Supplémentaires

- **MySQL**: https://dev.mysql.com/doc/refman/8.0/en/
- **Next.js**: https://nextjs.org/docs
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Tailwind CSS**: https://tailwindcss.com/docs

## ✅ Checklist Post-Installation

- [ ] MySQL lancé
- [ ] Base de données créée
- [ ] Tables créées (schema.sql exécuté)
- [ ] Variables d'environnement configurées
- [ ] Dossier `public/uploads` créé
- [ ] `npm install` exécuté
- [ ] `npm run dev` lance sans erreurs
- [ ] Accès à `http://localhost:3000` réussi
