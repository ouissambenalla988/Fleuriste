"use client";

import React from "react"

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
<<<<<<< HEAD
import { generateOrderNumber } from "@/lib/data";
=======
>>>>>>> c418e50 (Site web Fleuriste)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  CheckCircle,
  Loader2,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MessageSquare,
} from "lucide-react";

export default function CommandePage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
<<<<<<< HEAD
=======
  React.useEffect(() => {
    if (items.length === 0 && !isSuccess) {
      router.push("/panier");
    }
  }, [items.length, isSuccess, router]);
>>>>>>> c418e50 (Site web Fleuriste)
  const [orderNumber, setOrderNumber] = useState("");

  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    delivery_address: "",
    delivery_city: "",
    delivery_date: "",
    card_message: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const deliveryFee = totalPrice >= 500 ? 0 : 30;
  const finalTotal = totalPrice + deliveryFee;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customer_name.trim()) {
      newErrors.customer_name = "Le nom est requis";
    }
    if (!formData.customer_email.trim()) {
      newErrors.customer_email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customer_email)) {
      newErrors.customer_email = "Email invalide";
    }
    if (!formData.customer_phone.trim()) {
      newErrors.customer_phone = "Le téléphone est requis";
    }
    if (!formData.delivery_address.trim()) {
      newErrors.delivery_address = "L'adresse est requise";
    }
    if (!formData.delivery_city.trim()) {
      newErrors.delivery_city = "La ville est requise";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

<<<<<<< HEAD
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newOrderNumber = generateOrderNumber();
    setOrderNumber(newOrderNumber);
    setIsSuccess(true);
    clearCart();
    setIsSubmitting(false);
=======
    try {
      // Prepare order data
      const orderData = {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        delivery_address: formData.delivery_address,
        delivery_city: formData.delivery_city,
        delivery_date: formData.delivery_date || undefined,
        card_message: formData.card_message || undefined,
        message: formData.message || undefined,
        items: items.map((item) => ({
          product_id: item.product.id,
          product_name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
        })),
        total_price: totalPrice,
        delivery_fee: deliveryFee,
        final_total: finalTotal,
      };

      // Send order to API
      const response = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        let errorData: any = {};
        const contentType = response.headers.get("content-type");
        
        try {
          if (contentType?.includes("application/json")) {
            errorData = await response.json();
          } else {
            const text = await response.text();
            errorData = { rawText: text };
          }
        } catch (e) {
          errorData = { parseError: String(e) };
        }

        console.error("❌ API Error Response:", {
          status: response.status,
          statusText: response.statusText,
          contentType,
          error: errorData,
        });
        throw new Error(
          errorData.error || 
          errorData.details || 
          errorData.rawText ||
          `API Error: ${response.status} ${response.statusText}`
        );
      }

      const result = await response.json();
      setOrderNumber(result.orderNumber);
      setIsSuccess(true);
      clearCart();
    } catch (error) {
      console.error("❌ Error submitting order:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to submit order. Please try again.";
      setErrors({ submit: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
>>>>>>> c418e50 (Site web Fleuriste)
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

<<<<<<< HEAD
  if (items.length === 0 && !isSuccess) {
    router.push("/panier");
=======

  if (items.length === 0 && !isSuccess) {
>>>>>>> c418e50 (Site web Fleuriste)
    return null;
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-2xl px-4 py-16 lg:px-8">
          <Card className="text-center">
            <CardHeader className="pb-4">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="font-serif text-2xl">
                Commande Confirmée!
              </CardTitle>
              <CardDescription>
                Merci pour votre commande. Nous vous contacterons bientôt.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm text-muted-foreground">
                  Numéro de commande
                </p>
                <p className="font-mono text-lg font-semibold text-primary">
                  {orderNumber}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Un email de confirmation a été envoyé à {formData.customer_email}
              </p>
<<<<<<< HEAD
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
=======
              <div className="rounded-lg bg-blue-50 p-4 text-center">
                <p className="text-sm text-blue-800">
                  💡 Vous pouvez suivre votre commande à tout moment avec le numéro ci-dessus
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Link href={`/suivi-commande?orderNumber=${orderNumber}&email=${formData.customer_email}`} className="w-full">
                <Button className="w-full bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 hover:opacity-90">
                  Suivre ma Commande
                </Button>
              </Link>
>>>>>>> c418e50 (Site web Fleuriste)
              <Link href="/boutique" className="w-full">
                <Button className="w-full">Continuer vos achats</Button>
              </Link>
              <Link href="/" className="w-full">
                <Button variant="outline" className="w-full bg-transparent">
                  Retour à l&apos;accueil
                </Button>
              </Link>
            </CardFooter>
          </Card>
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
            href="/panier"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au panier
          </Link>
          <h1 className="font-serif text-4xl font-bold text-foreground">
            Finaliser la Commande
          </h1>
          <p className="mt-2 text-muted-foreground">
            Remplissez vos informations de livraison
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Form */}
            <div className="space-y-6 lg:col-span-2">
<<<<<<< HEAD
=======
              {/* Error Message */}
              {errors.submit && (
                <div className="rounded-lg bg-destructive/10 p-4 text-destructive">
                  <p className="font-semibold">Erreur lors de la création de la commande:</p>
                  <p className="text-sm mt-1">{errors.submit}</p>
                </div>
              )}

>>>>>>> c418e50 (Site web Fleuriste)
              {/* Personal Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Informations Personnelles
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="customer_name">Nom complet *</Label>
                    <Input
                      id="customer_name"
                      name="customer_name"
                      value={formData.customer_name}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className={errors.customer_name ? "border-destructive" : ""}
                    />
                    {errors.customer_name && (
                      <p className="text-xs text-destructive">
                        {errors.customer_name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customer_email">Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="customer_email"
                        name="customer_email"
                        type="email"
                        value={formData.customer_email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                        className={`pl-10 ${
                          errors.customer_email ? "border-destructive" : ""
                        }`}
                      />
                    </div>
                    {errors.customer_email && (
                      <p className="text-xs text-destructive">
                        {errors.customer_email}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="customer_phone">Téléphone *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="customer_phone"
                        name="customer_phone"
                        type="tel"
                        value={formData.customer_phone}
                        onChange={handleChange}
                        placeholder="06XXXXXXXX"
                        className={`pl-10 ${
                          errors.customer_phone ? "border-destructive" : ""
                        }`}
                      />
                    </div>
                    {errors.customer_phone && (
                      <p className="text-xs text-destructive">
                        {errors.customer_phone}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Adresse de Livraison
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="delivery_address">Adresse complète *</Label>
                    <Textarea
                      id="delivery_address"
                      name="delivery_address"
                      value={formData.delivery_address}
                      onChange={handleChange}
                      placeholder="Numéro, rue, appartement..."
                      rows={3}
                      className={
                        errors.delivery_address ? "border-destructive" : ""
                      }
                    />
                    {errors.delivery_address && (
                      <p className="text-xs text-destructive">
                        {errors.delivery_address}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="delivery_city">Ville *</Label>
                    <Input
                      id="delivery_city"
                      name="delivery_city"
                      value={formData.delivery_city}
                      onChange={handleChange}
                      placeholder="Votre ville"
                      className={errors.delivery_city ? "border-destructive" : ""}
                    />
                    {errors.delivery_city && (
                      <p className="text-xs text-destructive">
                        {errors.delivery_city}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="delivery_date">Date de livraison souhaitée</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="delivery_date"
                        name="delivery_date"
                        type="date"
                        value={formData.delivery_date}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Message */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    Message (optionnel)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="card_message">
                      Message à inclure sur la carte
                    </Label>
                    <Textarea
                      id="card_message"
                      name="card_message"
                      value={formData.card_message}
                      onChange={handleChange}
                      placeholder="Votre message personnel pour le destinataire..."
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Instructions de livraison</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Instructions spéciales pour la livraison..."
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Récapitulatif</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Items */}
                  <div className="max-h-60 space-y-3 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-3">
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={item.product.image || "/placeholder.svg"}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Qté: {item.quantity}
                          </p>
                          <p className="text-sm font-semibold text-primary">
                            {(item.product.price * item.quantity).toFixed(2)} DH
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sous-total</span>
                      <span>{totalPrice.toFixed(2)} DH</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Livraison</span>
                      <span>
                        {deliveryFee === 0 ? (
                          <span className="text-green-600">Gratuite</span>
                        ) : (
                          `${deliveryFee.toFixed(2)} DH`
                        )}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="text-lg text-primary">
                      {finalTotal.toFixed(2)} DH
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Traitement...
                      </>
                    ) : (
                      "Confirmer la Commande"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
