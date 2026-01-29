import { create } from "zustand";
import type { Product, Category, Order, Service } from "./data";
import { products as initialProducts, categories as initialCategories, orders as initialOrders, services as initialServices } from "./data";

interface AdminState {
  products: Product[];
  categories: Category[];
  orders: Order[];
  services: Service[];
  
  // Products
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  
  // Categories
  addCategory: (category: Omit<Category, "id">) => void;
  updateCategory: (id: number, category: Partial<Category>) => void;
  deleteCategory: (id: number) => void;
  
  // Orders
  updateOrderStatus: (id: number, status: Order["status"]) => void;
  deleteOrder: (id: number) => void;
  
  // Services
  addService: (service: Omit<Service, "id">) => void;
  updateService: (id: number, service: Partial<Service>) => void;
  deleteService: (id: number) => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  products: initialProducts,
  categories: initialCategories,
  orders: initialOrders,
  services: initialServices,

  // Products
  addProduct: (product) =>
    set((state) => ({
      products: [
        ...state.products,
        { ...product, id: Math.max(...state.products.map((p) => p.id)) + 1 },
      ],
    })),

  updateProduct: (id, product) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...product } : p
      ),
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),

  // Categories
  addCategory: (category) =>
    set((state) => ({
      categories: [
        ...state.categories,
        { ...category, id: Math.max(...state.categories.map((c) => c.id)) + 1 },
      ],
    })),

  updateCategory: (id, category) =>
    set((state) => ({
      categories: state.categories.map((c) =>
        c.id === id ? { ...c, ...category } : c
      ),
    })),

  deleteCategory: (id) =>
    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    })),

  // Orders
  updateOrderStatus: (id, status) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id ? { ...o, status } : o
      ),
    })),

  deleteOrder: (id) =>
    set((state) => ({
      orders: state.orders.filter((o) => o.id !== id),
    })),

  // Services
  addService: (service) =>
    set((state) => ({
      services: [
        ...state.services,
        { ...service, id: Math.max(...state.services.map((s) => s.id)) + 1 },
      ],
    })),

  updateService: (id, service) =>
    set((state) => ({
      services: state.services.map((s) =>
        s.id === id ? { ...s, ...service } : s
      ),
    })),

  deleteService: (id) =>
    set((state) => ({
      services: state.services.filter((s) => s.id !== id),
    })),
}));
