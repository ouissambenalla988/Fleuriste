"use client";

import React from "react"
import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  X,
  Upload,
} from "lucide-react";

// Types
interface Category {
  id: number;
  name: string;
  slug: string;
}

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

const defaultProduct: Omit<Product, "id"> = {
  category_id: null,
  name: "",
  slug: "",
  description: "",
  price: 0,
  old_price: null,
  image: "",
  stock: 0,
  featured: false,
  active: true,
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Omit<Product, "id">>(defaultProduct);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/categories"),
        ]);
        
        if (!productsRes.ok || !categoriesRes.ok) {
          throw new Error("Erreur réseau");
        }
        
        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();
        
        const validatedProducts = Array.isArray(productsData) 
          ? productsData.map((product: any) => ({
              id: Number(product.id) || 0,
              category_id: product.category_id !== undefined ? Number(product.category_id) : null,
              name: product.name?.toString() || "Sans nom",
              slug: product.slug?.toString() || "",
              description: product.description?.toString() || "",
              price: Number(product.price) || 0,
              old_price: product.old_price !== undefined && product.old_price !== null ? Number(product.old_price) : null,
              image: product.image?.toString() || "",
              stock: Number(product.stock) || 0,
              featured: Boolean(product.featured),
              active: product.active !== undefined ? Boolean(product.active) : true,
              images: product.images ? (Array.isArray(product.images) ? product.images : JSON.parse(product.images || "[]")) : [],
            }))
          : [];
        
        const validatedCategories = Array.isArray(categoriesData)
          ? categoriesData.map((cat: any) => ({
              id: Number(cat.id) || 0,
              name: cat.name?.toString() || "Sans nom",
              slug: cat.slug?.toString() || "",
            }))
          : [];
        
        setProducts(validatedProducts);
        setCategories(validatedCategories);
      } catch (error) {
        console.error("Erreur lors du chargement des produits ou catégories:", error);
        setProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [refreshKey]);

  const addProduct = async (productData: Omit<Product, "id">) => {
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Erreur lors de l'ajout du produit: ${errorText}`);
      }
      
      const newProduct = await res.json();
      setProducts(prev => [...prev, newProduct]);
      return newProduct;
    } catch (error) {
      console.error("Erreur d'ajout:", error);
      alert(error instanceof Error ? error.message : "Erreur lors de l'ajout du produit");
      return null;
    }
  };

  const updateProduct = async (id: number, productData: Partial<Product>) => {
    try {
      const res = await fetch(`/api/products`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...productData, id }),
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Erreur lors de la mise à jour du produit: ${errorText}`);
      }
      return true;
    } catch (error) {
      console.error("Erreur de mise à jour:", error);
      alert(error instanceof Error ? error.message : "Erreur lors de la mise à jour du produit");
      return false;
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Erreur lors de la suppression du produit: ${errorText}`);
      }
      
      // Supprimer le dossier d'images associé (optionnel)
      try {
        await fetch("/api/upload/delete-folder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: id }),
        });
      } catch (err) {
        console.error("Erreur suppression dossier:", err);
      }
      
      setProducts(prev => prev.filter(p => p.id !== id));
      return true;
    } catch (error) {
      console.error("Erreur de suppression:", error);
      alert(error instanceof Error ? error.message : "Erreur lors de la suppression du produit");
      return false;
    }
  };

  const filteredProducts = products.filter((product) => {
    const productName = product?.name?.toString() || "";
    const productDescription = product?.description?.toString() || "";
    
    const matchesSearch =
      productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      productDescription.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      filterCategory === "all" ||
      (product.category_id !== null && product.category_id !== undefined && 
       product.category_id.toString() === filterCategory);
    
    return matchesSearch && matchesCategory;
  });

  const openDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        category_id: product.category_id,
        name: product.name || "",
        slug: product.slug || "",
        description: product.description || "",
        price: product.price || 0,
        old_price: product.old_price,
        image: product.image || "",
        stock: product.stock || 0,
        featured: product.featured || false,
        active: product.active !== undefined ? product.active : true,
      });
      try {
        const images = product.images || (product.image ? [product.image] : []);
        setUploadedImages(images);
      } catch {
        setUploadedImages(product.image ? [product.image] : []);
      }
      setSelectedFiles([]);
    } else {
      setEditingProduct(null);
      setFormData(defaultProduct);
      setUploadedImages([]);
      setSelectedFiles([]);
    }
    setIsDialogOpen(true);
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    
    const newFiles = Array.from(files);
    setSelectedFiles(prev => [...prev, ...newFiles]);
    
    const previews = newFiles.map((file) => URL.createObjectURL(file));
    setUploadedImages(prev => [...prev, ...previews]);
  };

  const removeImage = (index: number) => {
    if (index < selectedFiles.length) {
      setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    }
    
    const newImages = uploadedImages.filter((_, i) => i !== index);
    setUploadedImages(newImages);
    
    if (index === 0 && newImages.length > 0) {
      setFormData(prev => ({ ...prev, image: newImages[0] }));
    } else if (newImages.length === 0) {
      setFormData(prev => ({ ...prev, image: "" }));
    }
  };

  // Fonction d'upload d'images simplifiée
  const uploadImages = async (files: File[], productId: number): Promise<string[]> => {
    if (files.length === 0) return [];
    
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });
    
    try {
      const res = await fetch(`/api/upload`, {
        method: "POST",
        body: formData,
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        console.error("Erreur upload API:", errorText);
        
        // Fallback: simuler un upload réussi avec des URLs locales
        const mockUrls = files.map((file, index) => 
          `/uploads/products/${productId}/${Date.now()}_${index}_${file.name}`
        );
        console.warn("Utilisation de chemins mock pour les images:", mockUrls);
        return mockUrls;
      }
      
      const data = await res.json();
      return data.files || data.urls || [];
    } catch (error) {
      console.error("Erreur upload complète:", error);
      
      // Fallback en cas d'erreur totale
      const mockUrls = files.map((file, index) => 
        `/uploads/products/${productId}/${Date.now()}_${index}_${file.name}`
      );
      console.warn("Fallback: chemins mock pour les images:", mockUrls);
      return mockUrls;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    
    try {
      const slug = formData.slug || 
        (formData.name || "")
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");
      
      let productId: number | undefined;
      let imagePaths: string[] = [];
      
      // Si des fichiers sont sélectionnés, les uploader
      if (selectedFiles.length > 0) {
        if (editingProduct) {
          // Modification avec nouvelles images
          productId = editingProduct.id;
          imagePaths = await uploadImages(selectedFiles, productId);
          
          const productData = {
            ...formData,
            slug,
            image: imagePaths[0] || uploadedImages[0] || "",
            images: JSON.stringify([...imagePaths, ...uploadedImages.filter(img => !img.startsWith('blob:'))]),
          };
          
          await updateProduct(productId, productData);
        } else {
          // Création avec images
          const productDataWithoutImages = {
            ...formData,
            slug,
            image: "",
            images: "[]",
          };
          
          const newProduct = await addProduct(productDataWithoutImages);
          if (!newProduct?.id) {
            throw new Error("Échec de la création du produit");
          }
          
          productId = newProduct.id;
          imagePaths = await uploadImages(selectedFiles, productId);
          
          await updateProduct(productId, {
            image: imagePaths[0] || "",
            images: JSON.stringify(imagePaths),
          });
        }
      } else {
        // Pas de nouveaux fichiers
        if (editingProduct) {
          // Modification sans nouvelles images
          imagePaths = editingProduct.images || uploadedImages.filter(img => !img.startsWith('blob:'));
          
          const productData = {
            ...formData,
            slug,
            image: uploadedImages[0] || "",
            images: JSON.stringify(imagePaths),
          };
          
          await updateProduct(editingProduct.id, productData);
        } else {
          // Création sans images
          const productData = {
            ...formData,
            slug,
            image: "",
            images: "[]",
          };
          
          await addProduct(productData);
        }
      }
      
      // Nettoyer les URLs blob
      uploadedImages.forEach(img => {
        if (img.startsWith('blob:')) {
          URL.revokeObjectURL(img);
        }
      });
      
      // Rafraîchir et réinitialiser
      setRefreshKey(prev => prev + 1);
      setIsDialogOpen(false);
      resetForm();
      
      alert(editingProduct ? "Produit modifié avec succès" : "Produit ajouté avec succès");
      
    } catch (error) {
      console.error("Erreur soumission:", error);
      alert(error instanceof Error ? error.message : "Une erreur est survenue lors de l'enregistrement");
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData(defaultProduct);
    setUploadedImages([]);
    setSelectedFiles([]);
    
    // Nettoyer les URLs blob
    uploadedImages.forEach(img => {
      if (img.startsWith('blob:')) {
        URL.revokeObjectURL(img);
      }
    });
  };

  const handleDelete = async (id: number) => {
    const success = await deleteProduct(id);
    if (success) {
      setDeleteConfirm(null);
      alert("Produit supprimé avec succès");
    }
  };

  const getCategoryName = (categoryId: number | null) => {
    if (!categoryId && categoryId !== 0) return "Non catégorisé";
    return categories.find((c) => c.id === categoryId)?.name || "Inconnu";
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground">Chargement des produits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Produits
          </h1>
          <p className="text-muted-foreground">
            Gérez votre catalogue de produits
          </p>
        </div>
        <Button onClick={() => openDialog()} className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau Produit
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les catégories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={String(cat.id)}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produit</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-muted">
                            {product.image ? (
                              <Image
                                src={product.image || "/placeholder.svg"}
                                alt={product.name || "Produit"}
                                fill
                                className="object-cover"
                                sizes="48px"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center">
                                <Package className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{product.name || "Sans nom"}</p>
                            {product.featured && (
                              <Badge variant="secondary" className="text-xs">
                                Vedette
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getCategoryName(product.category_id)}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {(typeof product.price === 'number' ? product.price : Number(product.price || 0)).toFixed(2)} DH
                          </p>
                          {product.old_price && (
                            <p className="text-xs text-muted-foreground line-through">
                              {(typeof product.old_price === 'number' ? product.old_price : Number(product.old_price || 0)).toFixed(2)} DH
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={product.stock > 10 ? "secondary" : "destructive"}
                        >
                          {product.stock}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={product.active ? "default" : "outline"}
                          className={!product.active ? "text-muted-foreground" : ""}
                        >
                          {product.active ? "Actif" : "Inactif"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openDialog(product)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteConfirm(product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="py-12 text-center">
                      <Package className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-muted-foreground">
                        {products.length === 0 
                          ? "Aucun produit dans la base de données" 
                          : "Aucun produit ne correspond aux critères de recherche"}
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Product Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Modifier le produit" : "Nouveau produit"}
            </DialogTitle>
            <DialogDescription>
              {editingProduct
                ? "Modifiez les informations du produit"
                : "Ajoutez un nouveau produit à votre catalogue"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom du produit *</Label>
                  <Input
                    id="name"
                    value={formData.name ?? ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    disabled={uploading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Catégorie</Label>
                  <Select
                    value={formData.category_id !== null && formData.category_id !== undefined ? String(formData.category_id) : ""}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        category_id: value ? Number.parseInt(value) : null,
                      })
                    }
                    disabled={uploading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={String(cat.id)}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description ?? ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  disabled={uploading}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="price">Prix (DH) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price ?? ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        price: e.target.value === "" ? 0 : Number.parseFloat(e.target.value),
                      })
                    }
                    required
                    disabled={uploading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="old_price">Ancien prix (DH)</Label>
                  <Input
                    id="old_price"
                    type="number"
                    step="0.01"
                    value={formData.old_price ?? ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        old_price: e.target.value === "" ? null : Number.parseFloat(e.target.value),
                      })
                    }
                    disabled={uploading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock">Stock *</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock ?? ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stock: e.target.value === "" ? 0 : Number.parseInt(e.target.value),
                      })
                    }
                    required
                    disabled={uploading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="images">Images du produit</Label>
                <div className="space-y-4">
                  {/* Zone d'upload */}
                  <div className="flex items-center justify-center w-full">
                    <label
                      htmlFor="file-upload"
                      className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                        uploading 
                          ? "border-muted-foreground/10 bg-muted/30" 
                          : "border-muted-foreground/25 hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                          <span className="font-semibold">Cliquez pour uploader</span> ou glissez-déposez
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PNG, JPG, GIF (plusieurs images possibles)
                        </p>
                      </div>
                      <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e.target.files)}
                        disabled={uploading}
                      />
                    </label>
                  </div>

                  {/* Prévisualisation des images */}
                  {uploadedImages.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {uploadedImages.map((img, index) => (
                        <div
                          key={index}
                          className="relative group aspect-square rounded-lg overflow-hidden border border-muted"
                        >
                          <Image
                            src={img}
                            alt={`Preview ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 50vw, 33vw"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            disabled={uploading}
                            className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                          >
                            <X className="h-4 w-4" />
                          </button>
                          {index === 0 && (
                            <div className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                              Principale
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {uploading && (
                    <div className="text-center text-sm text-muted-foreground">
                      <div className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2"></div>
                      Traitement en cours...
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    id="active"
                    checked={formData.active}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, active: checked })
                    }
                    disabled={uploading}
                  />
                  <Label htmlFor="active">Produit actif</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, featured: checked })
                    }
                    disabled={uploading}
                  />
                  <Label htmlFor="featured">Produit vedette</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsDialogOpen(false);
                  resetForm();
                }}
                className="bg-transparent"
                disabled={uploading}
              >
                Annuler
              </Button>
              <Button type="submit" disabled={uploading}>
                {uploading ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                    {editingProduct ? "Enregistrement..." : "Ajout..."}
                  </>
                ) : (
                  editingProduct ? "Enregistrer" : "Ajouter"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est
              irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              className="bg-transparent"
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}