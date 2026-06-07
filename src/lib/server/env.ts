/**
 * Environment variable validation.
 *
 * Loads .env file via dotenv (so it works in Vite dev mode where
 * process.env doesn't have SvelteKit's env loading), then validates
 * required variables. Fails fast if required variables are missing.
 */

import { z } from 'zod';

// Load .env file so process.env has the values in Vite dev mode.
import { config } from 'dotenv';
config({ path: '.env' });

const envSchema = z.object({
	// Required - Database (Supabase Postgres via Supavisor)
	DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),

	// Required - Supabase
	PUBLIC_SUPABASE_URL: z.string().url('PUBLIC_SUPABASE_URL must be a valid URL'),
	PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1, 'PUBLIC_SUPABASE_PUBLISHABLE_KEY is required'),
	SUPABASE_SECRET_KEY: z.string().min(1, 'SUPABASE_SECRET_KEY is required'),

	// Optional with defaults
	NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
	PORT: z.coerce.number().int().positive().default(3000),
	ORIGIN: z.string().url().optional(),

	// Email (optional — stubbed when absent)
	// Auth emails are handled by Supabase Auth
	SMTP_HOST: z.string().optional(),
	SMTP_PORT: z.coerce.number().int().positive().optional(),
	SMTP_USER: z.string().optional(),
	SMTP_PASS: z.string().optional(),
	EMAIL_FROM: z.string().email().optional(),

	// OAuth providers (configured in Supabase Studio)
	GITHUB_CLIENT_ID: z.string().optional(),
	GITHUB_CLIENT_SECRET: z.string().optional(),
	GOOGLE_CLIENT_ID: z.string().optional(),
	GOOGLE_CLIENT_SECRET: z.string().optional()
});

function loadEnv() {
	const parsed = envSchema.safeParse(process.env);

	if (!parsed.success) {
		const issues = parsed.error.issues
			.map((i) => `  - ${i.path.join('.') || 'unknown'}: ${i.message}`)
			.join('\n');
		console.error(`\n❌ Environment validation failed:\n${issues}\n`);
		process.exit(1);
	}

	return parsed.data;
}

export const env = loadEnv();
export type Env = typeof env;
