"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Heart, ShoppingBag, ArrowLeft, Trash2 } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import type { Product } from "@/lib/data";

export default function FavorisPage() {
  const { favorites, removeFavorite, clearAllFavorites, isMounted } = useFavorites();

  // Listen for favorites updates
  useEffect(() => {
    const handleFavoritesUpdated = () => {
      // Force re-render by triggering state update
      window.dispatchEvent(new Event("favoritesUpdated"));
    };

    window.addEventListener("favoritesUpdated", handleFavoritesUpdated);
    return () => window.removeEventListener("favoritesUpdated", handleFavoritesUpdated);
  }, []);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="flex justify-center">
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted">
              <Heart className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="mt-6 font-serif text-3xl font-bold text-foreground">
              Vos favoris sont vides
            </h1>
            <p className="mt-2 text-muted-foreground">
              Découvrez nos bouquets et ajoutez-les à vos favoris
            </p>
            <Link href="/boutique" className="mt-6">
              <Button size="lg" className="gap-2">
                <ShoppingBag className="h-4 w-4" />
                Continuer vos achats
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-6 md:py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-center gap-4 mb-2">
            <Heart className="h-6 w-6 text-red-500 fill-red-500" />
            <h1 className="font-serif text-2xl font-bold text-foreground md:text-4xl">
              Mes Favoris
            </h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground md:mt-2 md:text-base">
            {favorites.length} article{favorites.length > 1 ? "s" : ""} dans vos favoris
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid gap-6">
          {/* Toolbar */}
          <div className="flex justify-between items-center">
            <Link href="/boutique">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Continuer vos achats
              </Button>
            </Link>
            <Button
              variant="destructive"
              className="gap-2"
              onClick={clearAllFavorites}
            >
              <Trash2 className="h-4 w-4" />
              Vider les favoris
            </Button>
          </div>

          <Separator />

          {/* Products Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {favorites.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow flex flex-col h-full">
                <CardHeader className="pb-3">
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-2 bg-white/90 hover:bg-white text-red-500 hover:text-red-600"
                      onClick={() => removeFavorite(product.id)}
                    >
                      <Heart className="h-5 w-5 fill-red-500" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 pb-4">
                  <Link href={`/produit/${product.slug}`}>
                    <CardTitle className="text-lg hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </CardTitle>
                  </Link>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-lg font-semibold text-primary">
                      {product.price?.toFixed(2) || "0.00"} DH
                    </span>
                    {product.old_price && product.old_price > product.price && (
                      <span className="text-sm line-through text-muted-foreground">
                        {product.old_price.toFixed(2)} DH
                      </span>
                    )}
                  </div>

                  {product.stock ? (
                    <p className="mt-2 text-xs text-green-600 font-medium">
                      ✓ En stock ({product.stock} unités)
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-red-600 font-medium">
                      ✗ Rupture de stock
                    </p>
                  )}
                </CardContent>

                <CardFooter className="border-t pt-4">
                  <Link href={`/produit/${product.slug}`} className="w-full">
                    <Button className="w-full gap-2">
                      <ShoppingBag className="h-4 w-4" />
                      Voir le produit
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
