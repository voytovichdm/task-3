import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateClientDto } from "./dto/create-client.dto";
import { UpdateClientDto } from "./dto/update-client.dto";
import { toClientDto } from "../common/mappers";

@Injectable()
export class ClientsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const clients = await this.prisma.client.findMany({
      orderBy: { createdAt: "asc" },
    });
    return clients.map(toClientDto);
  }

  async findOne(id: string) {
    const client = await this.prisma.client.findUnique({ where: { id } });
    if (!client) throw new NotFoundException(`Client ${id} not found`);
    return toClientDto(client);
  }

  async create(dto: CreateClientDto) {
    const client = await this.prisma.client.create({ data: dto });
    return toClientDto(client);
  }

  async update(id: string, dto: UpdateClientDto) {
    await this.ensureExists(id);
    const client = await this.prisma.client.update({ where: { id }, data: dto });
    return toClientDto(client);
  }

  async remove(id: string) {
    await this.ensureExists(id);
    await this.prisma.client.delete({ where: { id } });
    return { id };
  }

  private async ensureExists(id: string) {
    const exists = await this.prisma.client.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!exists) throw new NotFoundException(`Client ${id} not found`);
  }
}
