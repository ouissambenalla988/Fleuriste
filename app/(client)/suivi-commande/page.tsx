"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Search,
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Helper function to convert value to number
const toNumber = (value: any): number => {
  if (typeof value === "string") return parseFloat(value) || 0;
  if (typeof value === "number") return value;
  return 0;
};

interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  created_at: string;
}

interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_city: string;
  delivery_date?: string;
  total_price: number;
  delivery_fee: number;
  final_total: number;
  status: string;
  created_at: string;
  updated_at: string;
}

const statusConfig = {
  pending: {
    icon: Clock,
    label: "En attente",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    description: "Votre commande est en cours de traitement",
  },
  confirmed: {
    icon: CheckCircle,
    label: "Confirmée",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    description: "Votre commande a été confirmée",
  },
  shipped: {
    icon: Truck,
    label: "Expédiée",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    description: "Votre commande est en livraison",
  },
  delivered: {
    icon: Package,
    label: "Livrée",
    color: "text-green-600",
    bgColor: "bg-green-50",
    description: "Votre commande a été livrée",
  },
  cancelled: {
    icon: AlertCircle,
    label: "Annulée",
    color: "text-red-600",
    bgColor: "bg-red-50",
    description: "Votre commande a été annulée",
  },
};

export default function TrackOrderPage() {
  const router = useRouter();
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!orderNumber || !email) {
      setError("Veuillez entrer le numéro de commande et l'email");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/orders/track?orderNumber=${encodeURIComponent(orderNumber)}&email=${encodeURIComponent(email)}`
      );

      if (!response.ok) {
        throw new Error("Commande non trouvée");
      }

      const data = await response.json();
      setOrder(data.order);
      setItems(data.items);
    } catch (err) {
      setError("Impossible de trouver votre commande. Vérifiez vos informations.");
      setOrder(null);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  if (order) {
    const config = getStatusConfig(order.status);
    const StatusIcon = config.icon;

    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-12">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à l'accueil
            </Link>
            <h1 className="font-serif text-4xl font-bold text-foreground">
              Suivi de Commande
            </h1>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
          {/* Status Card */}
          <Card className={`mb-8 border-2 ${config.bgColor}`}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className={`rounded-full ${config.bgColor} p-4`}>
                  <StatusIcon className={`h-8 w-8 ${config.color}`} />
                </div>
                <div>
                  <p className={`text-lg font-semibold ${config.color}`}>
                    {config.label}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {config.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Order Details */}
            <div className="space-y-6 lg:col-span-2">
              {/* Order Number & Date */}
              <Card>
                <CardHeader>
                  <CardTitle>Informations de Commande</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Numéro de commande
                      </p>
                      <p className="font-mono text-lg font-semibold text-primary">
                        {order.order_number}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Date de commande
                      </p>
                      <p className="font-semibold">
                        {new Date(order.created_at).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Informations Client</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Email</p>
                      <p className="text-sm">{order.customer_email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Téléphone</p>
                      <p className="text-sm">{order.customer_phone}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Adresse de Livraison
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="font-semibold">{order.customer_name}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.delivery_address}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {order.delivery_city}
                  </p>
                  {order.delivery_date && (
                    <div className="mt-4 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <p className="text-sm">
                        <span className="font-medium">Date prévue:</span>{" "}
                        {new Date(order.delivery_date).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Articles Commandés</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {items.map((item, index) => {
                      const price = toNumber(item.price);
                      const quantity = toNumber(item.quantity);
                      return (
                        <div key={item.id}>
                          <div className="flex justify-between py-2">
                            <span className="text-sm font-medium">
                              Produit {index + 1}
                            </span>
                            <span className="text-sm font-semibold text-primary">
                              {(price * quantity).toFixed(2)} DH
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Quantité: {quantity} × {price.toFixed(2)} DH
                          </p>
                          {index < items.length - 1 && <Separator className="mt-4" />}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Summary Sidebar */}
            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-lg">Résumé</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sous-total</span>
                      <span>{toNumber(order.total_price).toFixed(2)} DH</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Livraison</span>
                      <span>
                        {toNumber(order.delivery_fee) === 0 ? (
                          <span className="text-green-600">Gratuite</span>
                        ) : (
                          `${toNumber(order.delivery_fee).toFixed(2)} DH`
                        )}
                      </span>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total TTC</span>
                    <span className="text-lg text-primary">
                      {toNumber(order.final_total).toFixed(2)} DH
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setOrder(null);
                setItems([]);
                setOrderNumber("");
                setEmail("");
              }}
            >
              Suivre une autre commande
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
          <h1 className="font-serif text-4xl font-bold text-foreground">
            Suivi de Commande
          </h1>
          <p className="mt-2 text-muted-foreground">
            Entrez vos informations pour suivre votre commande
          </p>
        </div>
      </div>

      {/* Search Form */}
      <div className="mx-auto max-w-2xl px-4 py-12 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              Suivi de Commande
            </CardTitle>
            <CardDescription>
              Entrez le numéro de votre commande et votre email
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="orderNumber">
                  Numéro de commande *
                </Label>
                <Input
                  id="orderNumber"
                  placeholder="ex: ALM-20240101-ABC123"
                  value={orderNumber}
                  onChange={(e) => {
                    setOrderNumber(e.target.value);
                    setError("");
                  }}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground">
                  Vérifiez votre email de confirmation
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground">
                  L'email utilisé lors de la commande
                </p>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3">
                  <AlertCircle className="h-4 w-4 text-destructive" />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Recherche..." : "Rechercher ma Commande"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-base">Besoin d'aide ?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>
              <span className="font-medium">Pas de numéro de commande ?</span>
              <br />
              Vérifiez votre email de confirmation. Le numéro commence par "ALM-".
            </p>
            <Separator />
            <p>
              <span className="font-medium">Commande non trouvée ?</span>
              <br />
              Assurez-vous que le numéro et l'email sont corrects. Contactez-nous si le problème persiste.
            </p>
            <Separator />
            <p>
              <span className="font-medium">Contactez-nous</span>
              <br />
              Email: <a href="mailto:contact@fleurs.com" className="text-primary hover:underline">contact@fleurs.com</a>
              <br />
              Téléphone: <a href="tel:+212612345678" className="text-primary hover:underline">+212 6 12 34 56 78</a>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
