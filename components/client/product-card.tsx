"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
<<<<<<< HEAD
=======
import { useFavorites } from "@/hooks/use-favorites";
>>>>>>> c418e50 (Site web Fleuriste)
import type { Product } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
<<<<<<< HEAD
import { ShoppingCart, Heart, Star } from "lucide-react";
import { useState } from "react";
=======
import { ShoppingCart, Heart, Star, Plus } from "lucide-react";
import { useEffect, useState } from "react";
>>>>>>> c418e50 (Site web Fleuriste)

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
<<<<<<< HEAD
  const [isLiked, setIsLiked] = useState(false);

=======
  const { isFavorited, toggleFavorite, isMounted } = useFavorites();
  const [isLiked, setIsLiked] = useState(false);

  // Initial load and sync
  useEffect(() => {
    if (isMounted) {
      setIsLiked(isFavorited(product.id));
    }
  }, [isMounted, product.id, isFavorited]);

  // Listen for favorites updates
  useEffect(() => {
    const handleFavoritesUpdated = () => {
      if (isMounted) {
        setIsLiked(isFavorited(product.id));
      }
    };

    window.addEventListener("favoritesUpdated", handleFavoritesUpdated);
    return () => window.removeEventListener("favoritesUpdated", handleFavoritesUpdated);
  }, [isMounted, product.id, isFavorited]);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

>>>>>>> c418e50 (Site web Fleuriste)
  const discount = product.old_price
    ? Math.round(((product.old_price - product.price) / product.old_price) * 100)
    : 0;

  return (
<<<<<<< HEAD
    <Card className="group overflow-hidden border-0 bg-card shadow-sm transition-all hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
=======
    <Card className="group overflow-hidden border-0 bg-card shadow-sm transition-all hover:shadow-lg rounded-2xl">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50">
>>>>>>> c418e50 (Site web Fleuriste)
        <Link href={`/produit/${product.slug}`}>
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
<<<<<<< HEAD
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        {discount > 0 && (
          <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
=======
            className="object-cover transition-transform duration-300 group-hover:scale-105 p-2"
          />
        </Link>
        {discount > 0 && (
          <Badge className="absolute left-2 top-2 bg-destructive text-destructive-foreground text-[10px] px-2 py-0.5 sm:left-3 sm:top-3 sm:text-xs">
>>>>>>> c418e50 (Site web Fleuriste)
            -{discount}%
          </Badge>
        )}
        <button
<<<<<<< HEAD
          onClick={() => setIsLiked(!isLiked)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-colors hover:bg-card"
        >
          <Heart
            className={`h-4 w-4 ${
              isLiked ? "fill-destructive text-destructive" : "text-muted-foreground"
=======
          onClick={handleToggleFavorite}
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:scale-110 sm:h-8 sm:w-8 sm:right-3 sm:top-3"
        >
          <Heart
            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 transition-colors ${
              isLiked ? "fill-red-500 text-red-500" : "text-gray-400"
>>>>>>> c418e50 (Site web Fleuriste)
            }`}
          />
        </button>
      </div>
<<<<<<< HEAD
      <CardContent className="p-4">
        <Link href={`/produit/${product.slug}`}>
          <h3 className="font-serif text-lg font-semibold text-foreground transition-colors hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1 flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${
                i < 4 ? "fill-amber-400 text-amber-400" : "text-muted"
              }`}
            />
          ))}
          <span className="ml-1 text-xs text-muted-foreground">(4.8)</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              {product.price.toFixed(2)} DH
            </span>
            {product.old_price && (
              <span className="text-sm text-muted-foreground line-through">
                {product.old_price.toFixed(2)} DH
=======
      <CardContent className="p-3 sm:p-4">
        <Link href={`/produit/${product.slug}`}>
          <h3 className="font-semibold text-sm text-foreground transition-colors hover:text-primary line-clamp-1 sm:text-base sm:font-serif">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1 flex items-center gap-0.5">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="ml-0.5 text-[10px] text-muted-foreground sm:text-xs">4.8</span>
        </div>
        <div className="mt-2 flex items-center justify-between sm:mt-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
            <span className="text-sm font-bold text-primary sm:text-lg">
              {typeof product.price === 'number' ? product.price.toFixed(0) : Number(product.price || 0).toFixed(0)} DH
            </span>
            {product.old_price && (
              <span className="text-[10px] text-muted-foreground line-through sm:text-sm">
                {typeof product.old_price === 'number' ? product.old_price.toFixed(0) : Number(product.old_price || 0).toFixed(0)} DH
>>>>>>> c418e50 (Site web Fleuriste)
              </span>
            )}
          </div>
          <Button
            size="icon"
<<<<<<< HEAD
            className="h-9 w-9 rounded-full"
            onClick={() => addItem(product)}
          >
            <ShoppingCart className="h-4 w-4" />
=======
            className="h-7 w-7 rounded-full bg-primary hover:bg-primary/90 sm:h-9 sm:w-9"
            onClick={() => addItem(product)}
          >
            <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
>>>>>>> c418e50 (Site web Fleuriste)
            <span className="sr-only">Ajouter au panier</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
