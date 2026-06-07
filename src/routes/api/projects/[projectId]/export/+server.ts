import { error } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { exportProjectJSON } from '$lib/server/services/export';
import { toMermaid, toPlantUML, toStructurizr, toCSV, toMarkdown } from '$lib/utils/converters';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals, params, url }) => {
	const user = requireUser(locals);
	const { project } = await requireProjectAccess(user.id, params.projectId);
	const data = await exportProjectJSON(params.projectId);
	const format = url.searchParams.get('format') ?? 'json';
	const slug = project.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase();

	function download(content: string, ext: string, mime: string) {
		return new Response(content, {
			headers: {
				'content-type': mime,
				'content-disposition': `attachment; filename="${slug}.${ext}"`
			}
		});
	}

	switch (format) {
		case 'json':
			return download(JSON.stringify(data, null, 2), 'json', 'application/json');
		case 'mermaid':
			return download(toMermaid(data), 'mmd', 'text/plain');
		case 'plantuml':
			return download(toPlantUML(data), 'puml', 'text/plain');
		case 'structurizr':
			return download(toStructurizr(data), 'dsl', 'text/plain');
		case 'markdown':
			return download(toMarkdown(data), 'md', 'text/markdown');
		case 'csv-objects':
			return download(toCSV(data).objects, 'objects.csv', 'text/csv');
		case 'csv-connections':
			return download(toCSV(data).connections, 'connections.csv', 'text/csv');
		default:
			error(400, 'Unknown format');
	}
};
