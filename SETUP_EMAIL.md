# Configuration des Emails - Système de Commandes

## Vue d'ensemble

Le système de commandes envoie automatiquement deux emails:

1. **Email de confirmation** au client pour confirmer sa commande
2. **Email de notification** à l'admin pour lui informer de la nouvelle commande

## Configuration SMTP

### Avec Gmail (Recommandé)

1. **Activer l'authentification à deux facteurs** sur votre compte Google
2. **Créer un mot de passe d'application**:
   - Allez sur https://myaccount.google.com/apppasswords
   - Sélectionnez "Courrier" et "Windows (ou autre)"
   - Google générera un mot de passe à 16 caractères
3. **Ajouter à votre fichier `.env.local`**:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=votre.email@gmail.com
SMTP_PASSWORD=xxxx xxxx xxxx xxxx
SMTP_FROM=votre.email@gmail.com
ADMIN_EMAIL=admin@yoursite.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Avec un serveur SMTP personnalisé

Contactez votre fournisseur d'hébergement pour obtenir:

- Host SMTP
- Port SMTP
- Identifiant
- Mot de passe
- Adresse d'expédition (From)

### Avec Mailtrap (pour tester)

1. Créer un compte sur https://mailtrap.io
2. Obtenir les credentials du projet
3. Ajouter à `.env.local`:

```bash
SMTP_HOST=send.mailtrap.io
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=votre_username
SMTP_PASSWORD=votre_password
SMTP_FROM=hello@example.com
ADMIN_EMAIL=admin@yoursite.com
```

## Variables d'environnement requises

| Variable               | Description                      | Exemple                                 |
| ---------------------- | -------------------------------- | --------------------------------------- |
| `SMTP_HOST`            | Host du serveur SMTP             | `smtp.gmail.com`                        |
| `SMTP_PORT`            | Port du serveur SMTP             | `587` ou `465`                          |
| `SMTP_SECURE`          | Utiliser SSL/TLS                 | `false` (pour 587) ou `true` (pour 465) |
| `SMTP_USER`            | Email/Identifiant SMTP           | `votre.email@gmail.com`                 |
| `SMTP_PASSWORD`        | Mot de passe SMTP                | Votre mot de passe                      |
| `SMTP_FROM`            | Adresse d'expédition             | `noreply@yoursite.com`                  |
| `ADMIN_EMAIL`          | Email admin pour notifications   | `admin@yoursite.com`                    |
| `NEXT_PUBLIC_BASE_URL` | URL de base du site (pour liens) | `https://yoursite.com`                  |

## Structure des emails

### Email Client

- En-tête: "✓ Commande Confirmée!"
- Contient:
  - Numéro de commande unique
  - Liste des produits avec quantités et prix
  - Total TTC
  - Adresse de livraison
  - Message personnalisé (si fourni)
  - Lien pour suivre la commande

### Email Admin

- En-tête: "📦 Nouvelle Commande Reçue!"
- Contient:
  - Informations client (nom, email, téléphone)
  - Détails de livraison
  - Liste complète des produits
  - Montant total
  - Message sur la carte (si fourni)
  - Instructions de livraison (si fournies)

## Dépannage

### "SMTP authentication failed"

- Vérifiez que vos credentials sont corrects
- Pour Gmail, utilisez le mot de passe d'application (16 caractères), pas votre mot de passe Gmail

### "Error: timeout"

- Vérifiez votre connexion Internet
- Vérifiez que le host et le port sont corrects
- Essayez avec un port alternatif (465 avec `SMTP_SECURE=true`)

### Emails non reçus

- Vérifiez le dossier spam
- Testez avec Mailtrap pour déboguer
- Vérifiez dans les logs du serveur

### "Cannot find module 'nodemailer'"

- Exécutez: `npm install nodemailer`
- Ou: `pnpm install nodemailer`

## Test en développement

1. Utiliser Mailtrap (gratuit, parfait pour tester)
2. Ou utiliser les credentials Gmail
3. Passer une commande et vérifier que les emails arrivent

## Production

Avant de déployer:

1. Configurer un vrai domaine email
2. Utiliser des variables d'environnement sécurisées (pas dans le code)
3. Tester les emails
4. Monitorer les erreurs d'envoi

## Fichiers concernés

- `/lib/email.ts` - Service d'envoi d'emails
- `/app/api/orders/create/route.ts` - Endpoint création commande
- `/app/(client)/commande/page.tsx` - Formulaire de commande
