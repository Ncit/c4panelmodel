import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireProjectAccess } from '$lib/server/guards';
import { listFlows, createFlow, deleteFlow } from '$lib/server/services/flow';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const [flows, diagrams] = await Promise.all([
		listFlows(params.projectId),
		db.diagram.findMany({
			where: { projectId: params.projectId },
			select: { id: true, name: true, level: true },
			orderBy: [{ level: 'asc' }, { createdAt: 'asc' }]
		})
	]);
	return {
		diagrams,
		flows: flows.map((f) => ({
			id: f.id,
			name: f.name,
			description: f.description,
			stepCount: f._count.steps,
			diagram: f.diagram ? { id: f.diagram.id, name: f.diagram.name } : null
		}))
	};
};

export const actions: Actions = {
	create: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		const diagramId = (form.get('diagramId') as string) || null;
		if (!name) return fail(400, { error: 'Name required.' });
		const flow = await createFlow(params.projectId, name, diagramId);
		return { ok: true, flowId: flow.id };
	},
	delete: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		await deleteFlow(params.projectId, form.get('id') as string);
		return { ok: true };
	}
};
