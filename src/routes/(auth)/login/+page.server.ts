import { fail, redirect } from '@sveltejs/kit';
import { consumeToken, resetBucket } from '$lib/server/rateLimit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(302, '/dashboard');
};

export const actions: Actions = {
	default: async ({ request, locals, getClientAddress }) => {
		const form = await request.formData();
		const email = ((form.get('email') as string | null) ?? '').trim().toLowerCase();
		const password = (form.get('password') as string | null) ?? '';

		// Persistent rate limiting (survives server restarts).
		const clientIp = getClientAddress();
		const rlKey = `${email}:${clientIp}`;
		const rl = await consumeToken('login', rlKey);
		if (!rl.allowed) {
			const mins = Math.ceil((rl.retryAfterMs ?? 900000) / 60000);
			return fail(429, { email, error: `Too many attempts. Try again in ${mins} min.` });
		}

		const { error } = await locals.supabase.auth.signInWithPassword({ email, password });

		if (error) {
			return fail(400, { email, error: error.message === 'Invalid login credentials' ? 'Invalid email or password.' : error.message });
		}

		// Successful login — reset the rate-limit bucket.
		await resetBucket('login', rlKey);

		redirect(302, '/dashboard');
	}
};
