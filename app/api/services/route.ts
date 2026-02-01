import { NextResponse } from "next/server";
import { query, insert, execute, queryOne, type DBService } from "@/lib/db";
import { deleteAllServiceImages, updateServiceImage } from "@/lib/file-manager";

// GET all services
export async function GET() {
  try {
    const services = await query<DBService[]>(
      "SELECT * FROM services ORDER BY name ASC"
    );
    console.log(`✅ API returning ${services?.length || 0} services`);
    return NextResponse.json(services || []);
  } catch (error) {
    console.error("❌ Database error in services API:", error);
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}

// POST create a new service
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, slug, description, image } = body;

    const id = await insert(
      `INSERT INTO services (name, slug, description, image) VALUES (?, ?, ?, ?)`,
      [name, slug, description || null, image || null]
    );

    return NextResponse.json({ id, message: "Service created successfully" }, { status: 201 });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}

// PUT update a service
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, slug, description, image } = body;

    // Récupérer l'ancien service pour comparer les images
    const oldService = await queryOne<DBService>(
      "SELECT image FROM services WHERE id = ?",
      [id]
    );

    await execute(
      `UPDATE services SET name = ?, slug = ?, description = ?, image = ?, updated_at = NOW() WHERE id = ?`,
      [name, slug, description || null, image || null, id]
    );

    // Supprimer l'ancienne image si elle a changé
    if (oldService) {
      await updateServiceImage(id, image, oldService.image);
    }

    return NextResponse.json({ message: "Service updated successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
  }
}

// DELETE a service
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Service ID required" }, { status: 400 });
    }

    const serviceId = parseInt(id);

    // Supprimer toutes les images du service
    await deleteAllServiceImages(serviceId);

    // Supprimer le service de la base de données
    await execute("DELETE FROM services WHERE id = ?", [serviceId]);

    return NextResponse.json({ message: "Service and images deleted successfully" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}
