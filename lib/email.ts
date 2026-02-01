import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

// Create transporter configuration
const transporter: Transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false, // Allow self-signed certificates
  },
});

export interface OrderEmailData {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryCity: string;
  deliveryDate?: string;
  items: Array<{
    productName: string;
    quantity: number;
    price: number;
  }>;
  totalPrice: number;
  deliveryFee: number;
  finalTotal: number;
  cardMessage?: string;
  message?: string;
}

// Send confirmation email to customer
export async function sendCustomerConfirmationEmail(data: OrderEmailData) {
  const itemsHtml = data.items
    .map(
      (item) =>
        `<tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px; text-align: left;">${item.productName}</td>
          <td style="padding: 12px; text-align: center;">${item.quantity}</td>
          <td style="padding: 12px; text-align: right;">${item.price.toFixed(2)} DH</td>
          <td style="padding: 12px; text-align: right; font-weight: bold;">${(item.quantity * item.price).toFixed(2)} DH</td>
        </tr>`
    )
    .join("");

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 20px; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { background: white; padding: 20px; }
        .order-number { background: #f0f0f0; padding: 10px; border-radius: 4px; margin: 15px 0; }
        .order-number strong { color: #f5576c; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .summary { background: #f9f9f9; padding: 15px; border-radius: 4px; margin: 20px 0; }
        .summary-row { display: flex; justify-content: space-between; padding: 8px 0; }
        .total-row { font-weight: bold; font-size: 18px; color: #f5576c; border-top: 2px solid #f5576c; padding-top: 10px; }
        .footer { background: #f0f0f0; padding: 20px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
        .button { display: inline-block; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; margin-top: 10px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✓ Commande Confirmée!</h1>
          <p>Merci pour votre confiance</p>
        </div>
        
        <div class="content">
          <p>Bonjour <strong>${data.customerName}</strong>,</p>
          
          <p>Votre commande a été enregistrée avec succès et sera traitée dans les meilleurs délais.</p>
          
          <div class="order-number">
            Numéro de commande: <strong>${data.orderNumber}</strong>
          </div>
          
          <h3>Détails de votre commande:</h3>
          <table>
            <thead style="background: #f0f0f0;">
              <tr>
                <th style="padding: 12px; text-align: left;">Produit</th>
                <th style="padding: 12px; text-align: center;">Qté</th>
                <th style="padding: 12px; text-align: right;">P.U.</th>
                <th style="padding: 12px; text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          
          <div class="summary">
            <div class="summary-row">
              <span>Sous-total:</span>
              <span>${data.totalPrice.toFixed(2)} DH</span>
            </div>
            <div class="summary-row">
              <span>Frais de livraison:</span>
              <span>${data.deliveryFee > 0 ? `${data.deliveryFee.toFixed(2)} DH` : "Gratuit"}</span>
            </div>
            <div class="summary-row total-row">
              <span>Total TTC:</span>
              <span>${data.finalTotal.toFixed(2)} DH</span>
            </div>
          </div>
          
          <h3>Adresse de livraison:</h3>
          <p>
            ${data.deliveryAddress}<br>
            ${data.deliveryCity}
            ${data.deliveryDate ? `<br><strong>Date prévue:</strong> ${data.deliveryDate}` : ""}
          </p>
          
          ${data.cardMessage ? `<h3>Message sur la carte:</h3><p><em>"${data.cardMessage}"</em></p>` : ""}
          
          <p>Nous vous contacterons bientôt pour confirmer les détails de votre livraison.</p>
          
          <p style="margin-top: 30px; text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/commande" class="button">
              Suivre votre commande
            </a>
          </p>
          
          <p style="margin-top: 20px;">
            Cordialement,<br>
            <strong>L'équipe Fleurs et Cadeaux</strong>
          </p>
        </div>
        
        <div class="footer">
          <p>Cet email a été généré automatiquement. Merci de ne pas y répondre directement.</p>
          <p>© 2024 Fleurs et Cadeaux. Tous droits réservés.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    // Validate customer email
    if (!data.customerEmail || !data.customerEmail.includes("@")) {
      console.error("❌ Invalid customer email:", data.customerEmail);
      return false;
    }

    // Validate SMTP configuration
    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      console.error("❌ SMTP credentials not configured");
      return false;
    }

    const result = await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: data.customerEmail,
      subject: `Commande Confirmée - ${data.orderNumber}`,
      html: htmlContent,
    });

    console.log(`✅ Email CLIENT envoyé`);
    console.log(`   À: ${data.customerEmail}`);
    console.log(`   Commande: ${data.orderNumber}`);
    return true;
  } catch (error: any) {
    console.error("❌ ERREUR EMAIL CLIENT:");
    console.error("   Destinataire:", data.customerEmail);
    console.error("   Commande:", data.orderNumber);
    console.error("   Erreur:", error.message);
    return false;
  }
}

// Send order notification email to admin
export async function sendAdminOrderNotification(data: OrderEmailData) {
  const itemsHtml = data.items
    .map(
      (item) =>
        `<tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px; text-align: left;">${item.productName}</td>
          <td style="padding: 12px; text-align: center;">${item.quantity}</td>
          <td style="padding: 12px; text-align: right;">${item.price.toFixed(2)} DH</td>
          <td style="padding: 12px; text-align: right; font-weight: bold;">${(item.quantity * item.price).toFixed(2)} DH</td>
        </tr>`
    )
    .join("");

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 700px; margin: 0 auto; background: #f9f9f9; padding: 20px; border-radius: 8px; }
        .header { background: #2c3e50; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { background: white; padding: 20px; }
        .alert { background: #fff3cd; border-left: 4px solid #ffc107; padding: 12px; margin: 15px 0; border-radius: 4px; }
        .section { margin: 20px 0; }
        .section-title { background: #ecf0f1; padding: 10px; border-left: 4px solid #3498db; font-weight: bold; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 15px 0; }
        .info-item { padding: 10px; background: #f9f9f9; border-radius: 4px; }
        .info-label { font-weight: bold; color: #2c3e50; }
        table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        .footer { background: #f0f0f0; padding: 20px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📦 Nouvelle Commande Reçue!</h1>
          <p>Commande #${data.orderNumber}</p>
        </div>
        
        <div class="content">
          <div class="alert">
            <strong>⚠️ Action requise:</strong> Veuillez traiter cette commande dès que possible.
          </div>
          
          <div class="section">
            <div class="section-title">Informations Client</div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Nom</div>
                <div>${data.customerName}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Email</div>
                <div>${data.customerEmail}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Téléphone</div>
                <div>${data.customerPhone}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Date de la commande</div>
                <div>${new Date().toLocaleString("fr-FR")}</div>
              </div>
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">Adresse de Livraison</div>
            <div style="padding: 10px; background: #f9f9f9; border-radius: 4px;">
              <p>${data.deliveryAddress}<br>${data.deliveryCity}${data.deliveryDate ? `<br><strong>Date demandée:</strong> ${data.deliveryDate}` : ""}</p>
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">Détails des Produits</div>
            <table>
              <thead style="background: #ecf0f1;">
                <tr>
                  <th style="padding: 12px; text-align: left;">Produit</th>
                  <th style="padding: 12px; text-align: center;">Qté</th>
                  <th style="padding: 12px; text-align: right;">P.U.</th>
                  <th style="padding: 12px; text-align: right;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>
          </div>
          
          <div class="section">
            <div class="section-title">Résumé Financier</div>
            <div style="padding: 15px; background: #f9f9f9; border-radius: 4px;">
              <div style="display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #eee;">
                <span>Sous-total:</span>
                <span><strong>${data.totalPrice.toFixed(2)} DH</strong></span>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 2px solid #2c3e50;">
                <span>Frais de livraison:</span>
                <span><strong>${data.deliveryFee > 0 ? `${data.deliveryFee.toFixed(2)} DH` : "Gratuit"}</strong></span>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 10px 0; font-size: 18px; color: #e74c3c;">
                <span><strong>Total TTC:</strong></span>
                <span><strong>${data.finalTotal.toFixed(2)} DH</strong></span>
              </div>
            </div>
          </div>
          
          ${data.cardMessage ? `
          <div class="section">
            <div class="section-title">Message sur la Carte</div>
            <p style="font-style: italic; padding: 10px; background: #f9f9f9; border-radius: 4px;">"${data.cardMessage}"</p>
          </div>
          ` : ""}
          
          ${data.message ? `
          <div class="section">
            <div class="section-title">Instructions de Livraison</div>
            <p style="padding: 10px; background: #f9f9f9; border-radius: 4px;">${data.message}</p>
          </div>
          ` : ""}
        </div>
        
        <div class="footer">
          <p>Cet email a été généré automatiquement par le système de gestion de commandes.</p>
          <p>© 2024 Fleurs et Cadeaux. Tous droits réservés.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    // Validate admin email
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_EMAIL.includes("@")) {
      console.error("❌ Admin email not configured properly");
      return false;
    }

    // Validate SMTP configuration
    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      console.error("❌ SMTP credentials not configured");
      return false;
    }

    const result = await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `[URGENCE] Nouvelle Commande - ${data.orderNumber} - ${data.finalTotal.toFixed(2)} DH`,
      html: htmlContent,
    });

    console.log(`✅ Email ADMIN envoyé`);
    console.log(`   À: ${process.env.ADMIN_EMAIL}`);
    console.log(`   Commande: ${data.orderNumber}`);
    console.log(`   Client: ${data.customerName}`);
    console.log(`   Total: ${data.finalTotal.toFixed(2)} DH`);
    return true;
  } catch (error: any) {
    console.error("❌ ERREUR EMAIL ADMIN:");
    console.error("   Destinataire:", process.env.ADMIN_EMAIL);
    console.error("   Commande:", data.orderNumber);
    console.error("   Client:", data.customerName);
    console.error("   Erreur:", error.message);
    if (error.code) console.error("   Code:", error.code);
    return false;
  }
}
