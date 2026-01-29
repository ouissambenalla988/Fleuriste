"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [isLiked, setIsLiked] = useState(false);

  const discount = product.old_price
    ? Math.round(((product.old_price - product.price) / product.old_price) * 100)
    : 0;

  return (
    <Card className="group overflow-hidden border-0 bg-card shadow-sm transition-all hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        <Link href={`/produit/${product.slug}`}>
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        {discount > 0 && (
          <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
            -{discount}%
          </Badge>
        )}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-colors hover:bg-card"
        >
          <Heart
            className={`h-4 w-4 ${
              isLiked ? "fill-destructive text-destructive" : "text-muted-foreground"
            }`}
          />
        </button>
      </div>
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
              </span>
            )}
          </div>
          <Button
            size="icon"
            className="h-9 w-9 rounded-full"
            onClick={() => addItem(product)}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="sr-only">Ajouter au panier</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
