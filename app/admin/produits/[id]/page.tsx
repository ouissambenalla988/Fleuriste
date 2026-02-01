"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Trash2, Pencil } from "lucide-react";

interface Product {
  id: number;
  category_id: number | null;
  name: string;
  slug: string;
  description: string;
  price: number;
  old_price: number | null;
  image: string;
  stock: number;
  featured: boolean;
  active: boolean;
  images?: string[];
}

interface Category {
  id: number;
  name: string;
}

export default function ProductDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editData, setEditData] = useState<Omit<Product, "id"> | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/categories"),
        ]);

        const products = await productsRes.json();
        const cats = await categoriesRes.json();
        setCategories(cats);

        const foundProduct = products.find(
          (p: Product) => p.id === parseInt(productId)
        );

        if (foundProduct) {
          // Parse images if they're a JSON string
          if (typeof foundProduct.images === "string") {
            try {
              foundProduct.images = JSON.parse(foundProduct.images);
            } catch (e) {
              foundProduct.images = [];
            }
          }

          setProduct(foundProduct);
          setEditData(foundProduct);
          setSelectedImage(foundProduct.image || "");

          // Set category if exists
          if (foundProduct.category_id) {
            const foundCategory = cats.find(
              (c: Category) => c.id === foundProduct.category_id
            );
            setCategory(foundCategory || null);
          }
        }
      } catch (error) {
        console.error("Erreur lors du chargement du produit:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleEdit = () => {
    setEditData(product);
    setShowEditDialog(true);
  };

  const handleSaveEdit = async () => {
    if (!editData || !product) return;
    setSaving(true);

    try {
      const res = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: product.id,
          name: editData.name,
          slug: editData.slug,
          description: editData.description,
          price: editData.price,
          old_price: editData.old_price,
          stock: editData.stock,
          featured: editData.featured,
          active: editData.active,
          category_id: editData.category_id,
        }),
      });

      if (res.ok) {
        setShowEditDialog(false);
        setProduct(editData);
        alert("Produit modifié avec succès!");
      }
    } catch (error) {
      console.error("Erreur lors de la modification:", error);
      alert("Erreur lors de la modification du produit");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: parseInt(productId) }),
      });

      if (res.ok) {
        await fetch("/api/upload/delete-folder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: parseInt(productId) }),
        }).catch((error) => {
          console.error("Erreur suppression dossier:", error);
        });
        router.push("/admin/produits");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
    } finally {
      setDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="space-y-4">
        <Button
          variant="outline"
          onClick={() => router.push("/admin/produits")}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour
        </Button>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">Produit non trouvé</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const allImages = product.images && product.images.length > 0 
    ? product.images 
    : (product.image ? [product.image] : []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/admin/produits")}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour
        </Button>
        <div className="flex gap-2">
          <Button
            className="gap-2"
            onClick={handleEdit}
          >
            <Pencil className="h-4 w-4" />
            Modifier
          </Button>
          <Button
            variant="destructive"
            onClick={() => setShowDeleteDialog(true)}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Supprimer
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <Card>
        <CardHeader>
          <div className="space-y-2">
            <CardTitle className="text-2xl">{product.name}</CardTitle>
            <div className="flex gap-2">
              {product.active ? (
                <Badge>Actif</Badge>
              ) : (
                <Badge variant="secondary">Inactif</Badge>
              )}
              {product.featured && (
                <Badge variant="outline">En vedette</Badge>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Images Grid */}
      {allImages.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Galerie d'images ({allImages.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {allImages.map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg overflow-hidden border-2 border-muted bg-muted hover:border-primary transition-colors group cursor-pointer"
                >
                  <Image
                    src={image}
                    alt={`${product.name} - ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Product Details */}
      <Card>
        <CardHeader>
          <CardTitle>Informations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Prix</p>
              <p className="text-2xl font-bold">{product.price} DH</p>
            </div>
            {product.old_price && (
              <div>
                <p className="text-sm text-muted-foreground">Prix ancien</p>
                <p className="text-lg line-through text-muted-foreground">
                  {product.old_price} DH
                </p>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Stock</p>
              <p className="text-lg font-medium">{product.stock} unités</p>
            </div>
            {category && (
              <div>
                <p className="text-sm text-muted-foreground">Catégorie</p>
                <p className="text-lg font-medium">{category.name}</p>
              </div>
            )}
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Slug</p>
            <p className="font-mono text-sm text-muted-foreground">{product.slug}</p>
          </div>
        </CardContent>
      </Card>

      {/* Description */}
      {product.description && (
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-muted-foreground">
              {product.description}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer ce produit? Cette action ne
              peut pas être annulée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="rounded-lg bg-muted p-3">
            <p className="font-medium">{product.name}</p>
            <p className="text-sm text-muted-foreground">{product.price} DH</p>
          </div>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleting}
            className="bg-destructive hover:bg-destructive/90"
          >
            {deleting ? "Suppression..." : "Supprimer"}
          </AlertDialogAction>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modifier le produit</DialogTitle>
            <DialogDescription>
              Mettez à jour les informations du produit
            </DialogDescription>
          </DialogHeader>

          {editData && (
            <div className="space-y-4">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nom du produit *</Label>
                <Input
                  id="edit-name"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                  required
                />
              </div>

              {/* Slug */}
              <div className="space-y-2">
                <Label htmlFor="edit-slug">Slug</Label>
                <Input
                  id="edit-slug"
                  value={editData.slug}
                  onChange={(e) =>
                    setEditData({ ...editData, slug: e.target.value })
                  }
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="edit-category">Catégorie</Label>
                <Select
                  value={editData.category_id?.toString() || "none"}
                  onValueChange={(val) =>
                    setEditData({
                      ...editData,
                      category_id: val === "none" ? null : parseInt(val),
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Aucune</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Prices */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-price">Prix *</Label>
                  <Input
                    id="edit-price"
                    type="number"
                    value={editData.price}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-old-price">Prix ancien</Label>
                  <Input
                    id="edit-old-price"
                    type="number"
                    value={editData.old_price || ""}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        old_price: e.target.value
                          ? parseFloat(e.target.value)
                          : null,
                      })
                    }
                  />
                </div>
              </div>

              {/* Stock */}
              <div className="space-y-2">
                <Label htmlFor="edit-stock">Stock *</Label>
                <Input
                  id="edit-stock"
                  type="number"
                  value={editData.stock}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      stock: parseInt(e.target.value) || 0,
                    })
                  }
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({ ...editData, description: e.target.value })
                  }
                  rows={3}
                />
              </div>

              {/* Status */}
              <div className="flex gap-6">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={editData.featured}
                    onCheckedChange={(val) =>
                      setEditData({ ...editData, featured: val })
                    }
                  />
                  <Label>En vedette</Label>
                </div>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={editData.active}
                    onCheckedChange={(val) =>
                      setEditData({ ...editData, active: val })
                    }
                  />
                  <Label>Actif</Label>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowEditDialog(false)}
              disabled={saving}
            >
              Annuler
            </Button>
            <Button onClick={handleSaveEdit} disabled={saving}>
              {saving ? "Enregistrement..." : "Enregistrer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
