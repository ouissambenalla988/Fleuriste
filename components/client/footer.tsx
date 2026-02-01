import Link from "next/link";
import { Flower2, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
<<<<<<< HEAD
    <footer className="bg-sidebar text-sidebar-foreground">
=======
    <footer className="bg-sidebar text-sidebar-foreground pt-12 md:pt-0 mb-20 md:mb-0">
>>>>>>> c418e50 (Site web Fleuriste)
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-primary">
                <Flower2 className="h-6 w-6 text-sidebar-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold">Elmalhi</span>
                <span className="text-xs tracking-widest opacity-70">
                  FLEURS
                </span>
              </div>
            </Link>
            <p className="text-sm opacity-80">
              Fleuriste artisanal passionné, nous créons des compositions
              florales uniques pour tous vos moments précieux.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">
              Liens Rapides
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/boutique" className="opacity-80 hover:opacity-100">
                  Boutique
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="opacity-80 hover:opacity-100"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/services" className="opacity-80 hover:opacity-100">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">
              Nos Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="opacity-80">Mariage et Événements</li>
              <li className="opacity-80">Décoration Florale</li>
              <li className="opacity-80">Livraison à Domicile</li>
              <li className="opacity-80">Abonnement Floral</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 opacity-70" />
                <span className="opacity-80">
                  123 Avenue Mohammed V, Casablanca, Maroc
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 opacity-70" />
                <span className="opacity-80">+212 5XX-XXXXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 opacity-70" />
                <span className="opacity-80">contact@elmalhifleurs.ma</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 flex-shrink-0 opacity-70" />
                <span className="opacity-80">Lun - Sam: 9h - 19h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-sidebar-border pt-8 text-center text-sm opacity-60">
          <p>
            &copy; {new Date().getFullYear()} Elmalhi Fleurs. Tous droits
            réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
