import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactMessage = await request.json();

    // Validation
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, subject, message)" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Insert into contact_messages table
    const result = await query(
      `INSERT INTO contact_messages (
        name, 
        email, 
        phone, 
        subject, 
        message, 
        created_at
      ) VALUES (?, ?, ?, ?, ?, NOW())`,
      [body.name, body.email, body.phone || null, body.subject, body.message]
    );

    const messageId = (result as any).insertId;

    return NextResponse.json(
      {
        success: true,
        messageId,
        message: "Message received successfully. We will contact you soon.",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("❌ Error saving contact message:", error);
    return NextResponse.json(
      {
        error: "Failed to save your message",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
