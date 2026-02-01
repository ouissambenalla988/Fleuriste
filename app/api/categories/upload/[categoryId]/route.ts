import { NextResponse } from "next/server";
import { 
  saveCategoryImage, 
  ensureCategoryImageDir, 
  generateImageFilename,
} from "@/lib/file-manager";

// POST upload d'image pour une catégorie
export async function POST(
  request: Request, 
  { params }: { params: Promise<{ categoryId: string }> }
) {
  try {
    const { categoryId } = await params;
    
    if (!categoryId) {
      return NextResponse.json({ error: "Category ID requis" }, { status: 400 });
    }

    const id = parseInt(categoryId);
    
    if (isNaN(id) || id <= 0) {
      return NextResponse.json({ error: "Category ID invalide" }, { status: 400 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "Aucun fichier fourni" },
        { status: 400 }
      );
    }

    // Vérifier le type de fichier
    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Type de fichier invalide" },
        { status: 400 }
      );
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Fichier trop volumineux (max 5MB)" },
        { status: 400 }
      );
    }

    // Créer le dossier de la catégorie
    await ensureCategoryImageDir(id);

    // Générer un nom de fichier unique
    const filename = generateImageFilename(file.name);

    // Convertir le fichier en buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sauvegarder l'image
    const imageUrl = await saveCategoryImage(id, buffer, filename);
    console.log(`✅ Image de catégorie uploadée: ${imageUrl}`);

    return NextResponse.json({
      success: true,
      url: imageUrl,
      message: "Image uploadée avec succès",
    });
  } catch (error) {
    console.error("❌ Upload error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'upload" },
      { status: 500 }
    );
  }
}
