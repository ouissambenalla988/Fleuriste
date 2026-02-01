// Types based on MySQL schema
export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  icon: string;
}

export interface Product {
  id: number;
  category_id: number | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  old_price: number | null;
  image: string | null;
<<<<<<< HEAD
=======
  images?: string | null; // JSON array of image URLs for multiple images
>>>>>>> c418e50 (Site web Fleuriste)
  stock: number;
  featured: boolean;
  active: boolean;
}

export interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_city: string;
  delivery_date: string | null;
  delivery_time: string | null;
  message: string | null;
  card_message: string | null;
  total_amount: number;
<<<<<<< HEAD
=======
  is_read?: number | boolean | null;
>>>>>>> c418e50 (Site web Fleuriste)
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  created_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number | null;
  product_name: string;
  quantity: number;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Service {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
}

// Mock Categories
export const categories: Category[] = [
  {
    id: 7,
    name: "Bouquets",
    slug: "bouquets",
    description: "Nos magnifiques bouquets de fleurs fraîches",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400&h=400&fit=crop",
    icon: "fa-seedling"
  },
  {
    id: 8,
    name: "Roses",
    slug: "roses",
    description: "Collection de roses élégantes",
    image: "https://images.unsplash.com/photo-1518882605630-8eb771e15b07?w=400&h=400&fit=crop",
    icon: "fa-seedling"
  },
  {
    id: 9,
    name: "Plantes",
    slug: "plantes",
    description: "Plantes vertes et fleuries",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop",
    icon: "fa-seedling"
  },
  {
    id: 10,
    name: "Occasions Spéciales",
    slug: "occasions-speciales",
    description: "Pour tous vos événements",
    image: "https://images.unsplash.com/photo-1522057384400-681b421cfebc?w=400&h=400&fit=crop",
    icon: "fa-seedling"
  },
  {
    id: 11,
    name: "Compositions Florales",
    slug: "compositions-florales",
    description: "Arrangements artistiques",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=400&fit=crop",
    icon: "fa-seedling"
  },
  {
    id: 12,
    name: "Fleurs de Saison",
    slug: "saison",
    description: "Fleurs fraîches de saison",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop",
    icon: "fa-seedling"
  }
];

// Mock Products
export const products: Product[] = [
  {
    id: 18,
    category_id: 7,
    name: "Bouquet Harmonie",
    slug: "bouquet-harmonie",
    description: "Ce magnifique bouquet de fleurs est une véritable ode à la beauté et à la délicatesse. Composé de fleurs fraîches soigneusement sélectionnées, il mêle harmonieusement couleurs vives et tons doux.",
    price: 400,
    old_price: 450,
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&h=600&fit=crop",
    stock: 30,
    featured: true,
    active: true
  },
  {
    id: 20,
    category_id: 11,
    name: "Composition Élégance",
    slug: "composition-elegance",
    description: "Compositions florales artistiques alliant créativité et élégance.",
    price: 540,
    old_price: 600,
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&h=600&fit=crop",
    stock: 41,
    featured: true,
    active: true
  },
  {
    id: 25,
    category_id: 7,
    name: "Bouquet Rose Tendre",
    slug: "bouquet-rose-tendre",
    description: "La corolle est un tourbillon de pétales de soie, serrés les uns contre les autres en une spirale parfaite. Un dégradé délicat du rose pâle au rose vif.",
    price: 240,
    old_price: 300,
    image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&h=600&fit=crop",
    stock: 40,
    featured: false,
    active: true
  },
  {
    id: 26,
    category_id: 7,
    name: "Symphonie Florale",
    slug: "symphonie-florale",
    description: "Une symphonie de délicatesse et de force, de couleurs et de parfums, éphémère et pourtant éternellement fascinante.",
    price: 240,
    old_price: 300,
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&h=600&fit=crop",
    stock: 50,
    featured: false,
    active: true
  },
  {
    id: 27,
    category_id: 7,
    name: "Bouquet Conversation",
    slug: "bouquet-conversation",
    description: "Ce n'est pas un simple assemblage, mais une conversation harmonieuse de formes, de couleurs et de textures.",
    price: 300,
    old_price: 350,
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&h=600&fit=crop",
    stock: 10,
    featured: false,
    active: true
  },
  {
    id: 28,
    category_id: 7,
    name: "Hortensias Pastel",
    slug: "hortensias-pastel",
    description: "Ce magnifique bouquet se distingue par l'harmonie délicate de ses hortensias aux tons pastel : bleu ciel, lilas, violet doux et blanc nacré.",
    price: 300,
    old_price: 390,
    image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&h=600&fit=crop",
    stock: 30,
    featured: true,
    active: true
  },
  {
    id: 29,
    category_id: 7,
    name: "Fraîcheur Romantique",
    slug: "fraicheur-romantique",
    description: "Le magnifique bouquet se distingue par l'harmonie délicate de ses hortensias aux tons pastel, sublimée par un feuillage vert eucalyptus.",
    price: 340,
    old_price: 400,
    image: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=600&h=600&fit=crop",
    stock: 10,
    featured: false,
    active: true
  },
  {
    id: 30,
    category_id: 11,
    name: "Tendresse Florale",
    slug: "tendresse-florale",
    description: "Un bouquet délicat composé d'hortensias aux nuances pastel apaisantes, parfait pour exprimer des sentiments doux et profonds.",
    price: 340,
    old_price: 420,
    image: "https://images.unsplash.com/photo-1495231916356-a86217efff12?w=600&h=600&fit=crop",
    stock: 10,
    featured: false,
    active: true
  },
  {
    id: 31,
    category_id: 8,
    name: "Roses Raffinées",
    slug: "roses-raffinees",
    description: "Ce Rose raffiné associe des fleurs soigneusement sélectionnées dans une palette de couleurs fraîches et harmonieuses.",
    price: 320,
    old_price: 400,
    image: "https://images.unsplash.com/photo-1518882605630-8eb771e15b07?w=600&h=600&fit=crop",
    stock: 10,
    featured: true,
    active: true
  },
  {
    id: 32,
    category_id: 11,
    name: "Pureté Romantique",
    slug: "purete-romantique",
    description: "Ce bouquet incarne la pureté et le romantisme, idéal pour les mariages et les grandes occasions.",
    price: 330,
    old_price: 360,
    image: "https://images.unsplash.com/photo-1522057306606-8d84daf9a054?w=600&h=600&fit=crop",
    stock: 10,
    featured: false,
    active: true
  },
  {
    id: 35,
    category_id: 12,
    name: "Éclat de Saison",
    slug: "eclat-de-saison",
    description: "Bouquet de fleurs de saison fraîchement cueillies pour un maximum de fraîcheur.",
    price: 400,
    old_price: 450,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=600&fit=crop",
    stock: 10,
    featured: false,
    active: true
  },
  {
    id: 36,
    category_id: 10,
    name: "Célébration",
    slug: "celebration",
    description: "Bouquet parfait pour célébrer tous vos moments spéciaux avec élégance.",
    price: 350,
    old_price: 400,
    image: "https://images.unsplash.com/photo-1522057384400-681b421cfebc?w=600&h=600&fit=crop",
    stock: 10,
    featured: true,
    active: true
  }
];

// Mock Services
export const services: Service[] = [
  {
    id: 1,
    name: "Décoration Florale Vitrine",
    slug: "decoration-florale-vitrine",
    description: "Sublimez votre devanture de magasin avec nos créations florales sur mesure.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Mariage et Événement",
    slug: "mariage-et-evenement",
    description: "Des compositions florales exceptionnelles pour votre jour spécial.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Décoration Salle Anniversaire",
    slug: "decoration-salle-anniversaire",
    description: "Transformez votre espace en un lieu magique pour votre anniversaire.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Abonnement Floral",
    slug: "abonnement-floral",
    description: "Recevez régulièrement des fleurs fraîches chez vous ou au bureau.",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&h=400&fit=crop"
  },
  {
    id: 5,
    name: "Cadeaux d'Affaires",
    slug: "cadeaux-affaires",
    description: "Impressionnez vos partenaires avec des compositions florales professionnelles.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop"
  },
  {
    id: 6,
    name: "Livraison à Domicile",
    slug: "livraison-domicile",
    description: "Commander un bouquet de fleurs avec livraison rapide à domicile.",
    image: "https://images.unsplash.com/photo-1556909190-bba70f35c2cb?w=600&h=400&fit=crop"
  }
];

// Mock Orders
export const orders: Order[] = [
  {
    id: 16,
    order_number: "ALM-20260124-5C5A0C",
    customer_name: "ouissam benalla",
    customer_email: "ouissambenalla.ia@gmail.com",
    customer_phone: "0652428969",
    delivery_address: "298,Rue HASSAN 2",
    delivery_city: "OUTAT EL HAJJ",
    delivery_date: "2026-02-22",
    delivery_time: null,
    message: null,
    card_message: null,
    total_amount: 1050,
    status: "pending",
    created_at: "2026-01-24T16:12:21",
    items: [
      {
        id: 19,
        order_id: 16,
        product_id: 36,
        product_name: "Célébration",
        quantity: 3,
        price: 350
      }
    ]
  },
  {
    id: 17,
    order_number: "ALM-20260124-A3DC3E",
    customer_name: "ouissam benalla",
    customer_email: "ouissambenalla.ia@gmail.com",
    customer_phone: "0652428969",
    delivery_address: "298,Rue HASSAN 2",
    delivery_city: "OUTAT EL HAJJ",
    delivery_date: null,
    delivery_time: null,
    message: null,
    card_message: null,
    total_amount: 700,
    status: "pending",
    created_at: "2026-01-24T16:21:01",
    items: [
      {
        id: 20,
        order_id: 17,
        product_id: 36,
        product_name: "Célébration",
        quantity: 2,
        price: 350
      }
    ]
  }
];

// Helper functions
export function getProductsByCategory(categorySlug: string): Product[] {
  const category = categories.find(c => c.slug === categorySlug);
  if (!category) return [];
  return products.filter(p => p.category_id === category.id && p.active);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured && p.active);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}

export function generateOrderNumber(): string {
  const date = new Date();
  const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.random().toString(16).substring(2, 8).toUpperCase();
  return `ALM-${dateStr}-${random}`;
}
