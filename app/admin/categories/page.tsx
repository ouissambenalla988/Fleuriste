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
import {
  Card,
  CardContent,
<<<<<<< HEAD
=======
  CardHeader,
  CardTitle,
  CardDescription,
>>>>>>> c418e50 (Site web Fleuriste)
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
<<<<<<< HEAD
} from "@/components/ui/dialog";
import {
=======
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
>>>>>>> c418e50 (Site web Fleuriste)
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
  FolderTree,
<<<<<<< HEAD
} from "lucide-react";
import type { Category } from "@/lib/data";
=======
  Upload,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Types
interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent_id?: number | null;
  active?: boolean;
}
>>>>>>> c418e50 (Site web Fleuriste)

const defaultCategory: Omit<Category, "id"> = {
  name: "",
  slug: "",
  description: "",
  image: "",
<<<<<<< HEAD
  icon: "fa-seedling",
};

export default function CategoriesPage() {
  const { categories, products, addCategory, updateCategory, deleteCategory } =
    useAdminStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState(defaultCategory);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getProductCount = (categoryId: number) =>
    products.filter((p) => p.category_id === categoryId).length;

  const openDialog = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        slug: category.slug,
        description: category.description || "",
        image: category.image || "",
        icon: category.icon,
      });
    } else {
      setEditingCategory(null);
      setFormData(defaultCategory);
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      formData.slug ||
      formData.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

    if (editingCategory) {
      updateCategory(editingCategory.id, { ...formData, slug });
    } else {
      addCategory({ ...formData, slug });
    }
    setIsDialogOpen(false);
    setEditingCategory(null);
    setFormData(defaultCategory);
  };

  const handleDelete = (id: number) => {
    deleteCategory(id);
    setDeleteConfirm(null);
=======
  parent_id: null,
  active: true,
};

const fetchCategories = async (): Promise<Category[]> => {
  const res = await fetch("/api/categories");
  if (!res.ok) throw new Error("Erreur lors du chargement des catégories");
  return res.json();
};

export default function AdminCategoriesPage() {
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<Omit<Category, "id">>(defaultCategory);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const [sortBy, setSortBy] = useState<"az" | "za" | "newest" | "oldest">("newest");

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (e) {
      toast({ 
        title: "Erreur", 
        description: "Impossible de charger les catégories", 
        variant: "destructive" 
      });
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Upload image to /api/upload/[categoryId] (per-category folder)
  const uploadCategoryImage = async (categoryId: number, file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    
    const uploadRes = await fetch(`/api/upload/category_${categoryId}`, {
      method: "POST",
      body: formData,
    });
    
    if (!uploadRes.ok) throw new Error("Erreur upload image");
    const data = await uploadRes.json();
    return data.url || data.files?.[0] || "";
  };

  // Handle image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      setImagePreview("");
    }
  };

  // Add or edit category
  const handleAddOrEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      let categoryId = editCategory?.id;
      let imageUrl = formData.image || "";
      
      // Generate slug from name
      const slug = formData.slug || 
        formData.name
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");

      // Create new category
      if (!editCategory) {
        const res = await fetch("/api/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            ...formData, 
            slug,
            image: "" 
          }),
        });
        
        if (!res.ok) throw new Error("Erreur lors de la création de la catégorie");
        
        const newCat = await res.json();
        categoryId = newCat.id || newCat.insertId;
      }

      // Upload image if selected
      if (imageFile && categoryId) {
        imageUrl = await uploadCategoryImage(categoryId, imageFile);
      }

      // Update category with image url and other data
      const res2 = await fetch("/api/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: categoryId,
          name: formData.name,
          slug,
          description: formData.description,
          image: imageUrl || formData.image,
          parent_id: formData.parent_id,
          active: formData.active,
        }),
      });
      
      if (!res2.ok) throw new Error("Erreur lors de l'enregistrement");

      setOpen(false);
      resetForm();
      loadCategories();
      
      toast({ 
        title: "Succès", 
        description: editCategory ? "Catégorie modifiée" : "Catégorie ajoutée" 
      });
    } catch (e: any) {
      toast({ 
        title: "Erreur", 
        description: e.message || "Une erreur est survenue", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  // Delete category and its image folder
  const handleDelete = async (id: number) => {
    setLoading(true);
    try {
      // Delete category from DB
      const res = await fetch("/api/categories", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      
      if (!res.ok) throw new Error("Erreur lors de la suppression");

      // Delete image folder
      await fetch("/api/upload/category-delete-folder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryId: id }),
      }).catch(err => console.error("Erreur suppression dossier:", err));

      setDeleteConfirm(null);
      loadCategories();
      
      toast({ 
        title: "Succès", 
        description: "Catégorie supprimée" 
      });
    } catch (e: any) {
      toast({ 
        title: "Erreur", 
        description: e.message || "Une erreur est survenue", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditCategory(null);
    setFormData(defaultCategory);
    setImageFile(null);
    setImagePreview("");
  };

  const openEditDialog = (category: Category) => {
    setEditCategory(category);
    setFormData({
      name: category.name || "",
      slug: category.slug || "",
      description: category.description || "",
      image: category.image || "",
      parent_id: category.parent_id || null,
      active: category.active !== undefined ? category.active : true,
    });
    setImagePreview(category.image || "");
    setImageFile(null);
    setOpen(true);
  };

  const filteredCategories = categories.filter((category) => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (category.description || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && category.active) ||
      (filterStatus === "inactive" && !category.active);

    return matchesSearch && matchesStatus;
  });

  const sortedCategories = [...filteredCategories].sort((a, b) => {
    if (sortBy === "az") return a.name.localeCompare(b.name);
    if (sortBy === "za") return b.name.localeCompare(a.name);
    if (sortBy === "oldest") return a.id - b.id;
    return b.id - a.id;
  });

  const getParentCategory = (parentId: number | null) => {
    if (!parentId) return null;
    return categories.find(c => c.id === parentId);
>>>>>>> c418e50 (Site web Fleuriste)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Catégories
          </h1>
          <p className="text-muted-foreground">
<<<<<<< HEAD
            Organisez vos produits par catégories
          </p>
        </div>
        <Button onClick={() => openDialog()} className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvelle Catégorie
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher une catégorie..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Categories Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Produits</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCategories.length > 0 ? (
                  filteredCategories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-muted">
                            {category.image ? (
                              <Image
                                src={category.image || "/placeholder.svg"}
                                alt={category.name}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center">
                                <FolderTree className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{category.name}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1">
                              {category.description}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="rounded bg-muted px-2 py-1 text-sm">
                          {category.slug}
                        </code>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {getProductCount(category.id)} produits
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openDialog(category)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteConfirm(category.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="py-12 text-center">
                      <FolderTree className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-muted-foreground">
                        Aucune catégorie trouvée
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Category Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? "Modifier la catégorie" : "Nouvelle catégorie"}
            </DialogTitle>
            <DialogDescription>
              {editingCategory
                ? "Modifiez les informations de la catégorie"
                : "Créez une nouvelle catégorie pour vos produits"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
=======
            Gérez vos catégories de produits
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="gap-2">
              <Plus className="h-4 w-4" />
              Nouvelle Catégorie
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editCategory ? "Modifier la catégorie" : "Nouvelle catégorie"}
              </DialogTitle>
              <DialogDescription>
                {editCategory 
                  ? "Modifiez les informations de la catégorie" 
                  : "Ajoutez une nouvelle catégorie à votre catalogue"}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleAddOrEdit} className="space-y-4 pr-1">
>>>>>>> c418e50 (Site web Fleuriste)
              <div className="space-y-2">
                <Label htmlFor="name">Nom de la catégorie *</Label>
                <Input
                  id="name"
<<<<<<< HEAD
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
=======
                  placeholder="Ex: Bouquets de roses"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  disabled={loading}
>>>>>>> c418e50 (Site web Fleuriste)
                />
              </div>

              <div className="space-y-2">
<<<<<<< HEAD
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
=======
                <Label htmlFor="slug">Slug (URL)</Label>
                <Input
                  id="slug"
                  placeholder="Ex: bouquets-roses"
                  value={formData.slug}
                  onChange={(e) => setFormData({...formData, slug: e.target.value})}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground">
                  Laissé vide pour générer automatiquement à partir du nom
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Description de la catégorie..."
                  value={formData.description || ""}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  disabled={loading}
>>>>>>> c418e50 (Site web Fleuriste)
                />
              </div>

              <div className="space-y-2">
<<<<<<< HEAD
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
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                className="bg-transparent"
              >
                Annuler
              </Button>
              <Button type="submit">
                {editingCategory ? "Enregistrer" : "Ajouter"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
=======
                <Label htmlFor="parent">Catégorie parente</Label>
                <select
                  id="parent"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.parent_id || ""}
                  onChange={(e) => setFormData({
                    ...formData, 
                    parent_id: e.target.value ? Number(e.target.value) : null
                  })}
                  disabled={loading}
                >
                  <option value="">Aucune (catégorie principale)</option>
                  {categories
                    .filter(cat => !editCategory || cat.id !== editCategory.id)
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))
                  }
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Image de la catégorie</Label>
                <div className="space-y-4">
                  {/* Image preview */}
                  {(imagePreview || formData.image) && (
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden border">
                      <Image
                        src={imagePreview || formData.image || "/placeholder.svg"}
                        alt="Preview"
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview("");
                          setImageFile(null);
                          setFormData({...formData, image: ""});
                        }}
                        className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                  
                  {/* File input */}
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={loading}
                  />
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, GIF (taille recommandée: 400x400px)
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Statut de la catégorie</Label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      id="active-yes"
                      name="status"
                      value="active"
                      checked={formData.active === true}
                      onChange={() => setFormData({...formData, active: true})}
                      className="h-4 w-4"
                      disabled={loading}
                    />
                    <Label htmlFor="active-yes" className="cursor-pointer font-normal">
                      Active
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      id="active-no"
                      name="status"
                      value="inactive"
                      checked={formData.active === false}
                      onChange={() => setFormData({...formData, active: false})}
                      className="h-4 w-4"
                      disabled={loading}
                    />
                    <Label htmlFor="active-no" className="cursor-pointer font-normal">
                      Inactive
                    </Label>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                >
                  Annuler
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                      Enregistrement...
                    </>
                  ) : (
                    editCategory ? "Enregistrer" : "Ajouter"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[{
          label: "Total",
          value: categories.length,
        }, {
          label: "Actives",
          value: categories.filter((c) => c.active).length,
        }, {
          label: "Inactives",
          value: categories.filter((c) => !c.active).length,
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
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher une catégorie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as "all" | "active" | "inactive")}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="active">Actives</SelectItem>
                <SelectItem value="inactive">Inactives</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as "az" | "za" | "newest" | "oldest")}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Trier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Plus récentes</SelectItem>
                <SelectItem value="oldest">Plus anciennes</SelectItem>
                <SelectItem value="az">A → Z</SelectItem>
                <SelectItem value="za">Z → A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedCategories.map((category) => (
          <Card key={category.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                  <CardDescription className="text-sm mt-1">
                    {category.description || "Aucune description"}
                  </CardDescription>
                </div>
                <Badge variant={category.active ? "default" : "outline"}>
                  {category.active ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              {category.image ? (
                <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              ) : (
                <div className="h-48 w-full mb-4 rounded-lg bg-muted flex items-center justify-center">
                  <ImageIcon className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Slug:</span>
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {category.slug}
                  </code>
                </div>
                
                {category.parent_id && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Parente:</span>
                    <span>
                      {getParentCategory(category.parent_id)?.name || "Inconnue"}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => openEditDialog(category)}
                >
                  <Pencil className="h-3 w-3 mr-1" />
                  Modifier
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="flex-1"
                  onClick={() => setDeleteConfirm(category.id)}
                >
                  <Trash2 className="h-3 w-3 mr-1" />
                  Supprimer
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredCategories.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <FolderTree className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-muted-foreground mb-2">
              {categories.length === 0 
                ? "Aucune catégorie trouvée" 
                : "Aucune catégorie ne correspond à votre recherche"}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {categories.length === 0 
                ? "Commencez par créer votre première catégorie" 
                : "Essayez avec d'autres termes de recherche"}
            </p>
            {categories.length === 0 && (
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Créer une catégorie
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
>>>>>>> c418e50 (Site web Fleuriste)
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
<<<<<<< HEAD
              Êtes-vous sûr de vouloir supprimer cette catégorie ? Les produits
              associés ne seront pas supprimés mais perdront leur catégorie.
=======
              Êtes-vous sûr de vouloir supprimer cette catégorie ? 
              {deleteConfirm && categories.find(c => c.id === deleteConfirm)?.parent_id && (
                <span className="block mt-1 text-destructive">
                  ⚠️ Attention: Cette catégorie a des sous-catégories qui seront également supprimées.
                </span>
              )}
>>>>>>> c418e50 (Site web Fleuriste)
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
<<<<<<< HEAD
              className="bg-transparent"
=======
              disabled={loading}
>>>>>>> c418e50 (Site web Fleuriste)
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
<<<<<<< HEAD
            >
              Supprimer
=======
              disabled={loading}
            >
              {loading ? "Suppression..." : "Supprimer"}
>>>>>>> c418e50 (Site web Fleuriste)
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> c418e50 (Site web Fleuriste)
