import { PrismaClient } from "@prisma/client";
import { seedClients, seedOrders } from "./seed-data";

/**
 * Idempotent seeding: only runs when the database has no clients.
 * Shared by the on-boot SeedService and the standalone prisma/seed.ts script.
 */
export async function runSeed(
  prisma: PrismaClient,
  log: (msg: string) => void = console.log
): Promise<{ seeded: boolean }> {
  const existing = await prisma.client.count();
  if (existing > 0) {
    log(`Seed skipped — database already has ${existing} client(s).`);
    return { seeded: false };
  }

  log("Seeding database with initial data...");

  const emailToId = new Map<string, string>();

  for (const c of seedClients) {
    const created = await prisma.client.create({
      data: {
        name: c.name,
        email: c.email,
        phone: c.phone,
        address: c.address,
        createdAt: new Date(c.createdAt),
      },
    });
    emailToId.set(c.email, created.id);
  }

  for (const o of seedOrders) {
    const clientId = emailToId.get(o.clientEmail);
    if (!clientId) continue;
    await prisma.order.create({
      data: {
        clientId,
        items: o.items,
        totalAmount: o.totalAmount,
        deliveryStatus: o.deliveryStatus,
        orderDate: new Date(o.orderDate),
        deliveryDate: o.deliveryDate ? new Date(o.deliveryDate) : null,
      },
    });
  }

  log(
    `Seed complete: ${seedClients.length} clients, ${seedOrders.length} orders.`
  );
  return { seeded: true };
}
