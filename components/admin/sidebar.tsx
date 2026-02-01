"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Flower2,
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Wrench,
  LogOut,
  Menu,
  X,
<<<<<<< HEAD
} from "lucide-react";
import { useState } from "react";
=======
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
>>>>>>> c418e50 (Site web Fleuriste)

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Produits", href: "/admin/produits", icon: Package },
  { name: "Catégories", href: "/admin/categories", icon: FolderTree },
  { name: "Commandes", href: "/admin/commandes", icon: ShoppingCart },
  { name: "Services", href: "/admin/services", icon: Wrench },
];

<<<<<<< HEAD
export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

=======
export function AdminSidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const { logout } = useAuth();

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    onResize();
    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const res = await fetch("/api/orders", { cache: "no-store" });
        if (!res.ok) return;
        const orders: Array<{ is_read?: number | boolean | null }> =
          await res.json();
        const count = orders.filter((o) => !o.is_read).length;
        setUnreadCount(count);
      } catch {
        // ignore sidebar errors
      }
    };

    fetchUnread();
  }, []);
>>>>>>> c418e50 (Site web Fleuriste)
  return (
    <>
      {/* Mobile toggle */}
      <Button
        variant="ghost"
        size="icon"
<<<<<<< HEAD
        className="fixed left-4 top-4 z-50 lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
=======
        className="fixed left-4 top-4 z-50"
        onClick={() => (isDesktop ? onToggle() : setMobileOpen(!mobileOpen))}
      >
        {isDesktop ? (
          collapsed ? (
            <ChevronsRight className="h-6 w-6" />
          ) : (
            <ChevronsLeft className="h-6 w-6" />
          )
        ) : mobileOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
>>>>>>> c418e50 (Site web Fleuriste)
      </Button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
<<<<<<< HEAD
          "fixed inset-y-0 left-0 z-40 w-64 transform bg-sidebar text-sidebar-foreground transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
=======
          "fixed inset-y-0 left-0 z-40 transform bg-sidebar text-sidebar-foreground transition-all lg:translate-x-0",
          collapsed ? "lg:w-16" : "lg:w-64",
          mobileOpen ? "w-64 translate-x-0" : "-translate-x-full lg:translate-x-0"
>>>>>>> c418e50 (Site web Fleuriste)
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
<<<<<<< HEAD
          <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-primary">
              <Flower2 className="h-4 w-4 text-sidebar-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold">Elmalhi</span>
              <span className="text-xs tracking-wider opacity-70">
                Administration
              </span>
            </div>
=======
          <div className={cn(
            "flex h-16 items-center gap-2 border-b border-sidebar-border",
            collapsed ? "px-3" : "px-6"
          )}>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-primary">
              <Flower2 className="h-4 w-4 text-sidebar-primary-foreground" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold">Elmalhi</span>
                <span className="text-xs tracking-wider opacity-70">
                  Administration
                </span>
              </div>
            )}
>>>>>>> c418e50 (Site web Fleuriste)
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
<<<<<<< HEAD
                  {item.name}
=======
                  {!collapsed && item.name}
                  {item.href === "/admin/commandes" && unreadCount > 0 && (
                    <span className={cn(
                      "rounded-full bg-destructive px-2 py-0.5 text-xs text-destructive-foreground",
                      collapsed ? "ml-0" : "ml-auto"
                    )}>
                      {unreadCount}
                    </span>
                  )}
>>>>>>> c418e50 (Site web Fleuriste)
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
<<<<<<< HEAD
          <div className="border-t border-sidebar-border p-4">
            <Link href="/">
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              >
                <LogOut className="h-5 w-5" />
                Retour au site
=======
          <div className="border-t border-sidebar-border p-4 flex flex-col gap-2">
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                collapsed && "justify-center"
              )}
              onClick={logout}
            >
              <LogOut className="h-5 w-5" />
              {!collapsed && "Déconnexion"}
            </Button>
            <Link href="/">
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                  collapsed && "justify-center"
                )}
              >
                <Flower2 className="h-5 w-5" />
                {!collapsed && "Retour au site"}
>>>>>>> c418e50 (Site web Fleuriste)
              </Button>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
