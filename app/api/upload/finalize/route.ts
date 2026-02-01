import { NextResponse } from "next/server";
import { mkdir, copyFile, unlink, readdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";
import { getProductImageDir } from "@/lib/file-manager";

/**
 * Endpoint pour déplacer les images temporaires vers le dossier du produit
 * POST /api/upload/finalize
 * Body: { productId: number, tempImages: string[] }
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId, tempImages } = body;

    if (!productId || !tempImages || !Array.isArray(tempImages)) {
      return NextResponse.json(
        { error: "productId et tempImages requis" },
        { status: 400 }
      );
    }

    // Créer le dossier du produit
    const productDir = getProductImageDir(productId);
    if (!existsSync(productDir)) {
      await mkdir(productDir, { recursive: true });
    }

    const tempDir = join(process.cwd(), "public", "uploads", "temp");
    const finalizedImages: string[] = [];
    const errors: string[] = [];

    for (const tempUrl of tempImages) {
      try {
        // Extraire le filename de l'URL temp
        const match = tempUrl.match(/\/uploads\/temp\/(.+)$/);
        if (!match) {
          errors.push(`URL invalide: ${tempUrl}`);
          continue;
        }

        const filename = match[1];
        const tempFilePath = join(tempDir, filename);
        const finalFilePath = join(productDir, filename);

        // Copier le fichier du dossier temp vers le dossier du produit
        if (existsSync(tempFilePath)) {
          await copyFile(tempFilePath, finalFilePath);
          finalizedImages.push(`/uploads/products/${productId}/${filename}`);

          // Supprimer le fichier temporaire
          await unlink(tempFilePath);
        } else {
          errors.push(`Fichier temporaire introuvable: ${filename}`);
        }
      } catch (error) {
        console.error(`Erreur lors du finalization de l'image:`, error);
        errors.push(`Erreur lors du traitement: ${tempUrl}`);
      }
    }

    return NextResponse.json({
      success: true,
      finalizedImages,
      errors: errors.length > 0 ? errors : undefined,
      message: `${finalizedImages.length} image(s) finalisée(s)`,
    });
  } catch (error) {
    console.error("Finalize error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la finalisation" },
      { status: 500 }
    );
  }
}
