import { NextResponse } from "next/server";
import { 
  saveProductImage, 
  ensureProductImageDir, 
  generateImageFilename,
  getProductImages 
} from "@/lib/file-manager";

// GET récupérer toutes les images d'un produit
export async function GET(
  request: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params;
    const id = parseInt(productId);

    if (isNaN(id) || id <= 0) {
      return NextResponse.json(
        { error: "Product ID invalide" },
        { status: 400 }
      );
    }

    const images = await getProductImages(id);

    return NextResponse.json({
      productId: id,
      images,
      count: images.length,
    });
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des images:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des images" },
      { status: 500 }
    );
  }
}

// POST upload d'images pour un produit spécifique
export async function POST(
  request: Request, 
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params;
    
    if (!productId) {
      return NextResponse.json({ error: "Product ID requis" }, { status: 400 });
    }

    const id = parseInt(productId);
    
    if (isNaN(id) || id <= 0) {
      return NextResponse.json({ error: "Product ID invalide" }, { status: 400 });
    }

    const formData = await request.formData();
    
    // Accepter 'files' (array) et 'file' (single) pour compatibilité
    let files = formData.getAll("files") as File[];
    if (!files || files.length === 0) {
      const singleFile = formData.get("file");
      if (singleFile && singleFile instanceof File) {
        files = [singleFile];
      }
    }

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "Aucun fichier fourni" },
        { status: 400 }
      );
    }

    // Créer le dossier du produit
    await ensureProductImageDir(id);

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

        // Sauvegarder l'image
        const imageUrl = await saveProductImage(id, buffer, filename);
        uploadedFiles.push(imageUrl);
        console.log(`✅ Image uploadée: ${imageUrl}`);
      } catch (fileError) {
        console.error(`❌ Erreur fichier ${file.name}:`, fileError);
        errors.push(`${file.name}: Erreur lors de l'upload`);
      }
    }

    if (uploadedFiles.length === 0) {
      return NextResponse.json(
        { error: "Aucun fichier image valide", details: errors },
        { status: 400 }
      );
    }

    // Pour compatibilité, retourner 'url' si un seul fichier
    if (uploadedFiles.length === 1) {
      return NextResponse.json({
        success: true,
        url: uploadedFiles[0],
        files: uploadedFiles,
        errors: errors.length > 0 ? errors : undefined,
        message: "Image uploadée avec succès",
      });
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
