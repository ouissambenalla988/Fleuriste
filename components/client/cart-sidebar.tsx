"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Plus, Minus, Trash2, X } from "lucide-react";
import { useState } from "react";

export function CartSidebar() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart();
  const [open, setOpen] = useState(false);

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

  const deliveryFee = totalPrice >= 500 ? 0 : 30;
  const finalTotal = totalPrice + deliveryFee;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative h-10 w-10 text-gray-700 hover:bg-gray-100 transition"
        >
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 text-white p-0 text-xs font-bold shadow-lg">
              {totalItems}
            </Badge>
          )}
          <span className="sr-only">Panier</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-purple-600" />
            Mon Panier
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 mb-4">
              <ShoppingCart className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Panier vide</h3>
            <p className="text-sm text-gray-600 mb-4">Ajoutez des fleurs pour commencer</p>
            <Link href="/boutique" onClick={() => setOpen(false)}>
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white">
                Continuer vos achats
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto space-y-4 py-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3 pb-4 border-b last:border-b-0">
                  {/* Image */}
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                    <Image
                      src={getImageSrc(item.product.image, item.product.images)}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/produit/${item.product.slug}`} onClick={() => setOpen(false)}>
                      <h4 className="font-medium text-sm text-gray-900 hover:text-pink-600 transition line-clamp-2">
                        {item.product.name}
                      </h4>
                    </Link>
                    <p className="text-sm font-semibold text-purple-600 mt-1">
                      {item.product.price.toFixed(0)} DH
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 bg-transparent"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 bg-transparent"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-red-500 hover:text-red-600 ml-auto"
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="space-y-3 border-t pt-4 mt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Sous-total</span>
                <span className="font-medium">{totalPrice.toFixed(0)} DH</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Livraison {totalPrice >= 500 && <span className="text-green-600 ml-1">(Gratuit)</span>}
                </span>
                <span className={`font-medium ${deliveryFee === 0 ? "text-green-600" : ""}`}>
                  {deliveryFee} DH
                </span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-lg text-purple-600">{finalTotal.toFixed(0)} DH</span>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-4">
                <Link href="/panier" className="block" onClick={() => setOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white">
                    Voir le panier complet
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="w-full border-purple-600 text-purple-600 hover:bg-purple-50"
                  onClick={() => setOpen(false)}
                >
                  Continuer vos achats
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
