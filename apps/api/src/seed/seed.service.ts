import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { runSeed } from "./seed.runner";

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    if (process.env.SEED_ON_BOOT === "false") {
      this.logger.log("SEED_ON_BOOT=false — skipping automatic seed.");
      return;
    }
    try {
      await runSeed(this.prisma, (m) => this.logger.log(m));
    } catch (err) {
      this.logger.error("Seeding failed", err as Error);
    }
  }
}
