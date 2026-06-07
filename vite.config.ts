import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	server: { port: 5173 },
	test: {
		include: ['tests/**/*.test.ts'],
		// Unit tests run without DB; integration tests require a test database.
		exclude: ['tests/integration/**'],
		setupFiles: [],
		globals: false,
		alias: {
			'$lib': path.resolve('./src/lib'),
			'$lib/server': path.resolve('./src/lib/server'),
			'$env/dynamic/private': path.resolve('./src/lib/server/env')
		}
	}
});
