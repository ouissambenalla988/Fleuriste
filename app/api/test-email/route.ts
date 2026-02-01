import { NextResponse } from "next/server";
import { sendCustomerConfirmationEmail, sendAdminOrderNotification } from "@/lib/email";

export async function GET(request: Request) {
  console.log("🧪 [TEST-EMAIL] Starting email configuration test...");

  try {
    const testEmail = process.env.SMTP_USER;
    const adminEmail = process.env.ADMIN_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;

    // Validate configuration
    console.log("🔍 [TEST-EMAIL] Checking SMTP configuration:");
    console.log(`   ├─ SMTP_USER: ${testEmail ? "✓ Set" : "✗ Missing"}`);
    console.log(`   ├─ ADMIN_EMAIL: ${adminEmail ? "✓ Set" : "✗ Missing"}`);
    console.log(`   └─ SMTP_PASSWORD: ${smtpPassword ? "✓ Set" : "✗ Missing"}`);

    if (!testEmail || !adminEmail || !smtpPassword) {
      console.error("❌ [TEST-EMAIL] Missing required SMTP configuration");
      return NextResponse.json(
        {
          error: "SMTP configuration missing",
          configuration: {
            smtp_user: testEmail ? "✓ Set" : "✗ Missing",
            admin_email: adminEmail ? "✓ Set" : "✗ Missing",
            smtp_password: smtpPassword ? "✓ Set" : "✗ Missing",
          },
          help: "Configure missing variables in .env.local file",
        },
        { status: 400 }
      );
    }

    const testData = {
      orderNumber: "ALM-TEST-001",
      customerName: "Test Client",
      customerEmail: testEmail, // Use SMTP_USER for testing
      customerPhone: "0612345678",
      deliveryAddress: "123 Rue Test",
      deliveryCity: "Casablanca",
      deliveryDate: "2024-02-10",
      cardMessage: "Message de test",
      message: "Instructions de test",
      items: [
        {
          productName: "Test Bouquet",
          quantity: 1,
          price: 250,
        },
      ],
      totalPrice: 250,
      deliveryFee: 30,
      finalTotal: 280,
    };

    console.log("📧 [TEST-EMAIL] Sending test emails...");
    console.log(`   ├─ Customer email will be sent to: ${testEmail}`);
    console.log(`   └─ Admin email will be sent to: ${adminEmail}`);

    const [customerResult, adminResult] = await Promise.all([
      sendCustomerConfirmationEmail(testData),
      sendAdminOrderNotification(testData),
    ]);

    console.log("✅ [TEST-EMAIL] Test email results:");
    console.log(`   ├─ Customer email: ${customerResult ? "✓ Sent" : "✗ Failed"}`);
    console.log(`   └─ Admin email: ${adminResult ? "✓ Sent" : "✗ Failed"}`);

    return NextResponse.json({
      success: customerResult && adminResult,
      message: "Email test completed",
      results: {
        customer_email: {
          sent_to: testEmail,
          status: customerResult ? "✓ Success" : "✗ Failed",
        },
        admin_email: {
          sent_to: adminEmail,
          status: adminResult ? "✓ Success" : "✗ Failed",
        },
      },
      smtp_config: {
        user: testEmail,
        admin_email: adminEmail,
        configured: true,
      },
      next_steps: customerResult && adminResult 
        ? ["✓ SMTP is correctly configured", "✓ You can now create orders"]
        : ["✗ Check email service logs", "✗ Verify SMTP credentials in .env.local"],
    });
  } catch (error: any) {
    console.error("❌ [TEST-EMAIL] Test failed:");
    console.error("   Error:", error.message);
    if (error.code) console.error("   Code:", error.code);

    return NextResponse.json(
      {
        error: "Email test failed",
        details: error.message,
        error_code: error.code,
        troubleshooting: [
          "1. Check SMTP credentials in .env.local",
          "2. Verify Gmail app password is correct",
          "3. Ensure 'Less secure app access' is enabled",
          "4. Check email recipient addresses are valid",
        ],
      },
      { status: 500 }
    );
  }
}
