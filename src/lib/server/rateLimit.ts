/**
 * Persistent token-bucket rate limiter backed by the database.
 *
 * Each unique key (e.g. "login:email@example.com" or "api:user123")
 * has a bucket that refills over time. When the bucket is empty the
 * request is rejected.
 */

import { db } from './db';
import { logger } from './logger';

export interface RateLimitConfig {
	/** Maximum tokens (requests) per window. */
	maxTokens: number;
	/** Window duration in milliseconds. */
	windowMs: number;
}

const DEFAULT_CONFIGS: Record<string, RateLimitConfig> = {
	login: { maxTokens: 5, windowMs: 15 * 60 * 1000 },       // 5 attempts per 15 min
	register: { maxTokens: 3, windowMs: 60 * 60 * 1000 },    // 3 registrations per hour
	api: { maxTokens: 120, windowMs: 60 * 1000 },            // 120 requests per min
	search: { maxTokens: 30, windowMs: 60 * 1000 }           // 30 searches per min
};

/**
 * Consume one token for the given key. Returns `{ allowed: true }` or
 * `{ allowed: false, retryAfterMs }` when the bucket is empty.
 */
export async function consumeToken(
	bucket: string,
	key: string,
	config?: RateLimitConfig
): Promise<{ allowed: boolean; retryAfterMs?: number }> {
	const cfg = config ?? DEFAULT_CONFIGS[bucket] ?? DEFAULT_CONFIGS.api;
	const fullKey = `${bucket}:${key}`;
	const now = new Date();

	try {
		const record = await db.rateLimit.findUnique({ where: { key: fullKey } });

		if (!record) {
			// First request — create the bucket.
			await db.rateLimit.create({
				data: { key: fullKey, tokens: cfg.maxTokens - 1, lastRefill: now }
			});
			return { allowed: true };
		}

		// Calculate how many tokens have been refilled since last access.
		const elapsed = now.getTime() - record.lastRefill.getTime();
		const refillRate = cfg.maxTokens / cfg.windowMs; // tokens per ms
		const refilled = Math.min(cfg.maxTokens, record.tokens + Math.floor(elapsed * refillRate));

		if (refilled <= 0) {
			// Calculate when the next token becomes available.
			const msPerToken = cfg.windowMs / cfg.maxTokens;
			const retryAfterMs = Math.ceil(msPerToken - elapsed);
			return { allowed: false, retryAfterMs: Math.max(1000, retryAfterMs) };
		}

		await db.rateLimit.update({
			where: { key: fullKey },
			data: { tokens: refilled - 1, lastRefill: now }
		});

		return { allowed: true };
	} catch (err) {
		// Fail open: if rate-limiting is broken, don't block the user.
		logger.warn('Rate limiter DB error, failing open', { key: fullKey, error: String(err) });
		return { allowed: true };
	}
}

/**
 * Reset the bucket for a key (e.g. after successful login).
 */
export async function resetBucket(bucket: string, key: string): Promise<void> {
	const fullKey = `${bucket}:${key}`;
	await db.rateLimit.delete({ where: { key: fullKey } }).catch(() => {});
}
