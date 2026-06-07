import { fail, redirect } from '@sveltejs/kit';
import { passwordIssues } from '$lib/utils/validation';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	// Verify the recovery token via Supabase Auth.
	const { data, error } = await locals.supabase.auth.verifyOtp({
		token_hash: params.token,
		type: 'recovery'
	});

	if (error || !data.session) {
		return { valid: false, email: null };
	}

	return { valid: true, email: data.user?.email ?? null };
};

export const actions: Actions = {
	default: async ({ request, params, locals }) => {
		const form = await request.formData();
		const password = (form.get('password') as string | null) ?? '';
		const confirm = (form.get('confirm') as string | null) ?? '';

		if (password !== confirm) {
			return fail(400, { error: 'Passwords do not match.' });
		}

		const issues = passwordIssues(password);
		if (issues.length) {
			return fail(400, { error: `Password needs ${issues.join(', ')}.` });
		}

		// Ensure we have a valid session from the OTP verification.
		const { data: sessionData } = await locals.supabase.auth.getSession();
		if (!sessionData.session) {
			// Try verifying the token again in case the session wasn't established.
			const { error } = await locals.supabase.auth.verifyOtp({
				token_hash: params.token,
				type: 'recovery'
			});
			if (error) {
				return fail(400, { error: 'This reset link has expired or already been used.' });
			}
		}

		// Update the user's password.
		const { error } = await locals.supabase.auth.updateUser({ password });
		if (error) {
			return fail(400, { error: error.message });
		}

		redirect(302, '/login?reset=success');
	}
};
