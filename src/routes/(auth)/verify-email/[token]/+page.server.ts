import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const { data, error } = await locals.supabase.auth.verifyOtp({
		token_hash: params.token,
		type: 'signup'
	});

	if (error || !data.session) {
		return { success: false, message: error?.message ?? 'This verification link is invalid or has expired.' };
	}

	// Email verified successfully — redirect to login.
	redirect(302, '/login?verified=true');
};
