import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryBySlug, getProductsByCategory, categories } from "@/lib/data";
import { ProductCard } from "@/components/client/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(slug);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Link
            href="/categories"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Toutes les catégories
          </Link>
          <h1 className="font-serif text-4xl font-bold text-foreground">
            {category.name}
          </h1>
          <p className="mt-2 text-muted-foreground">{category.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`}>
                <Badge
                  variant={cat.id === category.id ? "default" : "secondary"}
                  className="cursor-pointer"
                >
                  {cat.name}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        {categoryProducts.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-muted-foreground">
              {categoryProducts.length} produit
              {categoryProducts.length > 1 ? "s" : ""} dans cette catégorie
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <h3 className="font-semibold text-foreground">
              Aucun produit dans cette catégorie
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Découvrez nos autres catégories
            </p>
            <Link href="/boutique" className="mt-4">
              <Button>Voir tous les produits</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
