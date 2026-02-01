"use client";

import React from "react"
<<<<<<< HEAD

import { useState } from "react";
import Image from "next/image";
import { useAdminStore } from "@/lib/admin-store";
=======
import { useState, useEffect } from "react";
import Image from "next/image";
>>>>>>> c418e50 (Site web Fleuriste)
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
<<<<<<< HEAD
=======
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
>>>>>>> c418e50 (Site web Fleuriste)
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  X,
<<<<<<< HEAD
} from "lucide-react";
import type { Product } from "@/lib/data";
=======
  Upload,
  Loader2,
  Eye,
} from "lucide-react";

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
>>>>>>> c418e50 (Site web Fleuriste)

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

<<<<<<< HEAD
export default function ProductsPage() {
  const { products, categories, addProduct, updateProduct, deleteProduct } =
    useAdminStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState(defaultProduct);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === "all" ||
      product.category_id === Number.parseInt(filterCategory);
    return matchesSearch && matchesCategory;
  });

  const openDialog = (product?: Product) => {
=======
export default function ProductsAdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "az" | "za" | "priceAsc" | "priceDesc">("newest");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Omit<Product, "id">>(defaultProduct);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  // Charger les produits et catégories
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
              category_id: product.category_id
                ? Number(product.category_id)
                : null,
              name: product.name?.toString() || "Sans nom",
              slug: product.slug?.toString() || "",
              description: product.description?.toString() || "",
              price: Number(product.price) || 0,
              old_price:
                product.old_price !== undefined && product.old_price !== null
                  ? Number(product.old_price)
                  : null,
              image: product.image?.toString() || "",
              stock: Number(product.stock) || 0,
              featured: Boolean(product.featured),
              active:
                product.active !== undefined ? Boolean(product.active) : true,
              images: product.images
                ? Array.isArray(product.images)
                  ? product.images
                  : JSON.parse(product.images || "[]")
                : [],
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
        console.error("Erreur lors du chargement:", error);
        setProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [refreshKey]);

  // Upload des images
  const uploadProductImages = async (
    files: File[],
    productId: number
  ): Promise<string[]> => {
    if (files.length === 0) return [];

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });
    formData.append("productId", productId.toString());

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Erreur upload");
      }

      const data = await res.json();
      return data.files || [];
    } catch (error) {
      console.error("Erreur upload:", error);
      throw error;
    }
  };

  // Ajouter un produit
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      const slug =
        formData.slug ||
        (formData.name || "")
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");

      // 1. Créer le produit sans images d'abord
      const productRes = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          slug,
          image: "",
          images: null,
        }),
      });

      if (!productRes.ok) {
        throw new Error("Erreur création produit");
      }

      const newProduct = await productRes.json();
      const productId = newProduct.id;

      // 2. Uploader les images si présentes
      let imagePaths: string[] = [];
      if (uploadedImages.length > 0) {
        const imageFiles = uploadedImages
          .filter((img) => !img.startsWith("/uploads"))
          .map((img) => img); // Les fichiers blob ont déjà été traités

        // Récupérer les vrais fichiers
        const fileInputs = document.querySelectorAll(
          'input[type="file"]'
        ) as NodeListOf<HTMLInputElement>;
        const files = fileInputs[0]?.files
          ? Array.from(fileInputs[0].files)
          : [];

        if (files.length > 0) {
          imagePaths = await uploadProductImages(files, productId);
        }
      }

      // 3. Mettre à jour le produit avec les images
      if (imagePaths.length > 0) {
        await fetch("/api/products", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: productId,
            image: imagePaths[0],
            images: JSON.stringify(imagePaths),
          }),
        });
      }

      setRefreshKey((prev) => prev + 1);
      setIsDialogOpen(false);
      setFormData(defaultProduct);
      setUploadedImages([]);
      alert("Produit créé avec succès!");
    } catch (error) {
      console.error("Erreur:", error);
      alert(
        "Erreur lors de la création du produit: " +
          (error instanceof Error ? error.message : "Erreur inconnue")
      );
    } finally {
      setUploading(false);
    }
  };

  // Modifier un produit
  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    setUploading(true);

    try {
      const slug =
        formData.slug ||
        (formData.name || "")
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");

      let imagePaths = uploadedImages.filter(
        (img) => img.startsWith("/uploads") || img.startsWith("/")
      );

      // Uploader les nouvelles images si présentes
      const fileInputs = document.querySelectorAll(
        'input[type="file"]'
      ) as NodeListOf<HTMLInputElement>;
      const files = fileInputs[0]?.files
        ? Array.from(fileInputs[0].files)
        : [];

      if (files.length > 0) {
        const newImages = await uploadProductImages(
          files,
          editingProduct.id
        );
        imagePaths = [...newImages, ...imagePaths];
      }

      // Mettre à jour le produit
      await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingProduct.id,
          ...formData,
          slug,
          image: imagePaths[0] || "",
          images: imagePaths.length > 0 ? JSON.stringify(imagePaths) : null,
        }),
      });

      setRefreshKey((prev) => prev + 1);
      setIsDialogOpen(false);
      setFormData(defaultProduct);
      setUploadedImages([]);
      setEditingProduct(null);
      alert("Produit mis à jour avec succès!");
    } catch (error) {
      console.error("Erreur:", error);
      alert(
        "Erreur lors de la mise à jour: " +
          (error instanceof Error ? error.message : "Erreur inconnue")
      );
    } finally {
      setUploading(false);
    }
  };

  // Supprimer un produit
  const handleDeleteProduct = async (id: number) => {
    try {
      await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
      });

      setRefreshKey((prev) => prev + 1);
      setDeleteConfirm(null);
      alert("Produit supprimé avec succès!");
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors de la suppression");
    }
  };

  // Ouvrir le dialog pour ajouter/modifier
  const handleOpenDialog = (product?: Product) => {
>>>>>>> c418e50 (Site web Fleuriste)
    if (product) {
      setEditingProduct(product);
      setFormData({
        category_id: product.category_id,
        name: product.name,
        slug: product.slug,
<<<<<<< HEAD
        description: product.description || "",
        price: product.price,
        old_price: product.old_price,
        image: product.image || "",
=======
        description: product.description,
        price: product.price,
        old_price: product.old_price,
        image: product.image,
>>>>>>> c418e50 (Site web Fleuriste)
        stock: product.stock,
        featured: product.featured,
        active: product.active,
      });
<<<<<<< HEAD
    } else {
      setEditingProduct(null);
      setFormData(defaultProduct);
=======
      setUploadedImages(product.images || (product.image ? [product.image] : []));
    } else {
      setEditingProduct(null);
      setFormData(defaultProduct);
      setUploadedImages([]);
>>>>>>> c418e50 (Site web Fleuriste)
    }
    setIsDialogOpen(true);
  };

<<<<<<< HEAD
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      formData.slug ||
      formData.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

    if (editingProduct) {
      updateProduct(editingProduct.id, { ...formData, slug });
    } else {
      addProduct({ ...formData, slug });
    }
    setIsDialogOpen(false);
    setEditingProduct(null);
    setFormData(defaultProduct);
  };

  const handleDelete = (id: number) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };

  const getCategoryName = (categoryId: number | null) => {
    if (!categoryId) return "Non catégorisé";
    return categories.find((c) => c.id === categoryId)?.name || "Inconnu";
  };
=======
  // Ajouter une image
  const handleAddImages = (files: FileList) => {
    const newFiles = Array.from(files);
    newFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImages((prev) => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  // Supprimer une image
  const handleRemoveImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      filterCategory === "all" ||
      product.category_id?.toString() === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "az") return a.name.localeCompare(b.name);
    if (sortBy === "za") return b.name.localeCompare(a.name);
    if (sortBy === "oldest") return a.id - b.id;
    if (sortBy === "priceAsc") return a.price - b.price;
    if (sortBy === "priceDesc") return b.price - a.price;
    return b.id - a.id;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
>>>>>>> c418e50 (Site web Fleuriste)

  return (
    <div className="space-y-6">
      {/* Header */}
<<<<<<< HEAD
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
=======
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Produits</h1>
          <p className="text-muted-foreground">
            Gérez vos produits et leurs images
          </p>
        </div>
        <Button onClick={() => handleOpenDialog()} className="gap-2">
          <Plus className="h-4 w-4" />
          Ajouter un Produit
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[{
          label: "Total",
          value: products.length,
        }, {
          label: "Actifs",
          value: products.filter((p) => p.active).length,
        }, {
          label: "En vedette",
          value: products.filter((p) => p.featured).length,
        }, {
          label: "Résultats",
          value: filteredProducts.length,
        }].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as "newest" | "oldest" | "az" | "za" | "priceAsc" | "priceDesc")}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <SelectValue placeholder="Trier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Plus récents</SelectItem>
                <SelectItem value="oldest">Plus anciens</SelectItem>
                <SelectItem value="az">A → Z</SelectItem>
                <SelectItem value="za">Z → A</SelectItem>
                <SelectItem value="priceAsc">Prix croissant</SelectItem>
                <SelectItem value="priceDesc">Prix décroissant</SelectItem>
              </SelectContent>
            </Select>
          </div>
>>>>>>> c418e50 (Site web Fleuriste)
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
<<<<<<< HEAD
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
                                alt={product.name}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center">
                                <Package className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{product.name}</p>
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
                          <p className="font-medium">{product.price.toFixed(2)} DH</p>
                          {product.old_price && (
                            <p className="text-xs text-muted-foreground line-through">
                              {product.old_price.toFixed(2)} DH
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
=======
        <CardContent className="pt-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-8">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucun produit trouvé</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Nom</TableHead>
                    <TableHead>Catégorie</TableHead>
                    <TableHead>Prix</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedProducts.map((product) => {
                    const displayImage = product.image || (product.images && product.images.length > 0 ? product.images[0] : null);
                    return (
                    <TableRow key={product.id}>
                      <TableCell>
                        {displayImage && (
                          <div className="relative h-10 w-10 overflow-hidden rounded">
                            <Image
                              src={displayImage}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>
                        {categories.find((c) => c.id === product.category_id)
                          ?.name || "-"}
                      </TableCell>
                      <TableCell>{product.price} DH</TableCell>
                      <TableCell>{product.stock}</TableCell>
                      <TableCell>
                        <Badge
                          variant={product.active ? "default" : "secondary"}
>>>>>>> c418e50 (Site web Fleuriste)
                        >
                          {product.active ? "Actif" : "Inactif"}
                        </Badge>
                      </TableCell>
<<<<<<< HEAD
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
                        Aucun produit trouvé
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
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Catégorie</Label>
                  <Select
                    value={formData.category_id?.toString() || ""}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        category_id: value ? Number.parseInt(value) : null,
                      })
                    }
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
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="price">Prix (DH) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        price: Number.parseFloat(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="old_price">Ancien prix (DH)</Label>
                  <Input
                    id="old_price"
                    type="number"
                    step="0.01"
                    value={formData.old_price || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        old_price: e.target.value
                          ? Number.parseFloat(e.target.value)
                          : null,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock">Stock *</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stock: Number.parseInt(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">URL de l&apos;image</Label>
                <Input
                  id="image"
                  type="url"
                  value={formData.image || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    id="active"
                    checked={formData.active}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, active: checked })
                    }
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
                  />
                  <Label htmlFor="featured">Produit vedette</Label>
                </div>
              </div>
            </div>
=======
                      <TableCell className="space-x-1">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  window.location.href = `/admin/produits/${product.id}`;
                                }}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Voir détails</TooltipContent>
                          </Tooltip>

                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleOpenDialog(product)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Modifier</TooltipContent>
                          </Tooltip>

                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setDeleteConfirm(product.id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Supprimer</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  )})}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Modifier le Produit" : "Ajouter un Produit"}
            </DialogTitle>
            <DialogDescription>
              Remplissez les informations du produit
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={
              editingProduct ? handleUpdateProduct : handleAddProduct
            }
            className="space-y-6 pr-1"
          >
            {/* Images Section */}
            <div className="space-y-3">
              <Label>Images du Produit</Label>
              <div className="grid grid-cols-4 gap-2">
                {uploadedImages.map((image, index) => (
                  <div
                    key={index}
                    className="relative group aspect-square rounded-lg overflow-hidden bg-muted"
                  >
                    {image.startsWith("data:") || image.startsWith("blob:") ? (
                      <img src={image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <Image
                        src={image}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    >
                      <X className="h-4 w-4 text-white" />
                    </button>
                  </div>
                ))}
                <label className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/50 flex items-center justify-center cursor-pointer hover:border-muted-foreground transition-colors">
                  <div className="text-center">
                    <Upload className="h-6 w-6 mx-auto mb-1 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Ajouter</span>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) =>
                      e.target.files && handleAddImages(e.target.files)
                    }
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-sm text-muted-foreground">
                Déposez les images ici ou cliquez pour sélectionner
              </p>
            </div>

            {/* Basic Info */}
            <div className="space-y-3">
              <Label htmlFor="name">Nom du Produit *</Label>
              <Input
                id="name"
                placeholder="Ex: Roses Rouges Premium"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  placeholder="roses-rouges-premium"
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, slug: e.target.value }))
                  }
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="category">Catégorie</Label>
                <Select
                  value={formData.category_id?.toString() || ""}
                  onValueChange={(val) =>
                    setFormData((prev) => ({
                      ...prev,
                      category_id: val ? parseInt(val) : null,
                    }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Pricing */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <Label htmlFor="price">Prix (DH) *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      price: parseFloat(e.target.value) || 0,
                    }))
                  }
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="old_price">Ancien Prix (DH)</Label>
                <Input
                  id="old_price"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.old_price || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      old_price: e.target.value
                        ? parseFloat(e.target.value)
                        : null,
                    }))
                  }
                />
              </div>
            </div>

            {/* Stock */}
            <div className="space-y-3">
              <Label htmlFor="stock">Stock *</Label>
              <Input
                id="stock"
                type="number"
                placeholder="0"
                value={formData.stock}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    stock: parseInt(e.target.value) || 0,
                  }))
                }
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-3">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Description du produit..."
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                rows={4}
              />
            </div>

            {/* Status */}
            <div className="flex gap-6">
              <div className="flex items-center gap-3">
                <Switch
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(val) =>
                    setFormData((prev) => ({ ...prev, featured: val }))
                  }
                />
                <Label htmlFor="featured" className="cursor-pointer">
                  Produit en vedette
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="active"
                  checked={formData.active}
                  onCheckedChange={(val) =>
                    setFormData((prev) => ({ ...prev, active: val }))
                  }
                />
                <Label htmlFor="active" className="cursor-pointer">
                  Actif
                </Label>
              </div>
            </div>

>>>>>>> c418e50 (Site web Fleuriste)
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
<<<<<<< HEAD
                className="bg-transparent"
              >
                Annuler
              </Button>
              <Button type="submit">
                {editingProduct ? "Enregistrer" : "Ajouter"}
=======
              >
                Annuler
              </Button>
              <Button type="submit" disabled={uploading}>
                {uploading && (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                )}
                {editingProduct ? "Mettre à jour" : "Ajouter"}
>>>>>>> c418e50 (Site web Fleuriste)
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
<<<<<<< HEAD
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
=======
      {deleteConfirm !== null && (
        <Dialog open={deleteConfirm !== null} onOpenChange={() => setDeleteConfirm(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirmer la suppression</DialogTitle>
            </DialogHeader>
            <p className="text-muted-foreground">
              Êtes-vous sûr de vouloir supprimer ce produit et toutes ses
              images? Cette action ne peut pas être annulée.
            </p>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDeleteConfirm(null)}
              >
                Annuler
              </Button>
              <Button
                variant="destructive"
                onClick={() => handleDeleteProduct(deleteConfirm)}
              >
                Supprimer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
>>>>>>> c418e50 (Site web Fleuriste)
    </div>
  );
}
