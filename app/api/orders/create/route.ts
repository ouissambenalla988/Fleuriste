import { NextRequest, NextResponse } from "next/server";
import { query, transaction } from "@/lib/db";
import { sendCustomerConfirmationEmail, sendAdminOrderNotification } from "@/lib/email";
import type { PoolConnection } from "mysql2/promise";

interface OrderItem {
  product_id: number;
  product_name?: string;
  quantity: number;
  price: number;
}

interface CreateOrderRequest {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_city: string;
  delivery_date?: string;
  card_message?: string;
  message?: string;
  items: OrderItem[];
  total_price: number;
  delivery_fee: number;
  final_total: number;
}

// Generate unique order number
function generateOrderNumber(): string {
  const date = new Date();
  const dateStr = date.toISOString().split("T")[0].replace(/-/g, "");
  const random = Math.random().toString(16).substring(2, 8).toUpperCase();
  return `ALM-${dateStr}-${random}`;
}

export async function POST(request: NextRequest) {
  try {
    console.log("📨 [ORDER API] Début de création de commande...");

    const body: CreateOrderRequest = await request.json();

    // Validation
    if (!body.customer_name || !body.customer_email || !body.customer_phone) {
      console.error("❌ [ORDER API] Missing required customer information");
      return NextResponse.json(
        { error: "Missing required customer information" },
        { status: 400 }
      );
    }

    if (!body.delivery_address || !body.delivery_city) {
      console.error("❌ [ORDER API] Missing delivery address");
      return NextResponse.json(
        { error: "Delivery address is required" },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      console.error("❌ [ORDER API] Order items validation failed");
      return NextResponse.json(
        { error: "Order must contain at least one item" },
        { status: 400 }
      );
    }

    const orderNumber = generateOrderNumber();
    console.log(`📌 [ORDER API] Order number generated: ${orderNumber}`);

    const totalAmount =
      typeof body.final_total !== "undefined"
        ? body.final_total
        : body.total_price;

    // Create order in database using transaction
    const result = await transaction(async (connection: PoolConnection) => {
      console.log(`💾 [ORDER API] Saving order ${orderNumber} to database...`);

      // Insert order
      const [orderResult] = await connection.execute(
        `INSERT INTO orders (
          order_number, 
          customer_name, 
          customer_email, 
          customer_phone, 
          delivery_address, 
          delivery_city, 
          delivery_date, 
          card_message, 
          message, 
          total_amount,
          total_price, 
          delivery_fee, 
          final_total, 
          status, 
          is_read,
          created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
        [
          orderNumber,
          body.customer_name,
          body.customer_email,
          body.customer_phone,
          body.delivery_address,
          body.delivery_city,
          body.delivery_date || null,
          body.card_message || null,
          body.message || null,
          totalAmount,
          body.total_price,
          body.delivery_fee,
          body.final_total,
          "pending",
          0,
        ]
      );

      const orderId = (orderResult as { insertId: number }).insertId;
      console.log(`✅ [ORDER API] Order created in DB (ID: ${orderId})`);

      // Insert order items
      for (const item of body.items) {
        await connection.execute(
          `INSERT INTO order_items (order_id, product_id, quantity, price, created_at)
           VALUES (?, ?, ?, ?, NOW())`,
          [orderId, item.product_id, item.quantity, item.price]
        );
      }
      console.log(`✅ [ORDER API] ${body.items.length} order items inserted`);

      // Update product stock
      for (const item of body.items) {
        await connection.execute(
          `UPDATE products SET stock = stock - ? WHERE id = ?`,
          [item.quantity, item.product_id]
        );
      }
      console.log(`✅ [ORDER API] Product stock updated`);

      return { orderId, orderNumber };
    });

    // Prepare email data
    const emailData = {
      orderNumber: result.orderNumber,
      customerName: body.customer_name,
      customerEmail: body.customer_email,
      customerPhone: body.customer_phone,
      deliveryAddress: body.delivery_address,
      deliveryCity: body.delivery_city,
      deliveryDate: body.delivery_date,
      cardMessage: body.card_message,
      message: body.message,
      items: body.items.map((item) => ({
        productName: item.product_name || `Product #${item.product_id}`,
        quantity: item.quantity,
        price: item.price,
      })),
      totalPrice: body.total_price,
      deliveryFee: body.delivery_fee,
      finalTotal: body.final_total,
    };

    // Send emails asynchronously (don't wait for them)
    console.log(`📧 [ORDER API] Sending confirmation emails for order ${orderNumber}...`);
    Promise.all([
      sendCustomerConfirmationEmail(emailData),
      sendAdminOrderNotification(emailData),
    ])
      .then((results) => {
        console.log("✅ [EMAIL] Email sending results:");
        console.log(`   ├─ Customer email: ${results[0] ? "✓ Sent" : "✗ Failed"}`);
        console.log(`   └─ Admin email: ${results[1] ? "✓ Sent" : "✗ Failed"}`);
      })
      .catch((error) => {
        console.error("❌ [EMAIL] Error during email sending:", error.message);
      });

    console.log(`✅ [ORDER API] Order ${orderNumber} created successfully!`);
    return NextResponse.json(
      {
        success: true,
        orderNumber: result.orderNumber,
        orderId: result.orderId,
        message: "Order created successfully. Confirmation emails have been sent.",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("❌ [ORDER API] Error creating order:");
    console.error("   Error:", error.message);
    console.error("   Stack:", error.stack);
    return NextResponse.json(
      {
        error: "Failed to create order",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
