import { Injectable, NotFoundException } from "@nestjs/common";
import { DeliveryStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import { toOrderDto } from "../common/mappers";

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const orders = await this.prisma.order.findMany({
      include: { client: { select: { name: true } } },
      orderBy: { number: "asc" },
    });
    return orders.map(toOrderDto);
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: { client: { select: { name: true } } },
    });
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    return toOrderDto(order);
  }

  async create(dto: CreateOrderDto) {
    const client = await this.prisma.client.findUnique({
      where: { id: dto.clientId },
      select: { id: true },
    });
    if (!client) throw new NotFoundException(`Client ${dto.clientId} not found`);

    const order = await this.prisma.order.create({
      data: {
        clientId: dto.clientId,
        items: dto.items,
        totalAmount: dto.totalAmount,
        deliveryStatus: dto.deliveryStatus ?? DeliveryStatus.pending,
      },
      include: { client: { select: { name: true } } },
    });
    return toOrderDto(order);
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto) {
    await this.ensureExists(id);
    const deliveryDate =
      dto.deliveryStatus === DeliveryStatus.delivered ? new Date() : null;

    const order = await this.prisma.order.update({
      where: { id },
      data: {
        deliveryStatus: dto.deliveryStatus,
        deliveryDate,
      },
      include: { client: { select: { name: true } } },
    });
    return toOrderDto(order);
  }

  async remove(id: string) {
    await this.ensureExists(id);
    await this.prisma.order.delete({ where: { id } });
    return { id };
  }

  private async ensureExists(id: string) {
    const exists = await this.prisma.order.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!exists) throw new NotFoundException(`Order ${id} not found`);
  }
}
