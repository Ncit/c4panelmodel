// Pure converters from a ProjectExport to text formats. No DB access.
import type { ProjectExport } from '$lib/server/services/export';

function sanitizeId(name: string, id: string): string {
	const base = name.replace(/[^a-zA-Z0-9]/g, '');
	return (base || 'n') + '_' + id.slice(-4);
}

export function toMermaid(data: ProjectExport): string {
	const idMap = new Map<string, string>();
	for (const o of data.objects) idMap.set(o.id, sanitizeId(o.name, o.id));

	const lines = ['flowchart TD'];
	for (const o of data.objects) {
		const nid = idMap.get(o.id)!;
		const label = `${o.name}${o.technologies?.length ? `<br/><i>${o.technologies.join(', ')}</i>` : ''}`;
		const open = o.type === 'STORE' ? '[(' : o.type === 'ACTOR' ? '([' : '[';
		const close = o.type === 'STORE' ? ')]' : o.type === 'ACTOR' ? '])' : ']';
		lines.push(`  ${nid}${open}"${label}"${close}`);
	}
	for (const c of data.connections) {
		const s = idMap.get(c.sourceId);
		const t = idMap.get(c.targetId);
		if (!s || !t) continue;
		const arrow = c.direction === 'BIDIRECTIONAL' ? '<-->' : c.direction === 'NONE' ? '---' : '-->';
		const lbl = c.label || c.technology ? `|"${[c.label, c.technology].filter(Boolean).join(' / ')}"|` : '';
		lines.push(`  ${s} ${arrow}${lbl} ${t}`);
	}
	return lines.join('\n');
}

export function toPlantUML(data: ProjectExport): string {
	const idMap = new Map<string, string>();
	for (const o of data.objects) idMap.set(o.id, sanitizeId(o.name, o.id));

	const typeMacro: Record<string, string> = {
		ACTOR: 'Person',
		SYSTEM: 'System',
		CONTAINER: 'Container',
		COMPONENT: 'Component',
		STORE: 'ContainerDb',
		GROUP: 'System_Boundary'
	};

	const lines = ['@startuml', '!include <C4/C4_Container>', ''];
	for (const o of data.objects) {
		const nid = idMap.get(o.id)!;
		const macro = (o.isExternal ? typeMacro[o.type] + '_Ext' : typeMacro[o.type]) || 'System';
		const tech = o.technologies?.join(', ') || '';
		const desc = o.displayDescription || '';
		if (o.type === 'CONTAINER' || o.type === 'COMPONENT' || o.type === 'STORE') {
			lines.push(`${macro}(${nid}, "${o.name}", "${tech}", "${desc}")`);
		} else {
			lines.push(`${macro}(${nid}, "${o.name}", "${desc}")`);
		}
	}
	lines.push('');
	for (const c of data.connections) {
		const s = idMap.get(c.sourceId);
		const t = idMap.get(c.targetId);
		if (!s || !t) continue;
		lines.push(`Rel(${s}, ${t}, "${c.label || ''}", "${c.technology || ''}")`);
	}
	lines.push('@enduml');
	return lines.join('\n');
}

export function toStructurizr(data: ProjectExport): string {
	const idMap = new Map<string, string>();
	for (const o of data.objects) idMap.set(o.id, sanitizeId(o.name, o.id));

	const kw: Record<string, string> = {
		ACTOR: 'person',
		SYSTEM: 'softwareSystem',
		CONTAINER: 'container',
		COMPONENT: 'component',
		STORE: 'container',
		GROUP: 'group'
	};

	const lines = ['workspace {', '  model {'];
	for (const o of data.objects) {
		const nid = idMap.get(o.id)!;
		const tech = o.technologies?.join(', ') || '';
		const word = kw[o.type] || 'softwareSystem';
		const techPart = tech && (o.type === 'CONTAINER' || o.type === 'COMPONENT' || o.type === 'STORE') ? ` "${tech}"` : '';
		lines.push(`    ${nid} = ${word} "${o.name}" "${o.displayDescription || ''}"${techPart}`);
	}
	lines.push('');
	for (const c of data.connections) {
		const s = idMap.get(c.sourceId);
		const t = idMap.get(c.targetId);
		if (!s || !t) continue;
		lines.push(`    ${s} -> ${t} "${c.label || ''}" "${c.technology || ''}"`);
	}
	lines.push('  }', '', '  views {', '    theme default', '  }', '}');
	return lines.join('\n');
}

export function toCSV(data: ProjectExport): { objects: string; connections: string } {
	const nameById = new Map(data.objects.map((o) => [o.id, o.name]));
	const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
	const objHeader = 'name,type,external,status,technologies,description';
	const objRows = data.objects.map((o) =>
		[o.name, o.type, o.isExternal, o.status, (o.technologies ?? []).join(';'), o.displayDescription].map(esc).join(',')
	);
	const connHeader = 'source,target,label,technology,direction';
	const connRows = data.connections.map((c) =>
		[nameById.get(c.sourceId), nameById.get(c.targetId), c.label, c.technology, c.direction].map(esc).join(',')
	);
	return {
		objects: [objHeader, ...objRows].join('\n'),
		connections: [connHeader, ...connRows].join('\n')
	};
}

export function toMarkdown(data: ProjectExport): string {
	const nameById = new Map(data.objects.map((o) => [o.id, o.name]));
	const lines = [`# ${data.project.name}`, ''];
	if (data.project.description) lines.push(data.project.description, '');
	lines.push('## Objects', '');
	for (const o of data.objects) {
		lines.push(`### ${o.name} (${o.type}${o.isExternal ? ', external' : ''})`);
		if (o.displayDescription) lines.push(o.displayDescription);
		if (o.technologies?.length) lines.push(`**Tech:** ${o.technologies.join(', ')}`);
		lines.push('');
	}
	lines.push('## Connections', '');
	for (const c of data.connections) {
		lines.push(`- ${nameById.get(c.sourceId)} → ${nameById.get(c.targetId)}${c.label ? `: ${c.label}` : ''}${c.technology ? ` [${c.technology}]` : ''}`);
	}
	return lines.join('\n');
}
