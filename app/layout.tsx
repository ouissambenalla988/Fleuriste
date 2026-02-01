import React from "react"
<<<<<<< HEAD
=======
import { AuthProvider } from "@/lib/auth-context";
import { CartProvider } from "@/lib/cart-context";
>>>>>>> c418e50 (Site web Fleuriste)
import type { Metadata } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const lato = Lato({ weight: ["300", "400", "700"], subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: 'Elmalhi Fleurs - Fleuriste Artisanal',
  description: 'Bouquets de fleurs fraîches, compositions florales et services de décoration pour tous vos événements. Livraison à domicile.',
  generator: 'v0.app',
  keywords: ['fleuriste', 'bouquets', 'fleurs', 'mariage', 'décoration florale', 'livraison'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${lato.variable} font-sans antialiased`}>
<<<<<<< HEAD
        {children}
=======
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
>>>>>>> c418e50 (Site web Fleuriste)
        <Analytics />
      </body>
    </html>
  )
}
