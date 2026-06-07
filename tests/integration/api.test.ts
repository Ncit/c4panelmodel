/**
 * Integration tests for API endpoints.
 *
 * These tests require a real database. Set TEST_DATABASE_URL in the
 * environment and run with: pnpm vitest run --config vite.config.ts tests/integration
 *
 * Skipped by default in `pnpm test` (excluded in vite.config.ts).
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest';

// These tests are intentionally excluded from the default test run.
// They require a running Postgres instance pointed at TEST_DATABASE_URL.
// To enable: set the env var and run vitest directly with include override.

describe.skip('API integration (requires DB)', () => {
	it('placeholder — requires test database setup', () => {
		// To run these tests:
		// 1. Start a test Postgres: docker run -d -p 5434:5432 -e POSTGRES_DB=c4panel_test postgres:16-alpine
		// 2. Push schema: DATABASE_URL=... pnpm db:push
		// 3. Run: TEST_DATABASE_URL=... pnpm vitest run tests/integration
		expect(true).toBe(true);
	});
});
