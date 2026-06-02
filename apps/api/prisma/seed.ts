import { PrismaClient } from "@prisma/client";
import { runSeed } from "../src/seed/seed.runner";

const prisma = new PrismaClient();

runSeed(prisma)
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
