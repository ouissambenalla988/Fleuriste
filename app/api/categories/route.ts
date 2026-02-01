import { NextResponse } from "next/server";
import { query, insert, execute, queryOne, type DBCategory } from "@/lib/db";
import { deleteAllCategoryImages, updateCategoryImage } from "@/lib/file-manager";

// GET all categories
export async function GET() {
  try {
    const categories = await query<DBCategory[]>(
      "SELECT * FROM categories ORDER BY name ASC"
    );
    console.log(`✅ API returning ${categories?.length || 0} categories`);
    return NextResponse.json(categories || []);
  } catch (error) {
    console.error("❌ Database error in categories API:", error);
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}

// POST create a new category
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, slug, description, image, icon } = body;

    const id = await insert(
      `INSERT INTO categories (name, slug, description, image, icon) VALUES (?, ?, ?, ?, ?)`,
      [name, slug, description || null, image || null, icon || "fa-seedling"]
    );

    return NextResponse.json({ id, message: "Category created successfully" }, { status: 201 });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}

// PUT update a category
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, slug, description, image, icon } = body;

    // Récupérer l'ancienne catégorie pour comparer les images
    const oldCategory = await queryOne<DBCategory>(
      "SELECT image FROM categories WHERE id = ?",
      [id]
    );

    await execute(
      `UPDATE categories SET name = ?, slug = ?, description = ?, image = ?, icon = ?, updated_at = NOW() WHERE id = ?`,
      [name, slug, description || null, image || null, icon || "fa-seedling", id]
    );

    // Supprimer l'ancienne image si elle a changé
    if (oldCategory) {
      await updateCategoryImage(id, image, oldCategory.image);
    }

    return NextResponse.json({ message: "Category updated successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
  }
}

// DELETE a category
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Category ID required" }, { status: 400 });
    }

    const categoryId = parseInt(id);

    // Supprimer toutes les images de la catégorie
    await deleteAllCategoryImages(categoryId);

    // Supprimer la catégorie de la base de données
    await execute("DELETE FROM categories WHERE id = ?", [categoryId]);

    return NextResponse.json({ message: "Category and images deleted successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
