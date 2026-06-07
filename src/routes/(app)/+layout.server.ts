import { redirect } from '@sveltejs/kit';
import { listUserWorkspaces } from '$lib/server/services/workspace';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url, cookies }) => {
	if (!locals.user) {
		const redirectTo = encodeURIComponent(url.pathname + url.search);
		redirect(302, `/login?redirectTo=${redirectTo}`);
	}

	const workspaces = await listUserWorkspaces(locals.user.id);

	// Resolve the "current" workspace: ?ws= param, cookie, or first.
	const wsParam = url.searchParams.get('ws');
	const wsCookie = cookies.get('c4panel_ws');
	let currentWorkspaceId =
		(wsParam && workspaces.find((w) => w.id === wsParam)?.id) ||
		(wsCookie && workspaces.find((w) => w.id === wsCookie)?.id) ||
		workspaces[0]?.id ||
		null;

	if (currentWorkspaceId && currentWorkspaceId !== wsCookie) {
		cookies.set('c4panel_ws', currentWorkspaceId, { path: '/', httpOnly: false, sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 });
	}

	return {
		user: locals.user,
		workspaces,
		currentWorkspaceId
	};
};
