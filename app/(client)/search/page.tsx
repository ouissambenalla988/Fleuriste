"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/client/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/lib/data";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [localQuery, setLocalQuery] = useState(query);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query.trim()) {
        setSearchResults([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        console.log("🔍 Searching for:", query);
        const response = await fetch(`/api/products?active=true`);
        
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        let products = await response.json();
        
        // Ensure it's an array
        if (!Array.isArray(products)) {
          products = products ? [products] : [];
        }

        // Format products
        const formattedProducts: Product[] = products.map((p: any) => ({
          ...p,
          price: Number(p.price) || 0,
          old_price: p.old_price ? Number(p.old_price) : null,
          stock: Number(p.stock) || 0,
          featured: p.featured === 1 || p.featured === true,
          active: p.active === 1 || p.active === true,
        }));

        // Filter by query
        const filtered = formattedProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description?.toLowerCase().includes(query.toLowerCase())
        );

        console.log(`✅ Found ${filtered.length} results for "${query}"`);
        setSearchResults(filtered);
      } catch (error) {
        console.error("❌ Search error:", error);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(localQuery.trim())}`;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Link href="/boutique" className="flex items-center gap-2 text-pink-600 hover:text-pink-700 mb-4">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Retour</span>
          </Link>
          
          <h1 className="font-serif text-3xl font-bold text-gray-900 mb-4">
            Résultats de recherche
          </h1>
          
          <form onSubmit={handleSearch} className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Continuer la recherche..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                className="h-12 rounded-full bg-white pl-12 pr-4 text-gray-900 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 border-0"
              />
            </div>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Search Info */}
        <div className="mb-8">
          <p className="text-gray-600">
            Résultats pour: <Badge variant="secondary" className="ml-2 text-base">"{query}"</Badge>
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-pink-100 mb-4">
                <Search className="h-6 w-6 text-pink-600 animate-pulse" />
              </div>
              <p className="text-muted-foreground">Recherche en cours...</p>
            </div>
          </div>
        )}

        {/* Results */}
        {!loading && searchResults.length > 0 && (
          <div>
            <p className="text-sm text-muted-foreground mb-6">
              {searchResults.length} résultat{searchResults.length > 1 ? "s" : ""} trouvé{searchResults.length > 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {searchResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {!loading && searchResults.length === 0 && query && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun résultat trouvé
            </h3>
            <p className="text-gray-600 mb-6 max-w-sm">
              Désolé, nous n'avons trouvé aucun produit correspondant à "<strong>{query}</strong>"
            </p>
            <Link href="/boutique">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600">
                Parcourir la boutique
              </Button>
            </Link>
          </div>
        )}

        {/* Empty State */}
        {!loading && !query && searchResults.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Entrez une recherche
            </h3>
            <p className="text-gray-600 mb-6">
              Cherchez un produit, une fleur ou un bouquet
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
