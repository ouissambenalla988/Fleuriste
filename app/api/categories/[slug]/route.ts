import { NextResponse } from "next/server";
import { queryOne, query } from "@/lib/db";
import type { DBCategory, DBProduct } from "@/lib/db";

// GET a category by slug with its products
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    const category = await queryOne<DBCategory>(
      "SELECT * FROM categories WHERE slug = ?",
      [slug]
    );

    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const products = await query<DBProduct[]>(
      "SELECT * FROM products WHERE category_id = ? AND active = 1 ORDER BY created_at DESC",
      [category.id]
    );

    return NextResponse.json({ category, products });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to fetch category" }, { status: 500 });
  }
}
