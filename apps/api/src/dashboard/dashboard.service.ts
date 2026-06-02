import { Injectable } from "@nestjs/common";
import { DeliveryStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import type { DashboardStats } from "@com/shared";

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getStats(): Promise<DashboardStats> {
    const [totalClients, totalOrders, pendingOrders, deliveredOrders] =
      await Promise.all([
        this.prisma.client.count(),
        this.prisma.order.count(),
        this.prisma.order.count({
          where: { deliveryStatus: DeliveryStatus.pending },
        }),
        this.prisma.order.count({
          where: { deliveryStatus: DeliveryStatus.delivered },
        }),
      ]);

    return { totalClients, totalOrders, pendingOrders, deliveredOrders };
  }
}
