import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/client/product-card";
import { CategoryCard } from "@/components/client/category-card";
import {
  categories,
  getFeaturedProducts,
  services,
} from "@/lib/data";
import {
  ArrowRight,
  Truck,
  Award,
  Clock,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary to-accent/10">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <Badge variant="secondary" className="gap-2">
                <Sparkles className="h-3 w-3" />
                Livraison gratuite dès 500 DH
              </Badge>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Des Fleurs qui{" "}
                <span className="text-primary">Parlent</span> pour Vous
              </h1>
              <p className="max-w-lg text-lg text-muted-foreground">
                Découvrez notre collection de bouquets artisanaux, créés avec
                passion pour illuminer vos moments les plus précieux.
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
                  alt="Bouquet de fleurs élégant"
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
      <section className="border-b border-border bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Truck,
                title: "Livraison Rapide",
                description: "Livraison express partout au Maroc",
              },
              {
                icon: Award,
                title: "Qualité Premium",
                description: "Fleurs fraîches sélectionnées",
              },
              {
                icon: Clock,
                title: "Service 7j/7",
                description: "À votre service tous les jours",
              },
              {
                icon: Sparkles,
                title: "Création Sur Mesure",
                description: "Bouquets personnalisés",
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
              <Button variant="outline" className="hidden gap-2 sm:flex bg-transparent">
                Voir Tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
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
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Produits Populaires
              </h2>
              <p className="mt-2 text-muted-foreground">
                Les favoris de nos clients
              </p>
            </div>
            <Link href="/boutique">
              <Button variant="outline" className="hidden gap-2 sm:flex bg-transparent">
                Voir Tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
