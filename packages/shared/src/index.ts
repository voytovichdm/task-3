export type DeliveryStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export const DELIVERY_STATUSES: DeliveryStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
}

export interface Order {
  id: string;
  /** Human-readable order number, e.g. "ORD-001" */
  orderNumber: string;
  clientId: string;
  clientName: string;
  items: string;
  totalAmount: number;
  deliveryStatus: DeliveryStatus;
  orderDate: string;
  deliveryDate?: string;
}

/** Payloads shared between client and server */
export type CreateClientInput = Omit<Client, "id" | "createdAt">;
export type UpdateClientInput = Partial<CreateClientInput>;

export interface CreateOrderInput {
  clientId: string;
  items: string;
  totalAmount: number;
  deliveryStatus?: DeliveryStatus;
}

export interface DashboardStats {
  totalClients: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
}
