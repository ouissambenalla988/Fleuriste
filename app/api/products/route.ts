import { NextResponse } from "next/server";
import { query, insert, execute, queryOne, type DBProduct } from "@/lib/db";
import { deleteAllProductImages, updateProductImages } from "@/lib/file-manager";

// GET all products with optional filtering
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("category");
    const featured = searchParams.get("featured");
    const active = searchParams.get("active");

    let sql = "SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE 1=1";
    const params: unknown[] = [];

    if (categoryId) {
      sql += " AND p.category_id = ?";
      params.push(categoryId);
    }

    if (featured === "true") {
      sql += " AND p.featured = 1";
    }

    if (active === "true") {
      sql += " AND p.active = 1";
    }

    sql += " ORDER BY p.created_at DESC";

    const products = await query<DBProduct[]>(sql, params);
    
    if (!products || !Array.isArray(products)) {
      console.warn("⚠️ API returned non-array products:", products);
      return NextResponse.json([], 200);
    }

    console.log(`✅ API returning ${products.length} products with filters - featured: ${featured}, active: ${active}`);
    return NextResponse.json(products);
  } catch (error) {
    console.error("❌ Database error in products API:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

// POST create a new product
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { category_id, name, slug, description, price, old_price, image, images, stock, featured, active } = body;

    const id = await insert(
      `INSERT INTO products (category_id, name, slug, description, price, old_price, image, images, stock, featured, active) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        category_id || null,
        name,
        slug,
        description || null,
        price,
        old_price || null,
        image || null,
        images || null,
        stock || 0,
        featured ? 1 : 0,
        active ? 1 : 0
      ]
    );

    return NextResponse.json({ id, message: "Product created successfully" }, { status: 201 });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

// PUT update a product
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, category_id, name, slug, description, price, old_price, image, images, stock, featured, active } = body;

    // Récupérer l'ancien produit pour comparer les images
    const oldProduct = await queryOne<DBProduct>(
      "SELECT image, images FROM products WHERE id = ?",
      [id]
    );

    // Mettre à jour la base de données
    await execute(
      `UPDATE products SET 
        category_id = ?, name = ?, slug = ?, description = ?, price = ?, 
        old_price = ?, image = ?, images = ?, stock = ?, featured = ?, active = ?, updated_at = NOW() 
       WHERE id = ?`,
      [
        category_id || null,
        name,
        slug,
        description || null,
        price,
        old_price || null,
        image || null,
        images || null,
        stock || 0,
        featured ? 1 : 0,
        active ? 1 : 0,
        id
      ]
    );

    // Gérer les images - supprimer celles qui ne sont plus utilisées
    if (oldProduct) {
      const newImageUrls: string[] = [];
      
      // Ajouter l'image principale si elle existe
      if (image) {
        newImageUrls.push(image);
      }
      
      // Ajouter les images multiples si elles existent
      if (images) {
        try {
          const parsedImages = typeof images === 'string' ? JSON.parse(images) : images;
          if (Array.isArray(parsedImages)) {
            newImageUrls.push(...parsedImages);
          }
        } catch (e) {
          console.error("Erreur lors du parsing des images:", e);
        }
      }
      
      // Mettre à jour les images (supprimer les obsolètes)
      await updateProductImages(id, newImageUrls);
    }

    return NextResponse.json({ message: "Product updated successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

// DELETE a product
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Product ID required" }, { status: 400 });
    }

    const productId = parseInt(id);

    // Supprimer les images du produit
    await deleteAllProductImages(productId);

    // Supprimer le produit de la base de données
    await execute("DELETE FROM products WHERE id = ?", [productId]);

    return NextResponse.json({ message: "Product and images deleted successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
