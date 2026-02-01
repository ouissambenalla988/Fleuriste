"use client";

import Link from "next/link";
<<<<<<< HEAD
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
=======
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { useFavorites } from "@/hooks/use-favorites";
import { CartSidebar } from "@/components/client/cart-sidebar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Input } from "@/components/ui/input";
>>>>>>> c418e50 (Site web Fleuriste)
import {
  ShoppingCart,
  Menu,
  X,
  Flower2,
  Search,
  Heart,
<<<<<<< HEAD
} from "lucide-react";

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Boutique", href: "/boutique" },
  { name: "Categories", href: "/categories" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Flower2 className="h-6 w-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold text-foreground">
              Elmalhi
            </span>
            <span className="text-xs tracking-widest text-muted-foreground">
              FLEURS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
            <span className="sr-only">Rechercher</span>
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Heart className="h-5 w-5" />
            <span className="sr-only">Favoris</span>
          </Button>
          <Link href="/panier">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs">
                  {totalItems}
                </Badge>
              )}
              <span className="sr-only">Panier</span>
            </Button>
          </Link>

          {/* Mobile menu button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex items-center justify-between border-b pb-4">
                <Link
                  href="/"
                  className="flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                    <Flower2 className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="font-serif text-lg font-bold">
                    Elmalhi Fleurs
                  </span>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="mt-6 flex flex-col gap-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="mt-4 border-t pt-4">
                  <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full bg-transparent">
                      Espace Admin
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
=======
  Home,
  Store,
  Grid3X3,
  Briefcase,
  Phone,
  Plus,
} from "lucide-react";

const navigation = [
  { name: "Accueil", href: "/", icon: Home },
  { name: "Boutique", href: "/boutique", icon: Store },
  { name: "Categories", href: "/categories", icon: Grid3X3 },
  { name: "Services", href: "/services", icon: Briefcase },
  { name: "Contact", href: "/contact", icon: Phone },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [favoritesCount, setFavoritesCount] = useState(0);
  const { totalItems } = useCart();
  const { favorites, isMounted } = useFavorites();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowSearch(false);
    }
  };

  useEffect(() => {
    if (isMounted) {
      setFavoritesCount(favorites.length);
    }
  }, [favorites, isMounted]);

  // Sync favorites count on mount
  useEffect(() => {
    if (isMounted) {
      setFavoritesCount(favorites.length);
    }
  }, [favorites.length, isMounted]);

  // Listen for favorites updates from other listeners
  useEffect(() => {
    const handleFavoritesUpdated = () => {
      try {
        const savedFavorites = localStorage.getItem("favorites");
        if (savedFavorites) {
          const parsed = JSON.parse(savedFavorites);
          setFavoritesCount(Array.isArray(parsed) ? parsed.length : 0);
        } else {
          setFavoritesCount(0);
        }
      } catch {
        setFavoritesCount(0);
      }
    };

    window.addEventListener("favoritesUpdated", handleFavoritesUpdated);
    return () => window.removeEventListener("favoritesUpdated", handleFavoritesUpdated);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 shadow-md">
              <Flower2 className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-serif text-lg font-bold text-gray-900">Elmalhi Fleurs</span>
              <span className="text-xs text-gray-500">Fleurs & Bouquets</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-pink-600 flex items-center gap-2 group"
              >
                <item.icon className="h-4 w-4 group-hover:text-pink-600 transition-colors" />
                {item.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-10 w-10 text-gray-700 hover:bg-gray-100 transition"
              onClick={() => setShowSearch(!showSearch)}
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Rechercher</span>
            </Button>
            <Link href="/favoris">
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative h-10 w-10 text-gray-700 hover:bg-gray-100 transition"
              >
                <Heart className="h-5 w-5" />
                {favoritesCount > 0 && (
                  <Badge className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-red-500 text-white p-0 text-xs font-bold shadow-lg">
                    {favoritesCount}
                  </Badge>
                )}
                <span className="sr-only">Favoris</span>
              </Button>
            </Link>
            <CartSidebar />

            {/* Mobile menu button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-10 w-10 text-gray-700 hover:bg-gray-100 lg:hidden transition"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white flex flex-col">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500">
                      <Flower2 className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="font-serif text-base font-bold text-gray-900">Elmalhi</span>
                      <span className="text-xs text-gray-500">Fleurs</span>
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="h-5 w-5 text-gray-600" />
                  </Button>
                </div>
                <div className="mt-6 flex flex-1 flex-col gap-2 overflow-y-auto">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                        isActive(item.href)
                          ? "bg-gradient-to-r from-pink-50 to-purple-50 text-pink-600"
                          : "text-gray-700 hover:bg-gray-50 hover:text-pink-600"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <item.icon className={`h-5 w-5 ${isActive(item.href) ? "text-pink-600" : ""}`} />
                      {item.name}
                    </Link>
                  ))}
                  <div className="mt-4 border-t border-gray-200 pt-4 space-y-2">
                    <Link href="/favoris" onClick={() => setMobileMenuOpen(false)} className="block">
                      <Button variant="outline" className="w-full border-pink-600 text-pink-600 hover:bg-pink-50">
                        <Heart className="h-4 w-4 mr-2" />
                        Mes Favoris
                      </Button>
                    </Link>
                    <Link href="/admin/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90">
                        Espace Admin
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>

        {/* Mobile Search Bar */}
        {showSearch && (
          <div className="border-t border-gray-200 px-4 py-3 bg-gray-50">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Rechercher des fleurs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 rounded-full bg-white pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                autoFocus
              />
            </form>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation - Instagram Style */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 md:hidden">
        <div className="flex items-center justify-around px-2 py-3">
          {/* Home */}
          <Link
            href="/"
            className={`relative flex flex-col items-center justify-center transition-all duration-300 group`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 ${
              isActive("/") && pathname === "/"
                ? "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
                : "hover:bg-gray-100"
            }`}>
              <Home className={`h-6 w-6 transition-all duration-300 ${
                isActive("/") && pathname === "/" ? "text-white" : "text-gray-700"
              }`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-all duration-300 ${
              isActive("/") && pathname === "/" ? "text-pink-600" : "text-gray-600"
            }`}>Accueil</span>
          </Link>

          {/* Boutique */}
          <Link
            href="/boutique"
            className={`relative flex flex-col items-center justify-center transition-all duration-300 group`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 ${
              isActive("/boutique")
                ? "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
                : "hover:bg-gray-100"
            }`}>
              <Store className={`h-6 w-6 transition-all duration-300 ${
                isActive("/boutique") ? "text-white" : "text-gray-700"
              }`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-all duration-300 ${
              isActive("/boutique") ? "text-pink-600" : "text-gray-600"
            }`}>Boutique</span>
          </Link>

          {/* Categories */}
          <Link
            href="/categories"
            className={`relative flex flex-col items-center justify-center transition-all duration-300 group`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className={`p-2 rounded-lg transition-all duration-300 ${
              isActive("/categories")
                ? "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
                : "hover:bg-gray-100"
            }`}>
              <Grid3X3 className={`h-6 w-6 transition-all duration-300 ${
                isActive("/categories") ? "text-white" : "text-gray-700"
              }`} />
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-all duration-300 ${
              isActive("/categories") ? "text-pink-600" : "text-gray-600"
            }`}>Catégories</span>
          </Link>

          {/* Favoris */}
          <Link
            href="/favoris"
            className={`relative flex flex-col items-center justify-center transition-all duration-300 group`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className={`relative p-2 rounded-lg transition-all duration-300 ${
              isActive("/favoris")
                ? "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
                : "hover:bg-gray-100"
            }`}>
              <Heart className={`h-6 w-6 transition-all duration-300 ${
                isActive("/favoris") ? "text-white fill-white" : "text-gray-700"
              }`} />
              {favoritesCount > 0 && (
                <Badge className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-white p-0 text-[9px] font-bold shadow-md transition-all duration-300 ${
                  isActive("/favoris")
                    ? "bg-yellow-400 text-gray-900 scale-110"
                    : "bg-red-500 animate-pulse"
                }`}>
                  {favoritesCount}
                </Badge>
              )}
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-all duration-300 ${
              isActive("/favoris") ? "text-pink-600" : "text-gray-600"
            }`}>Favoris</span>
          </Link>

          {/* Panier */}
          <Link
            href="/panier"
            className={`relative flex flex-col items-center justify-center transition-all duration-300 group`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className={`relative p-2 rounded-lg transition-all duration-300 ${
              isActive("/panier")
                ? "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
                : "hover:bg-gray-100"
            }`}>
              <ShoppingCart className={`h-6 w-6 transition-all duration-300 ${
                isActive("/panier") ? "text-white" : "text-gray-700"
              }`} />
              {totalItems > 0 && (
                <Badge className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-white p-0 text-[9px] font-bold shadow-md transition-all duration-300 ${
                  isActive("/panier")
                    ? "bg-yellow-400 text-gray-900 scale-110"
                    : "bg-purple-600 animate-pulse"
                }`}>
                  {totalItems}
                </Badge>
              )}
            </div>
            <span className={`text-[10px] font-semibold mt-1 transition-all duration-300 ${
              isActive("/panier") ? "text-purple-600" : "text-gray-600"
            }`}>Panier</span>
          </Link>
        </div>
      </nav>
    </>
>>>>>>> c418e50 (Site web Fleuriste)
  );
}
