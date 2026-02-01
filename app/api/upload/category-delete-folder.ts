import { NextResponse } from "next/server";
import { join } from "path";
import { existsSync, rmSync } from "fs";

export async function POST(request: Request) {
  try {
    const { categoryId } = await request.json();
    if (!categoryId) {
      return NextResponse.json({ error: "Category ID requis" }, { status: 400 });
    }
    const folderPath = join(process.cwd(), "public", "uploads", `category_${categoryId}`);
    if (existsSync(folderPath)) {
      rmSync(folderPath, { recursive: true, force: true });
      return NextResponse.json({ success: true, message: "Dossier supprimé" });
    } else {
      return NextResponse.json({ error: "Dossier non trouvé" }, { status: 404 });
    }
  } catch (error) {
    console.error("Erreur suppression dossier:", error);
    return NextResponse.json({ error: "Erreur lors de la suppression du dossier" }, { status: 500 });
  }
}
