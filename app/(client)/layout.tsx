<<<<<<< HEAD
import React from "react"
import { CartProvider } from "@/lib/cart-context";
=======
import React from "react";
import { CartProvider } from "@/lib/cart-context";
import { FavoriteSyncProvider } from "@/components/client/favorite-sync-provider";
>>>>>>> c418e50 (Site web Fleuriste)
import { Header } from "@/components/client/header";
import { Footer } from "@/components/client/footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
<<<<<<< HEAD
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
=======
      <FavoriteSyncProvider />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
>>>>>>> c418e50 (Site web Fleuriste)
        <Footer />
      </div>
    </CartProvider>
  );
}
