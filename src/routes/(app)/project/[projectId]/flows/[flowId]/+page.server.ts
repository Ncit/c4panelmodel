import { error, fail } from '@sveltejs/kit';
import { requireProjectAccess } from '$lib/server/guards';
import { getFlowForEditor, addStep, deleteStep, moveStep } from '$lib/server/services/flow';
import type { Actions, PageServerLoad } from './$types';

const STEP_TYPES = ['INTRODUCTION', 'MESSAGE', 'PROCESS', 'ALTERNATE_PATH', 'PARALLEL_PATH', 'INFORMATION', 'CONCLUSION'];

export const load: PageServerLoad = async ({ params }) => {
	const result = await getFlowForEditor(params.projectId, params.flowId);
	if (!result) throw error(404, 'Flow not found');
	const { flow, objects, connections } = result;
	return {
		stepTypes: STEP_TYPES,
		objects,
		connections,
		flow: {
			id: flow.id,
			name: flow.name,
			description: flow.description,
			diagram: flow.diagram,
			steps: flow.steps.map((s) => ({
				id: s.id,
				type: s.type,
				label: s.label,
				description: s.description,
				source: s.sourceObject?.name ?? null,
				target: s.targetObject?.name ?? null,
				connectionId: s.connectionId
			}))
		}
	};
};

export const actions: Actions = {
	addStep: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const type = (form.get('type') as string) || 'MESSAGE';
		const validType = STEP_TYPES.includes(type) ? type : 'MESSAGE';
		const label = ((form.get('label') as string) ?? '').trim() || null;
		const description = ((form.get('description') as string) ?? '').trim() || null;
		const sourceObjectId = (form.get('sourceObjectId') as string) || null;
		const targetObjectId = (form.get('targetObjectId') as string) || null;
		// A step needs at least a label/description or a source→target to be meaningful.
		if (!label && !description && !sourceObjectId && !targetObjectId) {
			return fail(400, { error: 'Add a label or pick a from/to object.' });
		}
		await addStep(params.projectId, {
			flowId: params.flowId,
			type: validType,
			label,
			description,
			sourceObjectId,
			targetObjectId,
			connectionId: (form.get('connectionId') as string) || null
		});
		return { ok: true };
	},
	deleteStep: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		await deleteStep(params.projectId, params.flowId, form.get('stepId') as string);
		return { ok: true };
	},
	moveStep: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const dir = (form.get('dir') as string) === 'up' ? 'up' : 'down';
		await moveStep(params.projectId, params.flowId, form.get('stepId') as string, dir);
		return { ok: true };
	}
};
