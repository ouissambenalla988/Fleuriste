<<<<<<< HEAD
import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function CategoriesPage() {
=======
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/data";
import type { Product } from "@/lib/data";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch("/api/products?active=true"),
          fetch("/api/categories"),
        ]);
        
        if (!productsRes.ok || !categoriesRes.ok) {
          throw new Error("Failed to fetch data");
        }
        
        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();
        
        // Convertir les données de la base de données au format attendu
        const formattedProducts: Product[] = (Array.isArray(productsData) ? productsData : []).map((p: any) => ({
          ...p,
          price: Number(p.price) || 0,
          old_price: p.old_price ? Number(p.old_price) : null,
          stock: Number(p.stock) || 0,
          featured: p.featured === 1 || p.featured === true,
          active: p.active === 1 || p.active === true,
        }));
        
        setProducts(formattedProducts);
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      } catch (error) {
        console.error("❌ Erreur lors de la récupération des données:", error);
        setCategories([]);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    );
  }
>>>>>>> c418e50 (Site web Fleuriste)
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground">
            Nos Catégories
          </h1>
          <p className="mt-2 text-muted-foreground">
            Explorez notre sélection de fleurs et plantes
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const productCount = products.filter(
              (p) => p.category_id === category.id && p.active
            ).length;

            return (
              <Link key={category.id} href={`/categories/${category.slug}`}>
                <Card className="group overflow-hidden border-0 shadow-sm transition-all hover:shadow-lg">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h2 className="font-serif text-2xl font-bold text-white">
                        {category.name}
                      </h2>
                      <p className="mt-1 text-sm text-white/80">
                        {productCount} produit{productCount > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <CardContent className="flex items-center justify-between p-4">
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {category.description}
                    </p>
                    <ArrowRight className="h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
