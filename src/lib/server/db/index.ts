import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '$lib/server/env';
import { PrismaClient } from './generated/client';

const connectionString = env.DATABASE_URL;

// Reuse a single PrismaClient across HMR reloads in dev.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
	const adapter = new PrismaPg({ connectionString });
	return new PrismaClient({ adapter });
}

export const db = globalForPrisma.prisma ?? createClient();

if (import.meta.env?.DEV) {
	globalForPrisma.prisma = db;
}

export type { PrismaClient };
export * from './generated/client';
