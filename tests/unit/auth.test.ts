/**
 * @deprecated These tests cover the legacy custom auth module (scrypt hashing,
 * session tokens) which has been replaced by Supabase Auth.
 *
 * The tests are kept temporarily to verify the deprecated code still works
 * during the transition period. Safe to remove when `src/lib/server/auth.ts`
 * is deleted.
 */

import { describe, it, expect } from 'vitest';
import { hashPassword, verifyPassword, generateSessionToken } from '../../src/lib/server/auth';

describe('legacy auth — hashPassword / verifyPassword', () => {
	it('round-trips a valid password', () => {
		const password = 'MyS3cur3Pass!';
		const hash = hashPassword(password);
		expect(verifyPassword(password, hash)).toBe(true);
	});

	it('rejects wrong password', () => {
		const hash = hashPassword('CorrectPassword1');
		expect(verifyPassword('WrongPassword1', hash)).toBe(false);
	});

	it('rejects null hash', () => {
		expect(verifyPassword('anything', null)).toBe(false);
	});

	it('rejects malformed hash', () => {
		expect(verifyPassword('test', 'not-a-valid-hash')).toBe(false);
	});

	it('produces unique hashes for the same password (salted)', () => {
		const p = 'SamePassword1';
		const h1 = hashPassword(p);
		const h2 = hashPassword(p);
		expect(h1).not.toBe(h2);
		expect(verifyPassword(p, h1)).toBe(true);
		expect(verifyPassword(p, h2)).toBe(true);
	});

	it('handles unicode passwords', () => {
		const password = 'パスワード123';
		const hash = hashPassword(password);
		expect(verifyPassword(password, hash)).toBe(true);
		expect(verifyPassword('wrong', hash)).toBe(false);
	});
});

describe('legacy auth — generateSessionToken', () => {
	it('produces a non-empty string', () => {
		const token = generateSessionToken();
		expect(typeof token).toBe('string');
		expect(token.length).toBeGreaterThan(0);
	});

	it('produces unique tokens', () => {
		const t1 = generateSessionToken();
		const t2 = generateSessionToken();
		expect(t1).not.toBe(t2);
	});

	it('produces base32 tokens (lowercase, no padding)', () => {
		const token = generateSessionToken();
		expect(token).toMatch(/^[a-z2-7]+$/);
	});
});
