# 📧 Guide de Test - Système d'Envoi d'Emails

## ✅ Étapes pour tester les emails

### 1️⃣ **Vérifier la configuration du `.env.local`**

Assure-toi que ton fichier `.env.local` contient:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=ouissamebenalla.ia@gmail.com
SMTP_PASSWORD=qrum mdwu cgiz etor
SMTP_FROM=noreply@yoursite.com
ADMIN_EMAIL=ouissamebenalla.ia@gmail.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 2️⃣ **Redémarre le serveur**

```bash
# Arrête le serveur (Ctrl+C)
# Puis redémarre:
npm run dev
```

### 3️⃣ **Test 1: Endpoint de test d'email**

Va à: `http://localhost:3000/api/test-email`

Tu devrais voir une réponse JSON avec les statuts d'envoi.

### 4️⃣ **Test 2: Commande complète**

1. Va sur `/commande`
2. Remplis avec un vrai email
3. Confirme la commande
4. Vérifie ta boîte mail (et spam)

## 📋 **Emails attendus**

**Email Client:**
- Confirmation de commande
- Détails de la commande
- Adresse de livraison

**Email Admin:**
- Notification de nouvelle commande
- Infos client complètes
- Détails pour traitement
