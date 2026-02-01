import { NextResponse } from "next/server";
import { query, insert, execute, transaction, type DBOrder, type DBOrderItem } from "@/lib/db";
import type { PoolConnection } from "mysql2/promise";

// Generate unique order number
function generateOrderNumber(): string {
  const date = new Date();
  const dateStr = date.toISOString().split("T")[0].replace(/-/g, "");
  const random = Math.random().toString(16).substring(2, 8).toUpperCase();
  return `ALM-${dateStr}-${random}`;
}

// GET all orders
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    let sql = "SELECT * FROM orders WHERE 1=1";
    const params: unknown[] = [];

    if (status) {
      sql += " AND status = ?";
      params.push(status);
    }

    sql += " ORDER BY created_at DESC";

    const orders = await query<DBOrder[]>(sql, params);

    // Get order items for each order
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await query<DBOrderItem[]>(
          "SELECT * FROM order_items WHERE order_id = ?",
          [order.id]
        );
        return {
          ...order,
          total_amount:
            order.total_amount ??
            order.final_total ??
            order.total_price ??
            0,
          items,
        };
      })
    );

    return NextResponse.json(ordersWithItems);
  } catch (error) {
    console.error("Database error:", error);
    // Return mock data if database is not available
    const { orders } = await import("@/lib/data");
    return NextResponse.json(orders);
  }
}

// POST create a new order
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer_name,
      customer_email,
      customer_phone,
      delivery_address,
      delivery_city,
      delivery_date,
      delivery_time,
      message,
      card_message,
      total_amount,
      items,
    } = body;

    const orderNumber = generateOrderNumber();

    const orderId = await transaction(async (connection: PoolConnection) => {
      // Insert order
      const [orderResult] = await connection.execute(
        `INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, 
         delivery_address, delivery_city, delivery_date, delivery_time, message, card_message, total_amount, status, is_read) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0)`,
        [
          orderNumber,
          customer_name,
          customer_email,
          customer_phone,
          delivery_address,
          delivery_city,
          delivery_date || null,
          delivery_time || null,
          message || null,
          card_message || null,
          total_amount,
        ]
      );

      const newOrderId = (orderResult as { insertId: number }).insertId;

      // Insert order items
      for (const item of items) {
        await connection.execute(
          `INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES (?, ?, ?, ?, ?)`,
          [newOrderId, item.product_id || null, item.product_name, item.quantity, item.price]
        );
      }

      return newOrderId;
    });

    return NextResponse.json(
      { id: orderId, order_number: orderNumber, message: "Order created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}

// PUT update order status
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status, is_read } = body;

    if (!id) {
      return NextResponse.json({ error: "Order ID required" }, { status: 400 });
    }

    const fields: string[] = [];
    const params: unknown[] = [];

    if (status) {
      fields.push("status = ?");
      params.push(status);
    }

    if (typeof is_read !== "undefined") {
      fields.push("is_read = ?");
      params.push(is_read ? 1 : 0);
    }

    if (fields.length === 0) {
      return NextResponse.json(
        { error: "No fields to update" },
        { status: 400 }
      );
    }

    fields.push("updated_at = NOW()");
    params.push(id);

    await execute(
      `UPDATE orders SET ${fields.join(", ")} WHERE id = ?`,
      params
    );

    return NextResponse.json({ message: "Order updated successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}

// DELETE an order
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Order ID required" }, { status: 400 });
    }

    await transaction(async (connection: PoolConnection) => {
      await connection.execute("DELETE FROM order_items WHERE order_id = ?", [id]);
      await connection.execute("DELETE FROM orders WHERE id = ?", [id]);
    });

    return NextResponse.json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to delete order" }, { status: 500 });
  }
}
