import { DeliveryStatus } from "@prisma/client";

export interface SeedClient {
  email: string; // used as a stable key to link orders
  name: string;
  phone: string;
  address: string;
  createdAt: string;
}

export interface SeedOrder {
  clientEmail: string;
  items: string;
  totalAmount: number;
  deliveryStatus: DeliveryStatus;
  orderDate: string;
  deliveryDate?: string;
}

export const seedClients: SeedClient[] = [
  {
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, New York, NY 10001",
    createdAt: "2026-05-15",
  },
  {
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    phone: "+1 (555) 234-5678",
    address: "456 Oak Ave, Los Angeles, CA 90001",
    createdAt: "2026-05-18",
  },
  {
    name: "Michael Brown",
    email: "m.brown@example.com",
    phone: "+1 (555) 345-6789",
    address: "789 Pine Rd, Chicago, IL 60601",
    createdAt: "2026-05-20",
  },
  {
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "+1 (555) 456-7890",
    address: "321 Elm St, Houston, TX 77001",
    createdAt: "2026-05-22",
  },
];

export const seedOrders: SeedOrder[] = [
  {
    clientEmail: "john.smith@example.com",
    items: "Laptop, Mouse, Keyboard",
    totalAmount: 1299.99,
    deliveryStatus: DeliveryStatus.delivered,
    orderDate: "2026-05-25",
    deliveryDate: "2026-05-28",
  },
  {
    clientEmail: "sarah.j@example.com",
    items: "Office Chair, Desk Lamp",
    totalAmount: 459.5,
    deliveryStatus: DeliveryStatus.shipped,
    orderDate: "2026-05-27",
  },
  {
    clientEmail: "john.smith@example.com",
    items: "Monitor, HDMI Cable",
    totalAmount: 349.99,
    deliveryStatus: DeliveryStatus.processing,
    orderDate: "2026-05-28",
  },
  {
    clientEmail: "m.brown@example.com",
    items: "Printer, Paper Pack",
    totalAmount: 279.0,
    deliveryStatus: DeliveryStatus.pending,
    orderDate: "2026-05-30",
  },
  {
    clientEmail: "emily.davis@example.com",
    items: "Headphones, Webcam",
    totalAmount: 189.99,
    deliveryStatus: DeliveryStatus.shipped,
    orderDate: "2026-06-01",
  },
];
