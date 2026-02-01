"use client";

import React from "react"

import { useState } from "react";
import Image from "next/image";
import { useAdminStore } from "@/lib/admin-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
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
<<<<<<< HEAD
=======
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
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Wrench,
<<<<<<< HEAD
=======
  Upload,
  X,
>>>>>>> c418e50 (Site web Fleuriste)
} from "lucide-react";
import type { Service } from "@/lib/data";

const defaultService: Omit<Service, "id"> = {
  name: "",
  slug: "",
  description: "",
  image: "",
};

export default function ServicesPage() {
  const { services, addService, updateService, deleteService } = useAdminStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState(defaultService);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
<<<<<<< HEAD
=======
  const [uploadedImage, setUploadedImage] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [sortBy, setSortBy] = useState<"az" | "za" | "newest" | "oldest">("newest");
>>>>>>> c418e50 (Site web Fleuriste)

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

<<<<<<< HEAD
=======
  const sortedServices = [...filteredServices].sort((a, b) => {
    if (sortBy === "az") return a.name.localeCompare(b.name);
    if (sortBy === "za") return b.name.localeCompare(a.name);
    if (sortBy === "oldest") return a.id - b.id;
    return b.id - a.id;
  });

>>>>>>> c418e50 (Site web Fleuriste)
  const openDialog = (service?: Service) => {
    if (service) {
      setEditingService(service);
      setFormData({
        name: service.name,
        slug: service.slug,
        description: service.description,
        image: service.image,
      });
<<<<<<< HEAD
    } else {
      setEditingService(null);
      setFormData(defaultService);
=======
      setUploadedImage(service.image || "");
    } else {
      setEditingService(null);
      setFormData(defaultService);
      setUploadedImage("");
>>>>>>> c418e50 (Site web Fleuriste)
    }
    setIsDialogOpen(true);
  };

<<<<<<< HEAD
=======
  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("files", files[0]);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success && data.files && data.files.length > 0) {
        const imageUrl = data.files[0];
        setUploadedImage(imageUrl);
        setFormData({ ...formData, image: imageUrl });
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

>>>>>>> c418e50 (Site web Fleuriste)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      formData.slug ||
      formData.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

<<<<<<< HEAD
    if (editingService) {
      updateService(editingService.id, { ...formData, slug });
    } else {
      addService({ ...formData, slug });
=======
    const serviceData = {
      ...formData,
      slug,
      image: uploadedImage || formData.image,
    };

    if (editingService) {
      updateService(editingService.id, serviceData);
    } else {
      addService(serviceData);
>>>>>>> c418e50 (Site web Fleuriste)
    }
    setIsDialogOpen(false);
    setEditingService(null);
    setFormData(defaultService);
<<<<<<< HEAD
=======
    setUploadedImage("");
>>>>>>> c418e50 (Site web Fleuriste)
  };

  const handleDelete = (id: number) => {
    deleteService(id);
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Services
          </h1>
          <p className="text-muted-foreground">
            Gérez les services proposés par votre boutique
          </p>
        </div>
        <Button onClick={() => openDialog()} className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau Service
        </Button>
      </div>

<<<<<<< HEAD
      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher un service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
=======
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[{
          label: "Total",
          value: services.length,
        }, {
          label: "Résultats",
          value: filteredServices.length,
        }, {
          label: "Tri",
          value:
            sortBy === "az"
              ? "A→Z"
              : sortBy === "za"
              ? "Z→A"
              : sortBy === "oldest"
              ? "Anciennes"
              : "Récentes",
        }].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search + Sort */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher un service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as "az" | "za" | "newest" | "oldest")}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Trier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Plus récents</SelectItem>
                <SelectItem value="oldest">Plus anciens</SelectItem>
                <SelectItem value="az">A → Z</SelectItem>
                <SelectItem value="za">Z → A</SelectItem>
              </SelectContent>
            </Select>
>>>>>>> c418e50 (Site web Fleuriste)
          </div>
        </CardContent>
      </Card>

      {/* Services Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
<<<<<<< HEAD
                {filteredServices.length > 0 ? (
                  filteredServices.map((service) => (
=======
                {sortedServices.length > 0 ? (
                  sortedServices.map((service) => (
>>>>>>> c418e50 (Site web Fleuriste)
                    <TableRow key={service.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-muted">
                            {service.image ? (
                              <Image
                                src={service.image || "/placeholder.svg"}
                                alt={service.name}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center">
                                <Wrench className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <p className="font-medium">{service.name}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="max-w-md text-sm text-muted-foreground line-clamp-2">
                          {service.description}
                        </p>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openDialog(service)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteConfirm(service.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="py-12 text-center">
                      <Wrench className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-muted-foreground">
                        Aucun service trouvé
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Service Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
<<<<<<< HEAD
        <DialogContent>
=======
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
>>>>>>> c418e50 (Site web Fleuriste)
          <DialogHeader>
            <DialogTitle>
              {editingService ? "Modifier le service" : "Nouveau service"}
            </DialogTitle>
            <DialogDescription>
              {editingService
                ? "Modifiez les informations du service"
                : "Ajoutez un nouveau service à votre offre"}
            </DialogDescription>
          </DialogHeader>
<<<<<<< HEAD
          <form onSubmit={handleSubmit}>
=======
          <form onSubmit={handleSubmit} className="pr-1">
>>>>>>> c418e50 (Site web Fleuriste)
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom du service *</Label>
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
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
<<<<<<< HEAD
                <Label htmlFor="image">URL de l&apos;image</Label>
                <Input
                  id="image"
                  type="url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="https://..."
                />
=======
                <Label htmlFor="image">Image du service</Label>
                <div className="space-y-4">
                  {/* Zone d'upload */}
                  <div className="flex items-center justify-center w-full">
                    <label
                      htmlFor="file-upload-service"
                      className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-muted-foreground/25 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                          <span className="font-semibold">Cliquez pour uploader</span> ou glissez-déposez
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PNG, JPG, GIF
                        </p>
                      </div>
                      <input
                        id="file-upload-service"
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e.target.files)}
                        disabled={uploading}
                      />
                    </label>
                  </div>

                  {/* Prévisualisation de l'image */}
                  {uploadedImage && (
                    <div className="relative group aspect-video rounded-lg overflow-hidden border border-muted">
                      <Image
                        src={uploadedImage}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setUploadedImage("");
                          setFormData({ ...formData, image: "" });
                        }}
                        className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {uploading && (
                    <div className="text-center text-sm text-muted-foreground">
                      Upload en cours...
                    </div>
                  )}
                </div>
>>>>>>> c418e50 (Site web Fleuriste)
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
                {editingService ? "Enregistrer" : "Ajouter"}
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
              Êtes-vous sûr de vouloir supprimer ce service ? Cette action est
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
