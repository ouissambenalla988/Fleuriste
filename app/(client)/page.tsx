<<<<<<< HEAD
=======
"use client";

import { useEffect, useState } from "react";
>>>>>>> c418e50 (Site web Fleuriste)
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/client/product-card";
import { CategoryCard } from "@/components/client/category-card";
import {
<<<<<<< HEAD
  categories,
  getFeaturedProducts,
  services,
} from "@/lib/data";
import {
=======
>>>>>>> c418e50 (Site web Fleuriste)
  ArrowRight,
  Truck,
  Award,
  Clock,
  Sparkles,
} from "lucide-react";
<<<<<<< HEAD

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary to-accent/10">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:px-8">
=======
import type { Product } from "@/lib/data";
import type { Category } from "@/lib/data";
import type { Service } from "@/lib/data";

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes, servicesRes] = await Promise.all([
          fetch("/api/products?featured=true&active=true"),
          fetch("/api/categories"),
          fetch("/api/services"),
        ]);
        
        if (!productsRes.ok || !categoriesRes.ok || !servicesRes.ok) {
          throw new Error("Failed to fetch data");
        }
        
        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();
        const servicesData = await servicesRes.json();
        
        // Convertir les données de la base de données au format attendu
        const formattedProducts: Product[] = (Array.isArray(productsData) ? productsData : []).map((p: any) => ({
          ...p,
          price: Number(p.price) || 0,
          old_price: p.old_price ? Number(p.old_price) : null,
          stock: Number(p.stock) || 0,
          featured: p.featured === 1 || p.featured === true,
          active: p.active === 1 || p.active === true,
        }));
        
        setFeaturedProducts(formattedProducts);
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
        setServices(Array.isArray(servicesData) ? servicesData : []);
      } catch (error) {
        console.error("❌ Erreur lors de la récupération des données:", error);
        setFeaturedProducts([]);
        setCategories([]);
        setServices([]);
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

  return (
    <div className="flex flex-col">
      {/* Hero Section - Mobile First */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-purple-600 to-primary md:from-primary/10 md:via-secondary md:to-accent/10">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        
        {/* Mobile Hero */}
        <div className="relative px-4 py-6 md:hidden">
          {/* Special Offer Banner */}
          <div className="mb-4 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
            <Badge variant="secondary" className="mb-2 bg-white/20 text-white">
              {"Offre du jour"}
            </Badge>
            <h2 className="font-serif text-2xl font-bold text-white">
              Offre Speciale
            </h2>
            <p className="text-3xl font-bold text-white">
              {"Jusqu'a"} <span className="text-4xl">20%</span>
            </p>
            <Link href="/boutique">
              <Button size="sm" variant="secondary" className="mt-3">
                Commander
              </Button>
            </Link>
          </div>
          
          {/* Mobile Search hint */}
          <p className="text-center text-sm text-white/80">
            Decouvrez notre collection de fleurs fraiches
          </p>
        </div>

        {/* Desktop Hero */}
        <div className="mx-auto hidden max-w-7xl px-4 py-16 md:block sm:py-24 lg:px-8">
>>>>>>> c418e50 (Site web Fleuriste)
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <Badge variant="secondary" className="gap-2">
                <Sparkles className="h-3 w-3" />
<<<<<<< HEAD
                Livraison gratuite dès 500 DH
=======
                Livraison gratuite des 500 DH
>>>>>>> c418e50 (Site web Fleuriste)
              </Badge>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Des Fleurs qui{" "}
                <span className="text-primary">Parlent</span> pour Vous
              </h1>
              <p className="max-w-lg text-lg text-muted-foreground">
<<<<<<< HEAD
                Découvrez notre collection de bouquets artisanaux, créés avec
                passion pour illuminer vos moments les plus précieux.
=======
                Decouvrez notre collection de bouquets artisanaux, crees avec
                passion pour illuminer vos moments les plus precieux.
>>>>>>> c418e50 (Site web Fleuriste)
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/boutique">
                  <Button size="lg" className="gap-2">
                    Explorer la Boutique
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="bg-transparent">
                    Nos Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-full border-8 border-card shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&h=800&fit=crop"
<<<<<<< HEAD
                  alt="Bouquet de fleurs élégant"
=======
                  alt="Bouquet de fleurs elegant"
>>>>>>> c418e50 (Site web Fleuriste)
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating Cards */}
              <div className="absolute -left-4 bottom-8 rounded-xl bg-card p-4 shadow-lg sm:left-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">+500</p>
                    <p className="text-xs text-muted-foreground">Clients satisfaits</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 top-8 rounded-xl bg-card p-4 shadow-lg sm:right-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Truck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Livraison</p>
                    <p className="text-xs text-muted-foreground">Express 24h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
<<<<<<< HEAD
      <section className="border-b border-border bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
=======
      <section className="border-b border-border bg-card py-4 md:py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Mobile: horizontal scroll */}
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide md:hidden -mx-4 px-4">
            {[
              {
                icon: Truck,
                title: "Livraison",
                description: "Express 24h",
              },
              {
                icon: Award,
                title: "Qualite",
                description: "Premium",
              },
              {
                icon: Clock,
                title: "Service",
                description: "7j/7",
              },
              {
                icon: Sparkles,
                title: "Sur Mesure",
                description: "Personnalise",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex flex-shrink-0 flex-col items-center gap-2 rounded-xl bg-secondary/50 p-3 text-center"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-[10px] text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* Desktop: grid */}
          <div className="hidden gap-6 md:grid sm:grid-cols-2 lg:grid-cols-4">
>>>>>>> c418e50 (Site web Fleuriste)
            {[
              {
                icon: Truck,
                title: "Livraison Rapide",
                description: "Livraison express partout au Maroc",
              },
              {
                icon: Award,
<<<<<<< HEAD
                title: "Qualité Premium",
                description: "Fleurs fraîches sélectionnées",
=======
                title: "Qualite Premium",
                description: "Fleurs fraiches selectionnees",
>>>>>>> c418e50 (Site web Fleuriste)
              },
              {
                icon: Clock,
                title: "Service 7j/7",
<<<<<<< HEAD
                description: "À votre service tous les jours",
              },
              {
                icon: Sparkles,
                title: "Création Sur Mesure",
                description: "Bouquets personnalisés",
=======
                description: "A votre service tous les jours",
              },
              {
                icon: Sparkles,
                title: "Creation Sur Mesure",
                description: "Bouquets personnalises",
>>>>>>> c418e50 (Site web Fleuriste)
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-4 rounded-lg p-4 transition-colors hover:bg-secondary"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
<<<<<<< HEAD
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Nos Catégories
              </h2>
              <p className="mt-2 text-muted-foreground">
                Explorez notre sélection de fleurs et plantes
              </p>
            </div>
            <Link href="/categories">
=======
      <section className="py-8 md:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-6 flex items-center justify-between md:mb-10">
            <div>
              <h2 className="font-serif text-xl font-bold text-foreground md:text-3xl">
                Categories
              </h2>
              <p className="mt-1 text-sm text-muted-foreground md:mt-2 md:text-base">
                Explorez notre selection
              </p>
            </div>
            <Link href="/categories">
              <Button variant="link" className="gap-1 text-primary p-0 h-auto text-sm md:hidden">
                Voir tout
                <ArrowRight className="h-3 w-3" />
              </Button>
>>>>>>> c418e50 (Site web Fleuriste)
              <Button variant="outline" className="hidden gap-2 sm:flex bg-transparent">
                Voir Tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
<<<<<<< HEAD
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
=======
          {/* Mobile horizontal scroll */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide md:hidden -mx-4 px-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
          {/* Desktop grid */}
          <div className="hidden flex-wrap justify-center gap-6 md:flex sm:gap-8">
>>>>>>> c418e50 (Site web Fleuriste)
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div className="space-y-2">
              <Badge variant="secondary" className="mb-2">
                Offre Spéciale
              </Badge>
              <h2 className="font-serif text-3xl font-bold text-primary-foreground">
                Jusqu&apos;à 20% de Réduction
              </h2>
              <p className="text-primary-foreground/80">
                Sur une sélection de bouquets pour les fêtes
              </p>
            </div>
            <Link href="/boutique">
              <Button size="lg" variant="secondary" className="gap-2">
                Profiter de l&apos;Offre
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
<<<<<<< HEAD
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Produits Populaires
              </h2>
              <p className="mt-2 text-muted-foreground">
=======
      <section className="py-8 md:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-6 flex items-center justify-between md:mb-10">
            <div>
              <h2 className="font-serif text-xl font-bold text-foreground md:text-3xl">
                Recommandes Pour Vous
              </h2>
              <p className="mt-1 text-sm text-muted-foreground md:mt-2 md:text-base">
>>>>>>> c418e50 (Site web Fleuriste)
                Les favoris de nos clients
              </p>
            </div>
            <Link href="/boutique">
<<<<<<< HEAD
              <Button variant="outline" className="hidden gap-2 sm:flex bg-transparent">
=======
              <Button variant="link" className="gap-1 text-primary p-0 h-auto text-sm md:hidden">
                Voir tout
                <ArrowRight className="h-3 w-3" />
              </Button>
              <Button variant="outline" className="hidden gap-2 md:flex bg-transparent">
>>>>>>> c418e50 (Site web Fleuriste)
                Voir Tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
<<<<<<< HEAD
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
=======
          {/* Mobile: 2 column grid */}
          <div className="grid grid-cols-2 gap-3 md:hidden">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {/* Desktop: 4 column grid */}
          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-4">
>>>>>>> c418e50 (Site web Fleuriste)
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Nos Services
            </h2>
            <p className="mt-2 text-muted-foreground">
              Des solutions florales pour tous vos besoins
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <Card
                key={service.id}
                className="group overflow-hidden border-0 shadow-sm transition-all hover:shadow-lg"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {service.name}
                    </h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/services">
              <Button size="lg" className="gap-2">
                Découvrir Tous Nos Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 text-center sm:p-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground sm:text-4xl">
                Besoin d&apos;un Bouquet Personnalisé?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Contactez-nous pour créer ensemble le bouquet parfait pour votre
                occasion spéciale.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg" variant="secondary">
                    Nous Contacter
                  </Button>
                </Link>
                <Link href="/boutique">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Voir la Boutique
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
