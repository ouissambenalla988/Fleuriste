import { NextResponse } from "next/server";
import { 
  saveServiceImage, 
  ensureServiceImageDir, 
  generateImageFilename,
} from "@/lib/file-manager";

// POST upload d'image pour un service
export async function POST(
  request: Request, 
  { params }: { params: Promise<{ serviceId: string }> }
) {
  try {
    const { serviceId } = await params;
    
    if (!serviceId) {
      return NextResponse.json({ error: "Service ID requis" }, { status: 400 });
    }

    const id = parseInt(serviceId);
    
    if (isNaN(id) || id <= 0) {
      return NextResponse.json({ error: "Service ID invalide" }, { status: 400 });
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

    // Créer le dossier du service
    await ensureServiceImageDir(id);

    // Générer un nom de fichier unique
    const filename = generateImageFilename(file.name);

    // Convertir le fichier en buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sauvegarder l'image
    const imageUrl = await saveServiceImage(id, buffer, filename);
    console.log(`✅ Image de service uploadée: ${imageUrl}`);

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
