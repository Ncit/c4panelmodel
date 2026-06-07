import { fail } from '@sveltejs/kit';
import { consumeToken } from '$lib/server/rateLimit';
import { PUBLIC_SUPABASE_URL } from '$env/static/public';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals, getClientAddress }) => {
		const form = await request.formData();
		const email = ((form.get('email') as string | null) ?? '').trim().toLowerCase();

		if (!email) {
			return fail(400, { email, error: 'Email is required.' });
		}

		// Rate limit password reset requests.
		const clientIp = getClientAddress();
		const rl = await consumeToken('login', `reset:${email}:${clientIp}`);
		if (!rl.allowed) {
			return fail(429, { email, error: 'Too many requests. Try again later.' });
		}

		// Supabase sends its own password reset email with a recovery link.
		// redirectTo points back to our app's reset-password callback page.
		const redirectTo = `${PUBLIC_SUPABASE_URL}/auth/v1/callback?next=/reset-password/callback`;
		await locals.supabase.auth.resetPasswordForEmail(email, { redirectTo });

		// Always show success to avoid user enumeration.
		return { success: true };
	}
};
