import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  _prisma: PrismaClient | undefined;
};

export const prisma = new Proxy({} as PrismaClient, {
  get(target, prop) {
    if (!globalForPrisma._prisma) {
      globalForPrisma._prisma = new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
      });
    }
    const prismaInstance = globalForPrisma._prisma as any;
    const value = prismaInstance[prop];
    return typeof value === 'function' ? value.bind(prismaInstance) : value;
  }
});

if (process.env.NODE_ENV !== "production") {
  // Keep the reference for HMR
  if (globalForPrisma._prisma) globalForPrisma._prisma = globalForPrisma._prisma;
}
