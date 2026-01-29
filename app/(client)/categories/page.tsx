import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function CategoriesPage() {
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
