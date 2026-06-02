import type {
  Client,
  Order,
  DeliveryStatus,
  CreateClientInput,
  UpdateClientInput,
  CreateOrderInput,
  DashboardStats,
} from "../types";

const BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ??
  "http://localhost:3000/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) {
        message = Array.isArray(body.message)
          ? body.message.join(", ")
          : body.message;
      }
    } catch {
      /* ignore non-JSON error bodies */
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  // Clients
  listClients: () => request<Client[]>("/clients"),
  createClient: (data: CreateClientInput) =>
    request<Client>("/clients", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateClient: (id: string, data: UpdateClientInput) =>
    request<Client>(`/clients/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  deleteClient: (id: string) =>
    request<{ id: string }>(`/clients/${id}`, { method: "DELETE" }),

  // Orders
  listOrders: () => request<Order[]>("/orders"),
  createOrder: (data: CreateOrderInput) =>
    request<Order>("/orders", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateOrderStatus: (id: string, deliveryStatus: DeliveryStatus) =>
    request<Order>(`/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ deliveryStatus }),
    }),
  deleteOrder: (id: string) =>
    request<{ id: string }>(`/orders/${id}`, { method: "DELETE" }),

  // Dashboard
  dashboardStats: () => request<DashboardStats>("/dashboard/stats"),
};
