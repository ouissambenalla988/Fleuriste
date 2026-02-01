"use client";

<<<<<<< HEAD
import { useState } from "react";
import { useAdminStore } from "@/lib/admin-store";
=======
import { useEffect, useState } from "react";
>>>>>>> c418e50 (Site web Fleuriste)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  Eye,
  Trash2,
  ShoppingCart,
  User,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Package,
} from "lucide-react";
import type { Order } from "@/lib/data";

export default function OrdersPage() {
<<<<<<< HEAD
  const { orders, updateOrderStatus, deleteOrder } = useAdminStore();
=======
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
>>>>>>> c418e50 (Site web Fleuriste)
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

<<<<<<< HEAD
=======
  const toNumber = (value: unknown) =>
    typeof value === "number" ? value : Number(value ?? 0);

  const isUnread = (order: Order) => !order.is_read;

  const fetchOrders = async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/orders", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`Erreur serveur: ${res.status}`);
      }
      const data: Order[] = await res.json();
      setOrders(data);
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Impossible de charger les commandes"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

>>>>>>> c418e50 (Site web Fleuriste)
  const filteredOrders = orders
    .filter((order) => {
      const matchesSearch =
        order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer_email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        filterStatus === "all" || order.status === filterStatus;
      return matchesSearch && matchesStatus;
    })
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

<<<<<<< HEAD
  const handleDelete = (id: number) => {
    deleteOrder(id);
    setDeleteConfirm(null);
=======
  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/orders?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error(`Erreur suppression: ${res.status}`);
      }
      setOrders((prev) => prev.filter((o) => o.id !== id));
      setDeleteConfirm(null);
      if (selectedOrder?.id === id) setSelectedOrder(null);
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Suppression impossible"
      );
    }
  };

  const handleMarkRead = async (id: number, read = true) => {
    try {
      const res = await fetch("/api/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, is_read: read }),
      });
      if (!res.ok) {
        throw new Error(`Erreur mise à jour: ${res.status}`);
      }
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, is_read: read } : o))
      );
      if (selectedOrder?.id === id) {
        setSelectedOrder({ ...selectedOrder, is_read: read });
      }
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Mise à jour de lecture impossible"
      );
    }
  };

  const handleStatusUpdate = async (id: number, status: Order["status"]) => {
    try {
      const res = await fetch("/api/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) {
        throw new Error(`Erreur mise à jour: ${res.status}`);
      }
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Mise à jour du statut impossible"
      );
    }
>>>>>>> c418e50 (Site web Fleuriste)
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="outline" className="border-orange-500 text-orange-500">
            En attente
          </Badge>
        );
      case "confirmed":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            Confirmée
          </Badge>
        );
      case "delivered":
        return (
          <Badge variant="outline" className="border-green-500 text-green-500">
            Livrée
          </Badge>
        );
      case "cancelled":
        return <Badge variant="destructive">Annulée</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const statusOptions = [
    { value: "pending", label: "En attente" },
    { value: "confirmed", label: "Confirmée" },
    { value: "delivered", label: "Livrée" },
    { value: "cancelled", label: "Annulée" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Commandes
        </h1>
        <p className="text-muted-foreground">
          Gérez et suivez toutes les commandes
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total",
            value: orders.length,
            color: "text-foreground",
          },
          {
<<<<<<< HEAD
=======
            label: "Non lues",
            value: orders.filter((o) => isUnread(o)).length,
            color: "text-red-500",
          },
          {
>>>>>>> c418e50 (Site web Fleuriste)
            label: "En attente",
            value: orders.filter((o) => o.status === "pending").length,
            color: "text-orange-500",
          },
          {
            label: "Confirmées",
            value: orders.filter((o) => o.status === "confirmed").length,
            color: "text-blue-500",
          },
          {
            label: "Livrées",
            value: orders.filter((o) => o.status === "delivered").length,
            color: "text-green-500",
          },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher une commande..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              {statusOptions.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Commande</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
<<<<<<< HEAD
                {filteredOrders.length > 0 ? (
=======
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="py-12 text-center">
                      <p className="text-muted-foreground">
                        Chargement des commandes...
                      </p>
                    </TableCell>
                  </TableRow>
                ) : loadError ? (
                  <TableRow>
                    <TableCell colSpan={6} className="py-12 text-center">
                      <p className="text-destructive">{loadError}</p>
                    </TableCell>
                  </TableRow>
                ) : filteredOrders.length > 0 ? (
>>>>>>> c418e50 (Site web Fleuriste)
                  filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <p className="font-mono font-medium">
                          {order.order_number}
                        </p>
<<<<<<< HEAD
=======
                        {isUnread(order) && (
                          <Badge className="mt-1" variant="secondary">
                            Non lue
                          </Badge>
                        )}
>>>>>>> c418e50 (Site web Fleuriste)
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{order.customer_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {order.delivery_city}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">
                          {new Date(order.created_at).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p className="font-semibold text-primary">
<<<<<<< HEAD
                          {order.total_amount.toFixed(2)} DH
=======
                          {toNumber(order.total_amount).toFixed(2)} DH
>>>>>>> c418e50 (Site web Fleuriste)
                        </p>
                      </TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
<<<<<<< HEAD
                            onClick={() => setSelectedOrder(order)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
=======
                            onClick={() => {
                              setSelectedOrder(order);
                              if (isUnread(order)) {
                                handleMarkRead(order.id, true);
                              }
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {isUnread(order) && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleMarkRead(order.id, true)}
                              title="Marquer comme lue"
                            >
                              <Mail className="h-4 w-4" />
                            </Button>
                          )}
>>>>>>> c418e50 (Site web Fleuriste)
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteConfirm(order.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="py-12 text-center">
                      <ShoppingCart className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-muted-foreground">
                        Aucune commande trouvée
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Order Details Dialog */}
      <Dialog
        open={!!selectedOrder}
        onOpenChange={() => setSelectedOrder(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Commande {selectedOrder.order_number}
                </DialogTitle>
                <DialogDescription>
                  Créée le{" "}
                  {new Date(selectedOrder.created_at).toLocaleDateString(
                    "fr-FR",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Status */}
                <div className="flex items-center justify-between rounded-lg bg-muted p-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Statut actuel</p>
                    <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                  </div>
                  <Select
                    value={selectedOrder.status}
                    onValueChange={(value: Order["status"]) => {
<<<<<<< HEAD
                      updateOrderStatus(selectedOrder.id, value);
=======
                      handleStatusUpdate(selectedOrder.id, value);
>>>>>>> c418e50 (Site web Fleuriste)
                      setSelectedOrder({ ...selectedOrder, status: value });
                    }}
                  >
                    <SelectTrigger className="w-[160px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Customer Info */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <User className="h-4 w-4" />
                      Informations Client
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedOrder.customer_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedOrder.customer_email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedOrder.customer_phone}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Delivery Info */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <MapPin className="h-4 w-4" />
                      Livraison
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Adresse</p>
                      <p>{selectedOrder.delivery_address}</p>
                      <p>{selectedOrder.delivery_city}</p>
                    </div>
                    {selectedOrder.delivery_date && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>
                          Date souhaitée:{" "}
                          {new Date(selectedOrder.delivery_date).toLocaleDateString(
                            "fr-FR"
                          )}
                        </span>
                      </div>
                    )}
                    {selectedOrder.card_message && (
                      <div>
                        <p className="text-muted-foreground">Message carte</p>
                        <p className="italic">{`"${selectedOrder.card_message}"`}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Order Items */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Package className="h-4 w-4" />
                      Articles
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedOrder.items && selectedOrder.items.length > 0 ? (
                      <div className="space-y-3">
                        {selectedOrder.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between"
                          >
                            <div>
                              <p className="font-medium">{item.product_name}</p>
                              <p className="text-sm text-muted-foreground">
<<<<<<< HEAD
                                Qté: {item.quantity} x {item.price.toFixed(2)} DH
                              </p>
                            </div>
                            <p className="font-semibold">
                              {(item.quantity * item.price).toFixed(2)} DH
=======
                                Qté: {item.quantity} x {toNumber(item.price).toFixed(2)} DH
                              </p>
                            </div>
                            <p className="font-semibold">
                              {(item.quantity * toNumber(item.price)).toFixed(2)} DH
>>>>>>> c418e50 (Site web Fleuriste)
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Aucun article détaillé
                      </p>
                    )}
                    <Separator className="my-4" />
                    <div className="flex items-center justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-lg text-primary">
<<<<<<< HEAD
                        {selectedOrder.total_amount.toFixed(2)} DH
=======
                        {toNumber(selectedOrder.total_amount).toFixed(2)} DH
>>>>>>> c418e50 (Site web Fleuriste)
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <DialogFooter>
<<<<<<< HEAD
=======
                {isUnread(selectedOrder) && (
                  <Button
                    onClick={() => handleMarkRead(selectedOrder.id, true)}
                  >
                    Marquer comme lue
                  </Button>
                )}
>>>>>>> c418e50 (Site web Fleuriste)
                <Button
                  variant="outline"
                  onClick={() => setSelectedOrder(null)}
                  className="bg-transparent"
                >
                  Fermer
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer cette commande ? Cette action est
              irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              className="bg-transparent"
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
