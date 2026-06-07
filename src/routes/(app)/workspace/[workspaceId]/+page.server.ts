import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// The workspace area has no dedicated landing page; send users to Settings.
export const load: PageServerLoad = async ({ params }) => {
	throw redirect(307, `/workspace/${params.workspaceId}/settings`);
};
