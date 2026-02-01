"use client";

import Link from "next/link";
<<<<<<< HEAD
import { useAdminStore } from "@/lib/admin-store";
=======
import { useEffect, useState } from "react";
import { useAdminStore } from "@/lib/admin-store";
import type { Order } from "@/lib/data";
>>>>>>> c418e50 (Site web Fleuriste)
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  FolderTree,
  ShoppingCart,
  Wrench,
  TrendingUp,
  Clock,
  DollarSign,
  ArrowRight,
} from "lucide-react";

export default function AdminDashboard() {
<<<<<<< HEAD
  const { products, categories, orders, services } = useAdminStore();

  const totalRevenue = orders.reduce((sum, order) => sum + order.total_amount, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
=======
  const { products, categories, services } = useAdminStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  const toNumber = (value: unknown) =>
    typeof value === "number" ? value : Number(value ?? 0);

  useEffect(() => {
    const fetchOrders = async () => {
      setOrdersLoading(true);
      setOrdersError(null);
      try {
        const res = await fetch("/api/orders", { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`Erreur serveur: ${res.status}`);
        }
        const data: Order[] = await res.json();
        setOrders(data);
      } catch (error) {
        setOrdersError(
          error instanceof Error
            ? error.message
            : "Impossible de charger les commandes"
        );
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + toNumber(order.total_amount),
    0
  );
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const unreadOrders = orders.filter((o) => !o.is_read).length;
>>>>>>> c418e50 (Site web Fleuriste)
  const activeProducts = products.filter((p) => p.active).length;

  const recentOrders = orders
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  const stats = [
    {
      name: "Produits",
      value: activeProducts,
      total: products.length,
      icon: Package,
      href: "/admin/produits",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      name: "Catégories",
      value: categories.length,
      icon: FolderTree,
      href: "/admin/categories",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      name: "Commandes",
      value: orders.length,
<<<<<<< HEAD
      subtext: `${pendingOrders} en attente`,
=======
      subtext: `${pendingOrders} en attente • ${unreadOrders} non lues`,
>>>>>>> c418e50 (Site web Fleuriste)
      icon: ShoppingCart,
      href: "/admin/commandes",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      name: "Services",
      value: services.length,
      icon: Wrench,
      href: "/admin/services",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="text-orange-500 border-orange-500">En attente</Badge>;
      case "confirmed":
        return <Badge variant="outline" className="text-blue-500 border-blue-500">Confirmée</Badge>;
      case "delivered":
        return <Badge variant="outline" className="text-green-500 border-green-500">Livrée</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Annulée</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Tableau de Bord
        </h1>
        <p className="mt-1 text-muted-foreground">
          Bienvenue dans votre espace administration
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.name} href={stat.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-center gap-4 p-6">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}
                >
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                    {stat.total && (
                      <span className="text-sm font-normal text-muted-foreground">
                        /{stat.total}
                      </span>
                    )}
                  </p>
                  {stat.subtext && (
                    <p className="text-xs text-muted-foreground">{stat.subtext}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Revenue & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Card */}
        <Card className="lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Chiffre d&apos;Affaires Total
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {totalRevenue.toFixed(2)} DH
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm text-green-500">
              <TrendingUp className="h-4 w-4" />
              <span>+12% ce mois</span>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Actions Rapides</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link href="/admin/produits?action=new">
              <Button className="gap-2">
                <Package className="h-4 w-4" />
                Nouveau Produit
              </Button>
            </Link>
            <Link href="/admin/categories?action=new">
              <Button variant="outline" className="gap-2 bg-transparent">
                <FolderTree className="h-4 w-4" />
                Nouvelle Catégorie
              </Button>
            </Link>
            <Link href="/admin/services?action=new">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Wrench className="h-4 w-4" />
                Nouveau Service
              </Button>
            </Link>
            <Link href="/admin/commandes">
              <Button variant="outline" className="gap-2 bg-transparent">
                <ShoppingCart className="h-4 w-4" />
                Voir Commandes
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Commandes Récentes
          </CardTitle>
          <Link href="/admin/commandes">
            <Button variant="ghost" size="sm" className="gap-1">
              Voir tout
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
<<<<<<< HEAD
          {recentOrders.length > 0 ? (
=======
          {ordersLoading ? (
            <p className="py-8 text-center text-muted-foreground">
              Chargement des commandes...
            </p>
          ) : ordersError ? (
            <p className="py-8 text-center text-destructive">{ordersError}</p>
          ) : recentOrders.length > 0 ? (
>>>>>>> c418e50 (Site web Fleuriste)
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">
                      {order.order_number}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {order.customer_name} - {order.delivery_city}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">
<<<<<<< HEAD
                      {order.total_amount.toFixed(2)} DH
=======
                      {toNumber(order.total_amount).toFixed(2)} DH
>>>>>>> c418e50 (Site web Fleuriste)
                    </p>
                    <div className="mt-1">{getStatusBadge(order.status)}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-muted-foreground">
              Aucune commande pour le moment
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
