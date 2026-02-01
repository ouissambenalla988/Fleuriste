import { mkdir, unlink, readdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

/**
 * Utilitaire pour gérer les fichiers d'images des produits
 * Structure: /public/uploads/products/{productId}/
 */

export const UPLOADS_DIR = "public/uploads/products";

/**
 * Obtenir le chemin du dossier d'un produit
 */
export function getProductImageDir(productId: number): string {
  return join(process.cwd(), UPLOADS_DIR, productId.toString());
}

/**
 * Créer le dossier d'un produit s'il n'existe pas
 */
export async function ensureProductImageDir(productId: number): Promise<string> {
  const dir = getProductImageDir(productId);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  return dir;
}

/**
 * Obtenir l'URL publique d'une image
 */
export function getImageUrl(productId: number, filename: string): string {
  return `/uploads/products/${productId}/${filename}`;
}

/**
 * Parser le productId et filename depuis une URL
 */
export function parseImageUrl(imageUrl: string): { productId: number; filename: string } | null {
  const match = imageUrl.match(/\/uploads\/products\/(\d+)\/(.+)$/);
  if (!match) return null;
  return {
    productId: parseInt(match[1]),
    filename: match[2],
  };
}

/**
 * Sauvegarder une image pour un produit
 */
export async function saveProductImage(productId: number, buffer: Buffer, filename: string): Promise<string> {
  const { writeFile } = await import("fs/promises");
  const dir = await ensureProductImageDir(productId);
  const filepath = join(dir, filename);
  await writeFile(filepath, buffer);
  return getImageUrl(productId, filename);
}

/**
 * Supprimer une image d'un produit
 */
export async function deleteProductImage(productId: number, filename: string): Promise<boolean> {
  try {
    const filepath = join(getProductImageDir(productId), filename);
    if (existsSync(filepath)) {
      await unlink(filepath);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Erreur lors de la suppression de l'image:`, error);
    return false;
  }
}

/**
 * Supprimer toutes les images d'un produit et le dossier complet
 */
export async function deleteAllProductImages(productId: number): Promise<boolean> {
  try {
    const { rm } = await import("fs/promises");
    const dir = getProductImageDir(productId);
    
    if (!existsSync(dir)) {
      console.log(`⚠️ Dossier du produit ${productId} n'existe pas`);
      return true;
    }

    // Supprimer récursivement tout le dossier avec son contenu
    await rm(dir, { recursive: true, force: true });
    console.log(`✅ Dossier du produit ${productId} supprimé complètement`);
    return true;
  } catch (error) {
    console.error(`❌ Erreur lors de la suppression du dossier du produit ${productId}:`, error);
    return false;
  }
}

/**
 * Obtenir la liste des images d'un produit
 */
export async function getProductImages(productId: number): Promise<string[]> {
  try {
    const dir = getProductImageDir(productId);
    if (!existsSync(dir)) return [];

    const files = await readdir(dir);
    return files.map((filename) => getImageUrl(productId, filename));
  } catch (error) {
    console.error(`Erreur lors de la lecture des images du produit ${productId}:`, error);
    return [];
  }
}

/**
 * Mettre à jour les images d'un produit
 * - Supprimer les anciennes images qui ne sont pas dans la liste newImages
 * - Garder les images qui existent toujours
 * Évite la redondance en supprimant automatiquement les images obsolètes
 */
export async function updateProductImages(
  productId: number,
  newImages: string[]
): Promise<void> {
  try {
    const dir = getProductImageDir(productId);
    if (!existsSync(dir)) {
      console.log(`⚠️ Dossier du produit ${productId} n'existe pas encore`);
      return;
    }

    const currentFiles = await readdir(dir);
    
    // Créer un Set pour une recherche plus rapide
    const newImageSet = new Set(newImages);
    let deletedCount = 0;
    
    for (const file of currentFiles) {
      const imageUrl = getImageUrl(productId, file);
      // Si l'image n'est pas dans la liste des nouvelles images, la supprimer
      if (!newImageSet.has(imageUrl)) {
        const deleted = await deleteProductImage(productId, file);
        if (deleted) {
          deletedCount++;
          console.log(`🗑️ Image obsolète supprimée: ${imageUrl}`);
        }
      }
    }
    
    if (deletedCount > 0) {
      console.log(`✅ ${deletedCount} image(s) obsolète(s) supprimée(s) du produit ${productId}`);
    }
  } catch (error) {
    console.error(`❌ Erreur lors de la mise à jour des images du produit ${productId}:`, error);
    throw error;
  }
}

/**
 * Générer un nom de fichier unique
 */
export function generateImageFilename(originalFilename: string): string {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  const extension = originalFilename.split(".").pop()?.toLowerCase() || "jpg";
  return `${timestamp}-${randomStr}.${extension}`;
}

// ==================== CATEGORIES ====================

/**
 * Obtenir le chemin du dossier d'une catégorie
 */
export function getCategoryImageDir(categoryId: number): string {
  return join(process.cwd(), "public", "uploads", "categories", categoryId.toString());
}

/**
 * Créer le dossier d'une catégorie s'il n'existe pas
 */
export async function ensureCategoryImageDir(categoryId: number): Promise<string> {
  const dir = getCategoryImageDir(categoryId);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  return dir;
}

/**
 * Obtenir l'URL publique d'une image de catégorie
 */
export function getCategoryImageUrl(categoryId: number, filename: string): string {
  return `/uploads/categories/${categoryId}/${filename}`;
}

/**
 * Sauvegarder une image pour une catégorie
 */
export async function saveCategoryImage(categoryId: number, buffer: Buffer, filename: string): Promise<string> {
  const { writeFile } = await import("fs/promises");
  const dir = await ensureCategoryImageDir(categoryId);
  const filepath = join(dir, filename);
  await writeFile(filepath, buffer);
  return getCategoryImageUrl(categoryId, filename);
}

/**
 * Supprimer une image d'une catégorie
 */
export async function deleteCategoryImage(categoryId: number, filename: string): Promise<boolean> {
  try {
    const filepath = join(getCategoryImageDir(categoryId), filename);
    if (existsSync(filepath)) {
      await unlink(filepath);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`❌ Erreur lors de la suppression de l'image:`, error);
    return false;
  }
}

/**
 * Supprimer toutes les images d'une catégorie et le dossier complet
 */
export async function deleteAllCategoryImages(categoryId: number): Promise<boolean> {
  try {
    const { rm } = await import("fs/promises");
    const dir = getCategoryImageDir(categoryId);
    
    if (!existsSync(dir)) {
      console.log(`⚠️ Dossier de la catégorie ${categoryId} n'existe pas`);
      return true;
    }

    await rm(dir, { recursive: true, force: true });
    console.log(`✅ Dossier de la catégorie ${categoryId} supprimé complètement`);
    return true;
  } catch (error) {
    console.error(`❌ Erreur lors de la suppression du dossier de la catégorie ${categoryId}:`, error);
    return false;
  }
}

/**
 * Mettre à jour l'image d'une catégorie (supprimer l'ancienne si elle change)
 */
export async function updateCategoryImage(categoryId: number, newImageUrl: string | null, oldImageUrl: string | null): Promise<void> {
  try {
    if (oldImageUrl && oldImageUrl !== newImageUrl && oldImageUrl.includes(`/uploads/categories/${categoryId}/`)) {
      const filename = oldImageUrl.split("/").pop();
      if (filename) {
        await deleteCategoryImage(categoryId, filename);
        console.log(`🗑️ Ancienne image de catégorie supprimée: ${oldImageUrl}`);
      }
    }
  } catch (error) {
    console.error(`❌ Erreur lors de la mise à jour de l'image de la catégorie ${categoryId}:`, error);
  }
}

// ==================== SERVICES ====================

/**
 * Obtenir le chemin du dossier d'un service
 */
export function getServiceImageDir(serviceId: number): string {
  return join(process.cwd(), "public", "uploads", "services", serviceId.toString());
}

/**
 * Créer le dossier d'un service s'il n'existe pas
 */
export async function ensureServiceImageDir(serviceId: number): Promise<string> {
  const dir = getServiceImageDir(serviceId);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  return dir;
}

/**
 * Obtenir l'URL publique d'une image de service
 */
export function getServiceImageUrl(serviceId: number, filename: string): string {
  return `/uploads/services/${serviceId}/${filename}`;
}

/**
 * Sauvegarder une image pour un service
 */
export async function saveServiceImage(serviceId: number, buffer: Buffer, filename: string): Promise<string> {
  const { writeFile } = await import("fs/promises");
  const dir = await ensureServiceImageDir(serviceId);
  const filepath = join(dir, filename);
  await writeFile(filepath, buffer);
  return getServiceImageUrl(serviceId, filename);
}

/**
 * Supprimer une image d'un service
 */
export async function deleteServiceImage(serviceId: number, filename: string): Promise<boolean> {
  try {
    const filepath = join(getServiceImageDir(serviceId), filename);
    if (existsSync(filepath)) {
      await unlink(filepath);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`❌ Erreur lors de la suppression de l'image:`, error);
    return false;
  }
}

/**
 * Supprimer toutes les images d'un service et le dossier complet
 */
export async function deleteAllServiceImages(serviceId: number): Promise<boolean> {
  try {
    const { rm } = await import("fs/promises");
    const dir = getServiceImageDir(serviceId);
    
    if (!existsSync(dir)) {
      console.log(`⚠️ Dossier du service ${serviceId} n'existe pas`);
      return true;
    }

    await rm(dir, { recursive: true, force: true });
    console.log(`✅ Dossier du service ${serviceId} supprimé complètement`);
    return true;
  } catch (error) {
    console.error(`❌ Erreur lors de la suppression du dossier du service ${serviceId}:`, error);
    return false;
  }
}

/**
 * Mettre à jour l'image d'un service (supprimer l'ancienne si elle change)
 */
export async function updateServiceImage(serviceId: number, newImageUrl: string | null, oldImageUrl: string | null): Promise<void> {
  try {
    if (oldImageUrl && oldImageUrl !== newImageUrl && oldImageUrl.includes(`/uploads/services/${serviceId}/`)) {
      const filename = oldImageUrl.split("/").pop();
      if (filename) {
        await deleteServiceImage(serviceId, filename);
        console.log(`🗑️ Ancienne image de service supprimée: ${oldImageUrl}`);
      }
    }
  } catch (error) {
    console.error(`❌ Erreur lors de la mise à jour de l'image du service ${serviceId}:`, error);
  }
}
