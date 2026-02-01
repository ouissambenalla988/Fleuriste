"use client";

<<<<<<< HEAD
import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { getProductBySlug, products, categories } from "@/lib/data";
=======
import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCart } from "@/lib/cart-context";
>>>>>>> c418e50 (Site web Fleuriste)
import { ProductCard } from "@/components/client/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Truck,
  Shield,
  RotateCcw,
  Star,
} from "lucide-react";
<<<<<<< HEAD
=======
import type { Product } from "@/lib/data";
import type { Category } from "@/lib/data";
>>>>>>> c418e50 (Site web Fleuriste)

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params);
<<<<<<< HEAD
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
=======
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // D'abord récupérer le produit par slug
        const productRes = await fetch(`/api/products/${slug}`);
        
        if (!productRes.ok) {
          throw new Error("Product not found");
        }
        
        const productData = await productRes.json();
        
        // Convertir le produit
        const formattedProduct: Product = {
          ...productData,
          price: Number(productData.price) || 0,
          old_price: productData.old_price ? Number(productData.old_price) : null,
          stock: Number(productData.stock) || 0,
          featured: productData.featured === 1 || productData.featured === true,
          active: productData.active === 1 || productData.active === true,
        };
        
        setProduct(formattedProduct);
        
        // Récupérer tous les produits actifs pour les produits connexes
        const productsRes = await fetch("/api/products?active=true");
        const categoriesRes = await fetch("/api/categories");
        
        if (productsRes.ok && categoriesRes.ok) {
          const productsData = await productsRes.json();
          const categoriesData = await categoriesRes.json();
          
          const formattedProducts: Product[] = (Array.isArray(productsData) ? productsData : []).map((p: any) => ({
            ...p,
            price: Number(p.price) || 0,
            old_price: p.old_price ? Number(p.old_price) : null,
            stock: Number(p.stock) || 0,
            featured: p.featured === 1 || p.featured === true,
            active: p.active === 1 || p.active === true,
          }));
          
          const related = formattedProducts
            .filter((p) => p.category_id === formattedProduct.category_id && p.id !== formattedProduct.id && p.active)
            .slice(0, 4);
          setRelatedProducts(related);
          setCategories(Array.isArray(categoriesData) ? categoriesData : []);
        }
      } catch (error) {
        console.error("❌ Error fetching data:", error);
        setProduct(null);
        setRelatedProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [slug]);
  
  // Gérer les images multiples
  const getProductImages = () => {
    if (!product) return ["/placeholder.svg"];
    try {
      if (product.images) {
        const parsed = JSON.parse(product.images);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Si le parsing échoue, utiliser l'image unique
    }
    return product.image ? [product.image] : ["/placeholder.svg"];
  };
  
  const productImages = getProductImages();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    );
  }
>>>>>>> c418e50 (Site web Fleuriste)

  if (!product) {
    notFound();
  }

  const category = categories.find((c) => c.id === product.category_id);
<<<<<<< HEAD
  const relatedProducts = products
    .filter((p) => p.category_id === product.category_id && p.id !== product.id && p.active)
    .slice(0, 4);

  const discount = product.old_price
    ? Math.round(((product.old_price - product.price) / product.old_price) * 100)
=======

  const price = typeof product.price === 'number' ? product.price : Number(product.price || 0);
  const oldPrice = product.old_price ? (typeof product.old_price === 'number' ? product.old_price : Number(product.old_price)) : null;
  const discount = oldPrice
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
>>>>>>> c418e50 (Site web Fleuriste)
    : 0;

  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/boutique"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la boutique
          </Link>
        </div>

        {/* Product Details */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
<<<<<<< HEAD
          {/* Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {discount > 0 && (
              <Badge className="absolute left-4 top-4 bg-destructive text-destructive-foreground">
                -{discount}%
              </Badge>
            )}
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-colors hover:bg-card"
            >
              <Heart
                className={`h-5 w-5 ${
                  isLiked ? "fill-destructive text-destructive" : "text-muted-foreground"
                }`}
              />
            </button>
=======
          {/* Images Gallery */}
          <div className="space-y-4">
            {/* Image principale */}
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
              <Image
                src={productImages[selectedImageIndex] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {discount > 0 && (
                <Badge className="absolute left-4 top-4 bg-destructive text-destructive-foreground">
                  -{discount}%
                </Badge>
              )}
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-colors hover:bg-card"
              >
                <Heart
                  className={`h-5 w-5 ${
                    isLiked ? "fill-destructive text-destructive" : "text-muted-foreground"
                  }`}
                />
              </button>
            </div>
            
            {/* Mini galerie (si plusieurs images) */}
            {productImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                      selectedImageIndex === index
                        ? "border-primary"
                        : "border-transparent hover:border-muted-foreground/50"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
>>>>>>> c418e50 (Site web Fleuriste)
          </div>

          {/* Info */}
          <div className="space-y-6">
            {category && (
              <Link href={`/categories/${category.slug}`}>
                <Badge variant="secondary">{category.name}</Badge>
              </Link>
            )}

            <div>
              <h1 className="font-serif text-3xl font-bold text-foreground lg:text-4xl">
                {product.name}
              </h1>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < 4 ? "fill-amber-400 text-amber-400" : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(4.8) - 24 avis</span>
              </div>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-3xl font-bold text-primary">
<<<<<<< HEAD
                {product.price.toFixed(2)} DH
              </span>
              {product.old_price && (
                <span className="text-xl text-muted-foreground line-through">
                  {product.old_price.toFixed(2)} DH
=======
                {typeof product.price === 'number' ? product.price.toFixed(2) : Number(product.price || 0).toFixed(2)} DH
              </span>
              {product.old_price && (
                <span className="text-xl text-muted-foreground line-through">
                  {typeof product.old_price === 'number' ? product.old_price.toFixed(2) : Number(product.old_price || 0).toFixed(2)} DH
>>>>>>> c418e50 (Site web Fleuriste)
                </span>
              )}
            </div>

            <Separator />

            <div>
              <h3 className="mb-2 font-semibold text-foreground">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <Separator />

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-medium text-foreground">Quantité:</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-transparent"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center text-lg font-medium">
                    {quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-transparent"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
                  <ShoppingCart className="h-5 w-5" />
                  Ajouter au panier
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent"
                  onClick={() => setIsLiked(!isLiked)}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isLiked ? "fill-destructive text-destructive" : ""
                    }`}
                  />
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="grid gap-4 rounded-xl bg-secondary/50 p-4 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Livraison</p>
                  <p className="text-xs text-muted-foreground">Express 24h</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Fraîcheur</p>
                  <p className="text-xs text-muted-foreground">Garantie 7 jours</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <RotateCcw className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Retour</p>
                  <p className="text-xs text-muted-foreground">Satisfait ou remplacé</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-8 font-serif text-2xl font-bold text-foreground">
              Produits Similaires
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
