import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import type { DBOrder, DBOrderItem } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderNumber = searchParams.get("orderNumber");
    const email = searchParams.get("email");

    if (!orderNumber || !email) {
      return NextResponse.json(
        { error: "Order number and email are required" },
        { status: 400 }
      );
    }

    // Fetch order
    const orders = await query<DBOrder[]>(
      "SELECT * FROM orders WHERE order_number = ? AND customer_email = ?",
      [orderNumber, email]
    );

    if (orders.length === 0) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    const order = orders[0];

    // Fetch order items
    const items = await query<DBOrderItem[]>(
      "SELECT * FROM order_items WHERE order_id = ?",
      [order.id]
    );

    return NextResponse.json({
      order,
      items,
    });
  } catch (error) {
    console.error("❌ Error fetching order:", error);
    return NextResponse.json(
      { error: "Failed to fetch order" },
      { status: 500 }
    );
  }
}
