# 📧 Email System Documentation

## Overview

The email system has been fully corrected and improved with enhanced logging and error handling. It consists of three main components:

1. **Email Service** (`/lib/email.ts`) - Core email sending functions
2. **Order Creation API** (`/app/api/orders/create/route.ts`) - Creates orders and triggers emails
3. **Test Endpoint** (`/app/api/test-email/route.ts`) - Validates email configuration

---

## 1. Email Service (`/lib/email.ts`)

### Key Functions

#### `sendCustomerConfirmationEmail(data: OrderEmailData)`

Sends order confirmation to the customer with:

- Order number and details
- Product list with prices
- Delivery information
- Order tracking link
- Payment summary

**Validations:**

- ✓ Validates customer email format (must contain @)
- ✓ Checks SMTP credentials are configured
- ✓ Logs all details for debugging

**Logging Output:**

```
✅ Email CLIENT envoyé
   À: customer@email.com
   Commande: ALM-20240210-ABC123
```

#### `sendAdminOrderNotification(data: OrderEmailData)`

Sends alert to admin with:

- Complete customer information
- Full order details with items
- Financial summary
- Alert banner for urgent action

**Validations:**

- ✓ Validates admin email format
- ✓ Checks SMTP credentials are configured
- ✓ Includes customer name and order total in logs

**Logging Output:**

```
✅ Email ADMIN envoyé
   À: admin@email.com
   Commande: ALM-20240210-ABC123
   Client: Jean Dupont
   Total: 350.00 DH
```

### Configuration

Required environment variables in `.env.local`:

```env
# Gmail SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Additional Configuration
SMTP_FROM=noreply@yoursite.com
ADMIN_EMAIL=admin@yoursite.com
```

**Gmail App Password Setup:**

1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer"
3. Generate a 16-character password
4. Use this password in SMTP_PASSWORD (remove spaces)

---

## 2. Order Creation API (`/app/api/orders/create/route.ts`)

### Endpoint

```
POST /api/orders/create
```

### Request Format

```json
{
  "customer_name": "Jean Dupont",
  "customer_email": "jean@email.com",
  "customer_phone": "0612345678",
  "delivery_address": "123 Rue de Paris",
  "delivery_city": "Casablanca",
  "delivery_date": "2024-02-10",
  "card_message": "Avec mes meilleurs vœux",
  "message": "Livrer après 18h",
  "items": [
    {
      "product_id": 1,
      "product_name": "Bouquet Rose Rouge",
      "quantity": 2,
      "price": 150
    }
  ],
  "total_price": 300,
  "delivery_fee": 30,
  "final_total": 330
}
```

### Process Flow with Logging

```
📨 [ORDER API] Début de création de commande...
📌 [ORDER API] Order number generated: ALM-20240210-ABC123
💾 [ORDER API] Saving order to database...
✅ [ORDER API] Order created in DB (ID: 42)
✅ [ORDER API] 2 order items inserted
✅ [ORDER API] Product stock updated
📧 [ORDER API] Sending confirmation emails for order ALM-20240210-ABC123...
✅ [ORDER API] Order ALM-20240210-ABC123 created successfully!
✅ [EMAIL] Email sending results:
   ├─ Customer email: ✓ Sent
   └─ Admin email: ✓ Sent
```

### Response (Success)

```json
{
  "success": true,
  "orderNumber": "ALM-20240210-ABC123",
  "orderId": 42,
  "message": "Order created successfully. Confirmation emails have been sent."
}
```

### Error Handling

- ✓ Validates all required customer information
- ✓ Checks delivery address is provided
- ✓ Ensures order has at least one item
- ✓ Database transaction for atomicity
- ✓ Detailed error messages in logs

---

## 3. Test Endpoint (`/app/api/test-email/route.ts`)

### Endpoint

```
GET /api/test-email
```

### Purpose

Validates SMTP configuration and tests email delivery before processing real orders.

### Check Process

```
🧪 [TEST-EMAIL] Starting email configuration test...
🔍 [TEST-EMAIL] Checking SMTP configuration:
   ├─ SMTP_USER: ✓ Set
   ├─ ADMIN_EMAIL: ✓ Set
   └─ SMTP_PASSWORD: ✓ Set
📧 [TEST-EMAIL] Sending test emails...
   ├─ Customer email will be sent to: your-email@gmail.com
   └─ Admin email will be sent to: admin@yoursite.com
✅ [TEST-EMAIL] Test email results:
   ├─ Customer email: ✓ Sent
   └─ Admin email: ✓ Sent
```

### Response (Success)

```json
{
  "success": true,
  "message": "Email test completed",
  "results": {
    "customer_email": {
      "sent_to": "your-email@gmail.com",
      "status": "✓ Success"
    },
    "admin_email": {
      "sent_to": "admin@yoursite.com",
      "status": "✓ Success"
    }
  },
  "smtp_config": {
    "user": "your-email@gmail.com",
    "admin_email": "admin@yoursite.com",
    "configured": true
  },
  "next_steps": [
    "✓ SMTP is correctly configured",
    "✓ You can now create orders"
  ]
}
```

### Response (Configuration Missing)

```json
{
  "error": "SMTP configuration missing",
  "configuration": {
    "smtp_user": "✗ Missing",
    "admin_email": "✗ Missing",
    "smtp_password": "✗ Missing"
  },
  "help": "Configure missing variables in .env.local file"
}
```

---

## Logging System

All email operations include detailed logging with prefixes for easy tracking:

| Prefix | Meaning               | Example                |
| ------ | --------------------- | ---------------------- |
| 📧     | Email operation start | 📧 Sending emails...   |
| ✅     | Success               | ✅ Email CLIENT envoyé |
| ❌     | Error/Failure         | ❌ ERREUR EMAIL ADMIN  |
| 🔍     | Configuration check   | 🔍 Checking SMTP...    |
| 📌     | Information           | 📌 Order generated     |
| 💾     | Database operation    | 💾 Saving order...     |
| 🧪     | Testing               | 🧪 Starting test...    |

### Error Logging Details

When an email fails, the system logs:

```
❌ ERREUR EMAIL CLIENT:
   Destinataire: customer@email.com
   Commande: ALM-20240210-ABC123
   Erreur: Authentication failed
   Code: EAUTH
```

---

## Setup Checklist

- [ ] Create `.env.local` file (copy from `.env.example`)
- [ ] Set Gmail app password (from Google Account settings)
- [ ] Configure SMTP_USER (your Gmail address)
- [ ] Configure ADMIN_EMAIL (admin email to receive notifications)
- [ ] Test configuration with `/api/test-email`
- [ ] Verify emails in Gmail inbox
- [ ] Create a test order to confirm everything works

---

## Troubleshooting

### Issue: "SMTP credentials not configured"

**Solution:**

1. Create `.env.local` file (not just `.env.example`)
2. Set SMTP_USER and SMTP_PASSWORD
3. Restart your development server

### Issue: "Self-signed certificate in certificate chain"

**Status:** ✓ Fixed (TLS configured with `rejectUnauthorized: false`)

### Issue: "App password used to sign in was removed"

**Solution:**

1. Go to https://myaccount.google.com/apppasswords
2. Generate a new password
3. Update SMTP_PASSWORD in `.env.local`
4. Restart server

### Issue: Admin email not received

**Solution:**

1. Check ADMIN_EMAIL is valid and matches your email
2. Test with `/api/test-email` first
3. Check spam/promotions folder
4. Review server logs for error messages

### Issue: Emails send but with empty content

**Solution:**

1. Ensure all required fields in order data are present
2. Check product names are not undefined
3. Verify prices are numbers, not strings

---

## Testing Orders

Once email system is working, test with actual orders:

1. **Via Frontend:**
   - Go to `/commande` page
   - Fill out all required fields
   - Complete the order
   - Check email inbox

2. **Via API (cURL):**

```bash
curl -X POST http://localhost:3000/api/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Test User",
    "customer_email": "user@email.com",
    "customer_phone": "0612345678",
    "delivery_address": "123 Rue Test",
    "delivery_city": "Casablanca",
    "items": [{"product_id": 1, "product_name": "Bouquet", "quantity": 1, "price": 250}],
    "total_price": 250,
    "delivery_fee": 30,
    "final_total": 280
  }'
```

---

## Email Templates

Both customer and admin emails use professional HTML templates with:

- Header with gradient background
- Organized sections with color coding
- Responsive product table
- Financial summary
- Footer with company info
- Inline CSS (no external stylesheets needed)

---

## Performance Notes

- ✓ Emails are sent asynchronously (non-blocking)
- ✓ Order is created and returned to client immediately
- ✓ Emails are queued for background processing
- ✓ Failed emails don't prevent order creation
- ✓ Retries handled by email service

---

## Security Best Practices

✓ **Never commit `.env.local`** - it contains credentials
✓ **Use Gmail app passwords** - not your main password
✓ **Enable 2FA on Gmail account** - for app password access
✓ **Rotate passwords periodically** - generate new app passwords
✓ **Validate input** - all customer data is validated
✓ **Log sensitive actions** - but not passwords/tokens

---

## API Reference Summary

| Endpoint             | Method | Purpose                          | Status Code |
| -------------------- | ------ | -------------------------------- | ----------- |
| `/api/orders/create` | POST   | Create order & send emails       | 201/400/500 |
| `/api/test-email`    | GET    | Test email configuration         | 200/400/500 |
| `/api/orders/track`  | GET    | Retrieve order by number & email | 200/404/500 |

---

**Last Updated:** 2024-02-10  
**Version:** 1.0.0 (Enhanced with comprehensive logging and error handling)
