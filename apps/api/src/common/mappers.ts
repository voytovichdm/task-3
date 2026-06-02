import type { Client as PrismaClient, Order as PrismaOrder } from "@prisma/client";
import type { Client, Order } from "@com/shared";

const toDateOnly = (d: Date | null): string | undefined =>
  d ? d.toISOString().slice(0, 10) : undefined;

export const formatOrderNumber = (n: number): string =>
  `ORD-${String(n).padStart(3, "0")}`;

export function toClientDto(c: PrismaClient): Client {
  return {
    id: c.id,
    name: c.name,
    email: c.email,
    phone: c.phone,
    address: c.address,
    createdAt: toDateOnly(c.createdAt)!,
  };
}

type OrderWithClient = PrismaOrder & { client?: { name: string } | null };

export function toOrderDto(o: OrderWithClient): Order {
  return {
    id: o.id,
    orderNumber: formatOrderNumber(o.number),
    clientId: o.clientId,
    clientName: o.client?.name ?? "",
    items: o.items,
    totalAmount: o.totalAmount,
    deliveryStatus: o.deliveryStatus,
    orderDate: toDateOnly(o.orderDate)!,
    deliveryDate: toDateOnly(o.deliveryDate),
  };
}
