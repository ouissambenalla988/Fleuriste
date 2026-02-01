import { NextResponse } from "next/server";
import {
  saveProductImage,
  ensureProductImageDir,
  generateImageFilename,
  parseImageUrl,
  deleteProductImage,
} from "@/lib/file-manager";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];
    const productIdParam = formData.get("productId");

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "Aucun fichier fourni" },
        { status: 400 }
      );
    }

    // Vérifier si un productId est fourni
    if (!productIdParam) {
      return NextResponse.json(
        { error: "Product ID requis" },
        { status: 400 }
      );
    }

    const productId = parseInt(productIdParam as string);

    if (isNaN(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "Product ID invalide" },
        { status: 400 }
      );
    }

    // Créer le dossier du produit
    await ensureProductImageDir(productId);

    const uploadedFiles: string[] = [];
    const errors: string[] = [];

    for (const file of files) {
      try {
        // Vérifier le type de fichier
        if (!file.type.startsWith("image/")) {
          errors.push(`${file.name}: Type de fichier invalide`);
          continue;
        }

        // Vérifier la taille (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          errors.push(`${file.name}: Fichier trop volumineux (max 5MB)`);
          continue;
        }

        // Générer un nom de fichier unique
        const filename = generateImageFilename(file.name);

        // Convertir le fichier en buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Sauvegarder dans le dossier du produit
        const imageUrl = await saveProductImage(productId, buffer, filename);
        uploadedFiles.push(imageUrl);
        console.log(`✅ Image uploadée: ${imageUrl}`);
      } catch (fileError) {
        console.error(`❌ Erreur lors du traitement du fichier ${file.name}:`, fileError);
        errors.push(`${file.name}: Erreur lors de l'upload`);
      }
    }

    if (uploadedFiles.length === 0) {
      return NextResponse.json(
        { error: "Aucun fichier image valide", details: errors },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      files: uploadedFiles,
      errors: errors.length > 0 ? errors : undefined,
      message: `${uploadedFiles.length} fichier(s) uploadé(s) avec succès`,
    });
  } catch (error) {
    console.error("❌ Upload error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'upload" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const imageUrl = searchParams.get("url");

    if (!imageUrl) {
      return NextResponse.json(
        { error: "URL de l'image requise" },
        { status: 400 }
      );
    }

    const parsed = parseImageUrl(imageUrl);
    
    if (!parsed) {
      return NextResponse.json(
        { error: "URL d'image invalide" },
        { status: 400 }
      );
    }

    const deleted = await deleteProductImage(parsed.productId, parsed.filename);

    if (deleted) {
      console.log(`✅ Image supprimée: ${imageUrl}`);
      return NextResponse.json({ 
        success: true,
        message: "Image supprimée avec succès" 
      });
    } else {
      return NextResponse.json(
        { error: "Image non trouvée" },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error("❌ Delete error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression" },
      { status: 500 }
    );
  }
}
