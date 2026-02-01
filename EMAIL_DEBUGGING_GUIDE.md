# 🔧 Email System Debugging Guide

## Quick Fixes

### 1. Test Email Configuration

```bash
# Visit this URL in your browser to test everything
http://localhost:3000/api/test-email
```

Expected response if working:

```json
{
  "success": true,
  "results": {
    "customer_email": { "status": "✓ Success" },
    "admin_email": { "status": "✓ Success" }
  }
}
```

---

## Common Issues & Solutions

### ❌ "SMTP configuration missing"

**Check 1:** File exists?

```bash
# Windows PowerShell
Test-Path "e:\ENSAM\S8\e-commerce-flower-website\.env.local"
```

**Check 2:** Required variables?

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-16-char-password
ADMIN_EMAIL=admin@yoursite.com
```

**Fix:**

1. Create `.env.local` if missing
2. Copy all variables from `.env.example`
3. Restart dev server: `npm run dev`

---

### ❌ "Authentication failed" / "Invalid credentials"

**Check 1:** Gmail app password (not your main password!)

- Go: https://myaccount.google.com/apppasswords
- Create app password (16 characters)
- Use WITHOUT spaces

**Check 2:** Format correct?

```env
# ✓ CORRECT (spaces removed)
SMTP_PASSWORD=abcdefghijklmnop

# ✗ WRONG (with spaces)
SMTP_PASSWORD=abcd efgh ijkl mnop
```

**Fix:**

1. Generate new app password from Google Account
2. Remove ALL spaces
3. Update `.env.local`
4. Restart server

---

### ❌ "self-signed certificate in certificate chain"

**Status:** Already fixed in code! ✓

If still occurring:

- Check `/lib/email.ts` line ~50 has:

```typescript
tls: {
  rejectUnauthorized: false;
}
```

---

### ❌ "Customer email not received"

**Check 1:** Email format valid?

```
✓ test@gmail.com
✓ user.name@company.com
✗ test@
✗ @gmail.com
```

**Check 2:** Email exists?

- Verify customer entered real email
- Not in spam/promotions folder

**Check 3:** Admin email configured?

```env
ADMIN_EMAIL=admin@yoursite.com  # Must be real email
```

**Fix:**

1. Test with `/api/test-email`
2. Check browser console for errors
3. Check server logs (npm run dev output)

---

### ❌ "Admin email not received"

**Check 1:** Admin email configured?

```env
# Must have valid email
ADMIN_EMAIL=admin@email.com

# ✗ Wrong
ADMIN_EMAIL=admin@site.com  # if domain not configured
```

**Check 2:** Check spam folder

**Check 3:** Server logs show success?

```
✅ Email ADMIN envoyé
   À: admin@email.com
   Status: Success
```

**Fix:**

1. Verify ADMIN_EMAIL in `.env.local`
2. Check spam/promotions in Gmail
3. Use `/api/test-email` to confirm

---

### ❌ "Emails send but with empty/broken content"

**Check 1:** Product names defined?

```javascript
// ✓ CORRECT
{
  product_id: 1,
  product_name: "Bouquet Rose",  // Must have name
  quantity: 2,
  price: 150
}

// ✗ WRONG
{
  product_id: 1,
  // product_name missing!
  quantity: 2,
  price: 150
}
```

**Check 2:** Prices are numbers?

```javascript
// ✓ CORRECT
price: 250; // number

// ✗ WRONG
price: "250"; // string
```

**Fix:**

1. Ensure all order items have product_name
2. Ensure prices are numbers
3. Test order creation

---

## Server Logs Reference

### Good Logs (Everything Working)

```
📨 [ORDER API] Début de création de commande...
📌 [ORDER API] Order number generated: ALM-20240210-ABC123
💾 [ORDER API] Saving order to database...
✅ [ORDER API] Order created in DB (ID: 42)
✅ [ORDER API] 2 order items inserted
✅ [ORDER API] Product stock updated
📧 [ORDER API] Sending confirmation emails...
✅ [EMAIL] Email sending results:
   ├─ Customer email: ✓ Sent
   └─ Admin email: ✓ Sent
✅ [ORDER API] Order ALM-20240210-ABC123 created successfully!
```

### Error Logs (Debugging)

```
❌ [ORDER API] Error creating order:
   Error: ECONNREFUSED
   Stack: [error trace...]

→ Means database connection failed
```

```
❌ ERREUR EMAIL CLIENT:
   Destinataire: invalid-email
   Commande: ALM-20240210-ABC123
   Erreur: Invalid email address

→ Means email format is wrong
```

```
❌ [EMAIL] Error during email sending:
   Error: SMTP connection failed

→ Means SMTP credentials wrong or Gmail blocked
```

---

## Step-by-Step Debugging

### Step 1: Verify Configuration

```bash
# Run this test endpoint
curl http://localhost:3000/api/test-email

# Expected result: "success": true
```

### Step 2: Check Environment File

```bash
# Verify .env.local exists and has values
cat .env.local

# Must show non-empty values for:
# SMTP_USER
# SMTP_PASSWORD
# ADMIN_EMAIL
```

### Step 3: Restart Server

```bash
# Kill running server (Ctrl+C)
# Then restart
npm run dev
```

### Step 4: Test Email Endpoint

```bash
# In browser or Postman
GET http://localhost:3000/api/test-email

# Check response:
# - success: true = emails working
# - success: false = see error details
```

### Step 5: Create Test Order

```bash
# Use order form at /commande page
# Or via API curl command
POST http://localhost:3000/api/orders/create

# Check logs in terminal
# Look for: ✅ Email ADMIN envoyé
#           ✅ Email CLIENT envoyé
```

### Step 6: Verify Emails Received

- Check inbox for both emails
- Check spam/promotions folder
- Check email formatting

---

## Log Output Location

### Development Server

```bash
# Terminal/Console where you ran: npm run dev
# Scroll up to see email logs
```

### With Logger Library (if configured)

```
# Logs might appear in:
# - logs/email.log
# - logs/server.log
# - logs/error.log
```

---

## Gmail Configuration

### Generate App Password

1. Go to: https://myaccount.google.com/apppasswords
2. Select App: Mail
3. Select Device: Windows Computer (or your OS)
4. Click Generate
5. Copy 16-character password (REMOVE SPACES)
6. Update `.env.local`

### Allow Less Secure Access (if needed)

1. Go to: https://myaccount.google.com/lesssecureapps
2. Enable "Allow less secure app access"
3. Click Allow
4. Try again

### Enable 2-Factor Authentication

1. Improves security
2. Required for app passwords
3. Go to: https://myaccount.google.com/security

---

## Quick Commands

### Restart Development Server

```bash
# Kill current server (Ctrl+C)
# Then:
npm run dev

# Or use:
npm run dev -- --clear
```

### View `.env.local` Contents

```bash
cat .env.local

# Or edit directly:
code .env.local
```

### Test Single Email Function

```bash
# Access test endpoint in browser
http://localhost:3000/api/test-email

# Or with curl
curl -X GET http://localhost:3000/api/test-email
```

### View Email in Database

```sql
-- Check if order was saved
SELECT * FROM orders ORDER BY created_at DESC LIMIT 1;

-- Check order items
SELECT * FROM order_items WHERE order_id = [ID];
```

---

## Checklist for Debugging

- [ ] `.env.local` file exists (not just `.env.example`)
- [ ] `SMTP_USER` is set to valid Gmail address
- [ ] `SMTP_PASSWORD` is set to 16-char app password (no spaces)
- [ ] `ADMIN_EMAIL` is set to valid email
- [ ] Server restarted after `.env.local` changes
- [ ] `/api/test-email` returns success
- [ ] Both customer and admin emails received
- [ ] Server logs show ✅ success messages
- [ ] Emails in inbox (not spam)
- [ ] Email content displays correctly

---

## Contact Information

If issues persist:

1. Check server logs completely (scroll up)
2. Verify all `.env.local` values
3. Try restarting both:
   - Development server
   - Browser (clear cache)
4. Generate new Gmail app password
5. Use `/api/test-email` to isolate issue

**Last Updated:** 2024-02-10
