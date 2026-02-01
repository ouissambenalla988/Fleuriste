<<<<<<< HEAD
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function ServicesPage() {
=======
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Service } from "@/lib/data";

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/services");
        
        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }
        
        const servicesData = await response.json();
        setServices(Array.isArray(servicesData) ? servicesData : []);
      } catch (error) {
        console.error("❌ Error fetching services:", error);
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
>>>>>>> c418e50 (Site web Fleuriste)
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
            Nos Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Des solutions florales sur mesure pour tous vos événements et
            besoins. Notre équipe passionnée est là pour réaliser vos projets.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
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
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {service.name}
                </h3>
                <p className="mt-2 text-muted-foreground">{service.description}</p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Demander un devis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <section className="bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Pourquoi Choisir Elmalhi Fleurs?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Avec des années d&apos;expérience dans l&apos;art floral, nous
                apportons créativité, qualité et passion à chaque projet.
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  "Fleurs fraîches de qualité supérieure",
                  "Équipe de fleuristes expérimentés",
                  "Service personnalisé et à l'écoute",
                  "Livraison ponctuelle garantie",
                  "Prix compétitifs et transparents",
                  "Satisfaction client assurée",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop"
                alt="Notre atelier floral"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 text-center sm:p-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground sm:text-4xl">
                Un Projet en Tête?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Contactez-nous pour discuter de vos besoins. Nous serons ravis
                de vous accompagner dans la réalisation de votre projet floral.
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
