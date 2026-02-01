"use client";

<<<<<<< HEAD
import { useState, useMemo } from "react";
import { ProductCard } from "@/components/client/product-card";
import { products, categories } from "@/lib/data";
=======
import { useState, useMemo, useEffect } from "react";
import { ProductCard } from "@/components/client/product-card";
>>>>>>> c418e50 (Site web Fleuriste)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, X } from "lucide-react";
<<<<<<< HEAD
=======
import type { Product } from "@/lib/data";
import type { Category } from "@/lib/data";
>>>>>>> c418e50 (Site web Fleuriste)

export default function BoutiquePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [showFilters, setShowFilters] = useState(false);
<<<<<<< HEAD
=======
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch("/api/products?active=true"),
          fetch("/api/categories"),
        ]);
        
        if (!productsRes.ok) {
          console.error("❌ Products fetch failed:", productsRes.status);
          throw new Error(`Failed to fetch products: ${productsRes.status}`);
        }
        if (!categoriesRes.ok) {
          console.error("❌ Categories fetch failed:", categoriesRes.status);
          throw new Error(`Failed to fetch categories: ${categoriesRes.status}`);
        }
        
        let productsData = await productsRes.json();
        let categoriesData = await categoriesRes.json();
        
        console.log("✅ Raw products data:", productsData);
        console.log("✅ Raw categories data:", categoriesData);
        
        // Ensure arrays
        if (!Array.isArray(productsData)) {
          productsData = productsData ? [productsData] : [];
        }
        if (!Array.isArray(categoriesData)) {
          categoriesData = categoriesData ? [categoriesData] : [];
        }
        
        // Convertir les données de la base de données au format attendu
        const formattedProducts: Product[] = productsData.map((p: any) => ({
          ...p,
          price: Number(p.price) || 0,
          old_price: p.old_price ? Number(p.old_price) : null,
          stock: Number(p.stock) || 0,
          featured: p.featured === 1 || p.featured === true,
          active: p.active === 1 || p.active === true,
        }));
        
        console.log("✅ Formatted products:", formattedProducts);
        setProducts(formattedProducts);
        setCategories(categoriesData);
      } catch (error) {
        console.error("❌ Erreur lors de la récupération des données:", error);
        setProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
>>>>>>> c418e50 (Site web Fleuriste)

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => p.active);

    // Filter by search
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      const category = categories.find((c) => c.slug === selectedCategory);
      if (category) {
        result = result.filter((p) => p.category_id === category.id);
      }
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
<<<<<<< HEAD
  }, [searchQuery, selectedCategory, sortBy]);
=======
  }, [products, searchQuery, selectedCategory, sortBy]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    );
  }
>>>>>>> c418e50 (Site web Fleuriste)

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortBy("featured");
  };

  const hasActiveFilters =
    searchQuery || selectedCategory !== "all" || sortBy !== "featured";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
<<<<<<< HEAD
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground">
            Notre Boutique
          </h1>
          <p className="mt-2 text-muted-foreground">
            Découvrez notre collection de fleurs et bouquets
=======
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-6 md:py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-2xl font-bold text-foreground md:text-4xl">
            Notre Boutique
          </h1>
          <p className="mt-1 text-sm text-muted-foreground md:mt-2 md:text-base">
            Decouvrez notre collection de fleurs et bouquets
>>>>>>> c418e50 (Site web Fleuriste)
          </p>
        </div>
      </div>

<<<<<<< HEAD
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Filters */}
        <div className="mb-8 space-y-4">
=======
      <div className="mx-auto max-w-7xl px-4 py-4 md:py-8 lg:px-8">
        {/* Category filter tabs - Mobile */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide md:hidden -mx-4 px-4">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-primary text-white"
                : "bg-secondary text-foreground"
            }`}
          >
            Tous
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.slug)}
              className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === category.slug
                  ? "bg-primary text-white"
                  : "bg-secondary text-foreground"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-4 space-y-4 md:mb-8">
>>>>>>> c418e50 (Site web Fleuriste)
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
<<<<<<< HEAD
                className="pl-10"
=======
                className="h-10 rounded-full pl-10 md:h-auto md:rounded-md"
>>>>>>> c418e50 (Site web Fleuriste)
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Mobile filter toggle */}
              <Button
                variant="outline"
                className="sm:hidden bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filtres
              </Button>

              {/* Desktop filters */}
              <div className="hidden items-center gap-3 sm:flex">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les catégories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.slug}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Trier par" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Populaires</SelectItem>
                    <SelectItem value="price-asc">Prix croissant</SelectItem>
                    <SelectItem value="price-desc">Prix décroissant</SelectItem>
                    <SelectItem value="name">Nom A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Mobile filters panel */}
          {showFilters && (
            <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:hidden">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les catégories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.slug}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Populaires</SelectItem>
                  <SelectItem value="price-asc">Prix croissant</SelectItem>
                  <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  <SelectItem value="name">Nom A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Active filters */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Filtres actifs:</span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Recherche: {searchQuery}
                  <button onClick={() => setSearchQuery("")}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {selectedCategory !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  {categories.find((c) => c.slug === selectedCategory)?.name}
                  <button onClick={() => setSelectedCategory("all")}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-destructive hover:text-destructive"
              >
                Effacer tout
              </Button>
            </div>
          )}
        </div>

        {/* Results count */}
        <p className="mb-6 text-sm text-muted-foreground">
          {filteredProducts.length} produit
          {filteredProducts.length !== 1 ? "s" : ""} trouvé
          {filteredProducts.length !== 1 ? "s" : ""}
        </p>

        {/* Products grid */}
        {filteredProducts.length > 0 ? (
<<<<<<< HEAD
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
=======
          <div className="grid grid-cols-2 gap-3 md:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
>>>>>>> c418e50 (Site web Fleuriste)
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">
              Aucun produit trouvé
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Essayez de modifier vos critères de recherche
            </p>
            <Button className="mt-4" onClick={clearFilters}>
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
