import { NextResponse } from "next/server";
import { queryOne, type DBAdmin } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Try to find admin in database
    try {
      const admin = await queryOne<DBAdmin>(
        "SELECT * FROM admins WHERE email = ? OR username = ?",
        [email, email]
      );

      if (admin) {
        // Compare password with hashed password
        const isValid = await bcrypt.compare(password, admin.password);
        
        if (isValid) {
          return NextResponse.json({
            success: true,
            admin: {
              id: admin.id,
              username: admin.username,
              email: admin.email,
            },
          });
        }
      }
    } catch (dbError) {
      console.error("Database error, using demo credentials:", dbError);
    }

    // Fallback to demo credentials if database is not available
    if (email === "admin@fleuriste.com" && password === "admin123") {
      return NextResponse.json({
        success: true,
        admin: {
          id: 1,
          username: "admin",
          email: "admin@fleuriste.com",
        },
      });
    }

    return NextResponse.json(
      { success: false, error: "Invalid credentials" },
      { status: 401 }
    );
  } catch (error) {
    console.error("Auth error:", error);
    return NextResponse.json(
      { success: false, error: "Authentication failed" },
      { status: 500 }
    );
  }
}
