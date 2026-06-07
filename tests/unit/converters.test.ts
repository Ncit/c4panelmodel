import { describe, it, expect } from 'vitest';
import { toMermaid, toPlantUML, toStructurizr, toCSV, toMarkdown } from '../../src/lib/utils/converters';
import type { ProjectExport } from '../../src/lib/server/services/export';

const sampleData: ProjectExport = {
	format: 'c4panel',
	version: 1,
	project: { name: 'Test Project', description: 'A test project' },
	objects: [
		{ id: 'obj1', type: 'ACTOR', name: 'Customer', displayDescription: 'A user', isExternal: true, status: 'LIVE', technologies: [], tags: [], links: [] },
		{ id: 'obj2', type: 'SYSTEM', name: 'Banking System', displayDescription: 'Core system', isExternal: false, status: 'LIVE', technologies: ['Java'], tags: [], links: [] }
	],
	connections: [
		{ id: 'conn1', sourceId: 'obj1', targetId: 'obj2', label: 'Uses', technology: 'HTTPS', direction: 'OUTGOING', lineStyle: 'SOLID' }
	],
	diagrams: [],
	flows: [],
	tagGroups: [],
	technologies: []
};

describe('toMermaid', () => {
	it('produces valid flowchart', () => {
		const result = toMermaid(sampleData);
		expect(result).toContain('flowchart TD');
		expect(result).toContain('Customer');
		expect(result).toContain('Banking System');
		expect(result).toContain('HTTPS');
	});

	it('uses correct node shapes', () => {
		const result = toMermaid(sampleData);
		// Actor uses ([...]) shape.
		expect(result).toMatch(/\(\["Customer/);
		// System uses [...] shape.
		expect(result).toMatch(/\["Banking System/);
	});

	it('handles empty data', () => {
		const empty: ProjectExport = { ...sampleData, objects: [], connections: [] };
		const result = toMermaid(empty);
		expect(result).toContain('flowchart TD');
	});
});

describe('toPlantUML', () => {
	it('includes C4 includes and macros', () => {
		const result = toPlantUML(sampleData);
		expect(result).toContain('@startuml');
		expect(result).toContain('@enduml');
		expect(result).toContain('C4_Container');
		expect(result).toContain('Person');
	});

	it('creates relationships', () => {
		const result = toPlantUML(sampleData);
		expect(result).toContain('Rel(');
		expect(result).toContain('Uses');
	});
});

describe('toStructurizr', () => {
	it('produces workspace structure', () => {
		const result = toStructurizr(sampleData);
		expect(result).toContain('workspace {');
		expect(result).toContain('model {');
		expect(result).toContain('person');
		expect(result).toContain('softwareSystem');
	});

	it('includes relationships', () => {
		const result = toStructurizr(sampleData);
		expect(result).toContain('->');
		expect(result).toContain('Uses');
	});
});

describe('toCSV', () => {
	it('produces object and connection CSVs', () => {
		const result = toCSV(sampleData);
		expect(result.objects).toContain('name,type,external,status');
		expect(result.objects).toContain('Customer');
		expect(result.objects).toContain('ACTOR');
		expect(result.connections).toContain('source,target,label,technology');
		expect(result.connections).toContain('Customer');
		expect(result.connections).toContain('Banking System');
	});
});

describe('toMarkdown', () => {
	it('produces structured markdown', () => {
		const result = toMarkdown(sampleData);
		expect(result).toContain('# Test Project');
		expect(result).toContain('## Objects');
		expect(result).toContain('## Connections');
		expect(result).toContain('### Customer');
		expect(result).toContain('→');
	});

	it('includes project description', () => {
		const result = toMarkdown(sampleData);
		expect(result).toContain('A test project');
	});

	it('includes technology info', () => {
		const result = toMarkdown(sampleData);
		expect(result).toContain('Java');
	});
});
