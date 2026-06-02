import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Client, Order, DeliveryStatus, CreateOrderInput } from "../types";
import { api } from "../lib/api";

interface DataContextType {
  clients: Client[];
  orders: Order[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  addClient: (client: Omit<Client, "id" | "createdAt">) => Promise<void>;
  updateClient: (id: string, client: Partial<Client>) => Promise<void>;
  deleteClient: (id: string) => Promise<void>;
  addOrder: (order: CreateOrderInput) => Promise<void>;
  updateOrderStatus: (id: string, status: DeliveryStatus) => Promise<void>;
  deleteOrder: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [clientsData, ordersData] = await Promise.all([
        api.listClients(),
        api.listOrders(),
      ]);
      setClients(clientsData);
      setOrders(ordersData);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const addClient = async (clientData: Omit<Client, "id" | "createdAt">) => {
    const created = await api.createClient(clientData);
    setClients((prev) => [...prev, created]);
  };

  const updateClient = async (id: string, clientData: Partial<Client>) => {
    const { id: _omitId, createdAt: _omitCreatedAt, ...rest } = clientData;
    const updated = await api.updateClient(id, rest);
    setClients((prev) => prev.map((c) => (c.id === id ? updated : c)));
  };

  const deleteClient = async (id: string) => {
    await api.deleteClient(id);
    setClients((prev) => prev.filter((c) => c.id !== id));
    // Orders are cascade-deleted on the server; drop them locally too.
    setOrders((prev) => prev.filter((o) => o.clientId !== id));
  };

  const addOrder = async (orderData: CreateOrderInput) => {
    const created = await api.createOrder(orderData);
    setOrders((prev) => [...prev, created]);
  };

  const updateOrderStatus = async (id: string, status: DeliveryStatus) => {
    const updated = await api.updateOrderStatus(id, status);
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
  };

  const deleteOrder = async (id: string) => {
    await api.deleteOrder(id);
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        clients,
        orders,
        loading,
        error,
        refresh,
        addClient,
        updateClient,
        deleteClient,
        addOrder,
        updateOrderStatus,
        deleteOrder,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
