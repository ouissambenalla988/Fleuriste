"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
<<<<<<< HEAD

export default function PanierPage() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
=======
import { useEffect, useState } from "react";

export default function PanierPage() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  const getImageSrc = (image: unknown, images?: unknown) => {
    if (!image && !images) return "/placeholder.svg";
    if (!image && images) return getImageSrc(images, undefined);
    if (Array.isArray(image)) {
      const first = image[0];
      return typeof first === "string" && first.trim() ? normalizeImagePath(first) : "/placeholder.svg";
    }
    if (typeof image === "string") {
      const trimmed = image.trim();
      if (!trimmed) return "/placeholder.svg";
      if (trimmed.startsWith("[")) {
        try {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const first = parsed[0];
            return typeof first === "string" && first.trim() ? normalizeImagePath(first) : "/placeholder.svg";
          }
        } catch {
          return normalizeImagePath(trimmed);
        }
      }
      return normalizeImagePath(trimmed);
    }
    return "/placeholder.svg";
  };

  const normalizeImagePath = (src: string) => {
    const cleaned = src.replace(/\\/g, "/").replace(/^public\//, "");
    if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) return cleaned;
    if (cleaned.startsWith("/")) return cleaned;
    return `/${cleaned}`;
  };

  useEffect(() => {
    setIsMounted(true);
    console.log("✅ Panier page mounted, items:", items);
  }, [items]);

  // Show loading state until component is mounted
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="flex items-center justify-center py-16">
            <p className="text-muted-foreground">Chargement du panier...</p>
          </div>
        </div>
      </div>
    );
  }
>>>>>>> c418e50 (Site web Fleuriste)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="mt-6 font-serif text-3xl font-bold text-foreground">
              Votre panier est vide
            </h1>
            <p className="mt-2 text-muted-foreground">
              Découvrez notre collection de fleurs et bouquets
            </p>
            <Link href="/boutique" className="mt-6">
              <Button size="lg" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Continuer vos achats
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const deliveryFee = totalPrice >= 500 ? 0 : 30;
  const finalTotal = totalPrice + deliveryFee;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
<<<<<<< HEAD
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground">
            Mon Panier
          </h1>
          <p className="mt-2 text-muted-foreground">
=======
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-6 md:py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-2xl font-bold text-foreground md:text-4xl">
            Mon Panier
          </h1>
          <p className="mt-1 text-sm text-muted-foreground md:mt-2 md:text-base">
>>>>>>> c418e50 (Site web Fleuriste)
            {items.length} article{items.length > 1 ? "s" : ""} dans votre panier
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Articles</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={clearCart}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Vider le panier
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.product.id}>
                    <div className="flex gap-4">
                      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
                        <Image
<<<<<<< HEAD
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          fill
                          className="object-cover"
=======
                          src={getImageSrc(item.product.image, item.product.images)}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="96px"
>>>>>>> c418e50 (Site web Fleuriste)
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <Link
                            href={`/produit/${item.product.slug}`}
                            className="font-semibold text-foreground hover:text-primary"
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                            {item.product.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-semibold text-primary">
                              {(item.product.price * item.quantity).toFixed(2)} DH
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={() => removeItem(item.product.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Separator className="mt-4" />
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Link href="/boutique" className="w-full">
                  <Button variant="outline" className="w-full gap-2 bg-transparent">
                    <ArrowLeft className="h-4 w-4" />
                    Continuer vos achats
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Récapitulatif</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span>{totalPrice.toFixed(2)} DH</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Livraison</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="text-green-600">Gratuite</span>
                    ) : (
                      `${deliveryFee.toFixed(2)} DH`
                    )}
                  </span>
                </div>
                {totalPrice < 500 && (
                  <p className="text-xs text-muted-foreground">
                    Plus que {(500 - totalPrice).toFixed(2)} DH pour la livraison
                    gratuite
                  </p>
                )}
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-lg text-primary">
                    {finalTotal.toFixed(2)} DH
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Link href="/commande" className="w-full">
                  <Button size="lg" className="w-full gap-2">
                    Passer la commande
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
