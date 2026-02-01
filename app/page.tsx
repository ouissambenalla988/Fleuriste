
"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/client/header";
import { Footer } from "@/components/client/footer";
import { CategoryCard } from "@/components/client/category-card";
import { ProductCard } from "@/components/client/product-card";
import { ProductCardSkeleton, CategoryCardSkeleton, ServiceCardSkeleton } from "@/components/client/skeleton-loaders";
import type { Product, Category, Service } from "@/lib/data";

export default function Page() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [productsRes, categoriesRes, servicesRes] = await Promise.all([
          fetch("/api/products?featured=true&active=true"),
          fetch("/api/categories"),
          fetch("/api/services"),
        ]);

        if (!productsRes.ok) {
          console.error("❌ Products fetch failed:", productsRes.status, productsRes.statusText);
          throw new Error(`Failed to fetch products: ${productsRes.status}`);
        }
        if (!categoriesRes.ok) {
          console.error("❌ Categories fetch failed:", categoriesRes.status);
          throw new Error(`Failed to fetch categories: ${categoriesRes.status}`);
        }
        if (!servicesRes.ok) {
          console.error("❌ Services fetch failed:", servicesRes.status);
          throw new Error(`Failed to fetch services: ${servicesRes.status}`);
        }

        let productsData = await productsRes.json();
        let categoriesData = await categoriesRes.json();
        let servicesData = await servicesRes.json();

        console.log("✅ Raw products data:", productsData);
        console.log("✅ Raw categories data:", categoriesData);
        console.log("✅ Raw services data:", servicesData);

        // Ensure data is array
        if (!Array.isArray(productsData)) {
          console.warn("⚠️ Products data is not an array, wrapping it");
          productsData = productsData ? [productsData] : [];
        }
        if (!Array.isArray(categoriesData)) {
          categoriesData = categoriesData ? [categoriesData] : [];
        }
        if (!Array.isArray(servicesData)) {
          servicesData = servicesData ? [servicesData] : [];
        }

        // Format products data
        const formattedProducts: Product[] = productsData
          .slice(0, 4)
          .map((p: any) => {
            const formatted = {
              ...p,
              id: Number(p.id) || 0,
              price: Number(p.price) || 0,
              old_price: p.old_price ? Number(p.old_price) : null,
              stock: Number(p.stock) || 0,
              featured: p.featured === 1 || p.featured === true,
              active: p.active === 1 || p.active === true,
            };
            return formatted;
          });

        console.log("✅ Formatted products:", formattedProducts);

        setFeaturedProducts(formattedProducts);
        setCategories(categoriesData.slice(0, 4));
        setServices(servicesData.slice(0, 3));
        setError(null);
      } catch (err) {
        console.error("❌ Error fetching homepage data:", err);
        setError(err instanceof Error ? err.message : "Erreur lors du chargement");
        setFeaturedProducts([]);
        setCategories([]);
        setServices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-linear-to-br from-purple-50 to-pink-50">
      <Header />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center py-16 px-4 text-center bg-linear-to-r from-primary/90 to-purple-600/80 text-white">
        <h1 className="mb-4 font-serif text-4xl font-bold drop-shadow-lg md:text-5xl">Bienvenue chez Elmalhi Fleurs</h1>
        <p className="mb-8 max-w-xl text-lg md:text-xl opacity-90">Des bouquets et compositions florales uniques, livrés avec passion pour embellir tous vos moments précieux.</p>
        <a href="/boutique" className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-primary shadow-lg transition hover:bg-primary hover:text-white hover:shadow-xl">Découvrir la boutique</a>
        <div className="absolute inset-0 pointer-events-none bg-[url('/images/flowers-bg.png')] bg-cover bg-center opacity-10" />
      </section>

      {/* Catégories */}
      <section className="mx-auto my-12 max-w-6xl px-4">
        <h2 className="mb-6 text-center font-serif text-2xl font-bold text-primary">Nos catégories</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {loading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <CategoryCardSkeleton key={i} />
              ))}
            </>
          ) : categories.length > 0 ? (
            categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-muted-foreground">
              Aucune catégorie disponible
            </div>
          )}
        </div>
      </section>

      {/* Produits populaires */}
      <section className="mx-auto my-12 max-w-6xl px-4">
        <h2 className="mb-6 text-center font-serif text-2xl font-bold text-primary">Populaires en ce moment</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {loading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </>
          ) : featuredProducts.length > 0 ? (
            featuredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-muted-foreground">
              Aucun produit disponible
            </div>
          )}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto my-12 max-w-6xl px-4">
        <h2 className="mb-6 text-center font-serif text-2xl font-bold text-primary">Nos services</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {loading ? (
            <>
              {[1, 2, 3].map((i) => (
                <ServiceCardSkeleton key={i} />
              ))}
            </>
          ) : services.length > 0 ? (
            services.map((srv) => (
              <div key={srv.id} className="rounded-2xl bg-white/80 p-6 shadow-md flex flex-col items-center text-center hover:shadow-lg transition-shadow">
                <img src={srv.image} alt={srv.name} className="mb-4 h-32 w-full object-cover rounded-xl" />
                <h3 className="mb-2 font-serif text-lg font-semibold text-primary">{srv.name}</h3>
                <p className="text-sm text-muted-foreground">{srv.description}</p>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-muted-foreground">
              Aucun service disponible
            </div>
          )}
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="mx-auto my-12 max-w-4xl px-4">
        <div className="rounded-2xl bg-primary/90 p-8 text-white shadow-xl flex flex-col md:flex-row items-center gap-8">
          <img src="/images/flowers-bg.png" alt="Fleurs" className="hidden md:block w-40 h-40 object-contain opacity-80" />
          <div>
            <h2 className="mb-2 font-serif text-2xl font-bold">Pourquoi choisir Elmalhi Fleurs ?</h2>
            <ul className="list-disc ml-6 space-y-1 text-base">
              <li>Créations florales artisanales et uniques</li>
              <li>Livraison rapide et soignée</li>
              <li>Service client à l’écoute</li>
              <li>Fleurs fraîches et de saison</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
