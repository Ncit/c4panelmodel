import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { isValidEmail, passwordIssues } from '$lib/utils/validation';
import { consumeToken } from '$lib/server/rateLimit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(302, '/dashboard');
};

export const actions: Actions = {
	default: async ({ request, locals, getClientAddress }) => {
		const form = await request.formData();
		const name = (form.get('name') as string | null)?.trim() ?? '';
		const email = ((form.get('email') as string | null) ?? '').trim().toLowerCase();
		const password = (form.get('password') as string | null) ?? '';

		// Rate limit registrations.
		const clientIp = getClientAddress();
		const rl = await consumeToken('register', clientIp);
		if (!rl.allowed) {
			return fail(429, { email, name, error: 'Too many registrations. Try again later.' });
		}

		if (!isValidEmail(email)) {
			return fail(400, { email, name, error: 'Enter a valid email address.' });
		}
		const issues = passwordIssues(password);
		if (issues.length) {
			return fail(400, { email, name, error: `Password needs ${issues.join(', ')}.` });
		}

		// Sign up via Supabase Auth (handles password hashing, email verification).
		const { data, error } = await locals.supabase.auth.signUp({ email, password });

		if (error) {
			const msg = error.message.includes('already registered')
				? 'An account with that email already exists.'
				: error.message;
			return fail(400, { email, name, error: msg });
		}

		// Create the public.users profile record linked to the Supabase auth user.
		if (data.user) {
			await db.user.create({
				data: {
					id: data.user.id,
					email,
					name: name || null
				}
			});
		}

		// Supabase sends its own verification email.
		// If email confirmation is enabled, user will need to verify before accessing protected pages.
		// For now, redirect to welcome — the layout guard will redirect to login if not confirmed.
		redirect(302, '/welcome');
	}
};
