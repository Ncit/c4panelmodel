import { getProjectModel } from '$lib/server/services/model';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const { objects, connections } = await getProjectModel(params.projectId);
	return {
		objects: objects.map((o) => ({
			id: o.id,
			name: o.name,
			type: o.type,
			status: o.status,
			isExternal: o.isExternal,
			parentId: o.parentId,
			displayDescription: o.displayDescription,
			technologies: o.technologies.map((t) => t.technology.name),
			tags: o.tags.map((t) => ({ name: t.tag.name, color: t.tag.color }))
		})),
		connectionCount: connections.length
	};
};
