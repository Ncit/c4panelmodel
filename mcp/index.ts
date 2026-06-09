/**
 * MCP Server for C4 Panel Model.
 *
 * Provides Model Context Protocol tools for external AI assistants
 * (Claude Desktop, Cursor, Copilot, etc.) to interact with the
 * architecture model — list landscapes, manage objects, connections,
 * diagrams, flows, tags, and decision records.
 *
 * Run:  npx tsx mcp/index.ts
 * Transport: stdio (reads/writes JSON-RPC over stdin/stdout)
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { PrismaClient } from '../src/lib/server/db/generated/client';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = process.env.DATABASE_URL ?? '';
const adapter = new PrismaPg({ connectionString });
const db = new PrismaClient({ adapter } as any);

const server = new McpServer({
	name: 'c4panelmodel',
	version: '1.0.0'
});

// ─── Landscapes (Projects) ──────────────────────────────────────────────────

server.tool(
	'list_landscapes',
	'List all architecture projects (landscapes) in the workspace',
	{ limit: z.number().optional().default(50), offset: z.number().optional().default(0) },
	async ({ limit, offset }) => {
		const projects = await db.project.findMany({
			select: { id: true, name: true, description: true, createdAt: true, updatedAt: true },
			orderBy: { updatedAt: 'desc' },
			take: limit,
			skip: offset
		});
		return { content: [{ type: 'text', text: JSON.stringify(projects, null, 2) }] };
	}
);

// ─── Model Objects ──────────────────────────────────────────────────────────

server.tool(
	'list_objects',
	'List model objects (actors, systems, containers, components) for a project',
	{
		projectId: z.string(),
		type: z.enum(['ACTOR', 'SYSTEM', 'CONTAINER', 'COMPONENT', 'GROUP', 'STORE']).optional(),
		limit: z.number().optional().default(100),
		offset: z.number().optional().default(0)
	},
	async ({ projectId, type, limit, offset }) => {
		const objects = await db.modelObject.findMany({
			where: { projectId, ...(type ? { type } : {}) },
			select: { id: true, name: true, type: true, status: true, displayDescription: true, parentId: true },
			orderBy: { name: 'asc' },
			take: limit,
			skip: offset
		});
		return { content: [{ type: 'text', text: JSON.stringify(objects, null, 2) }] };
	}
);

server.tool(
	'get_object',
	'Get a single model object by ID with its tags and technologies',
	{ projectId: z.string(), objectId: z.string() },
	async ({ projectId, objectId }) => {
		const object = await db.modelObject.findFirst({
			where: { id: objectId, projectId },
			include: {
				tags: { select: { tag: { select: { id: true, name: true, color: true } } } },
				technologies: { select: { technology: { select: { id: true, name: true } } } }
			}
		});
		return { content: [{ type: 'text', text: JSON.stringify(object, null, 2) }] };
	}
);

server.tool(
	'create_object',
	'Create a new model object in a project',
	{
		projectId: z.string(),
		name: z.string(),
		type: z.enum(['ACTOR', 'SYSTEM', 'CONTAINER', 'COMPONENT', 'GROUP', 'STORE']),
		description: z.string().optional(),
		status: z.enum(['LIVE', 'FUTURE', 'DEPRECATED', 'REMOVED']).optional().default('LIVE'),
		parentId: z.string().optional()
	},
	async ({ projectId, name, type, description, status, parentId }) => {
		const object = await db.modelObject.create({
			data: {
				projectId,
				name,
				type,
				displayDescription: description ?? null,
				status,
				parentId: parentId ?? null
			}
		});
		return { content: [{ type: 'text', text: JSON.stringify(object, null, 2) }] };
	}
);

// ─── Connections ─────────────────────────────────────────────────────────────

server.tool(
	'list_connections',
	'List all connections between model objects in a project',
	{ projectId: z.string(), limit: z.number().optional().default(100) },
	async ({ projectId, limit }) => {
		const connections = await db.connection.findMany({
			where: { projectId },
			select: {
				id: true, label: true, technology: true, direction: true, lineStyle: true,
				source: { select: { id: true, name: true, type: true } },
				target: { select: { id: true, name: true, type: true } }
			},
			orderBy: { createdAt: 'asc' },
			take: limit
		});
		return { content: [{ type: 'text', text: JSON.stringify(connections, null, 2) }] };
	}
);

server.tool(
	'create_connection',
	'Create a new connection between two model objects',
	{
		projectId: z.string(),
		sourceId: z.string(),
		targetId: z.string(),
		label: z.string().optional(),
		technology: z.string().optional(),
		direction: z.enum(['OUTGOING', 'BIDIRECTIONAL', 'NONE']).optional().default('OUTGOING')
	},
	async ({ projectId, sourceId, targetId, label, technology, direction }) => {
		const connection = await db.connection.create({
			data: { projectId, sourceId, targetId, label: label ?? null, technology: technology ?? null, direction }
		});
		return { content: [{ type: 'text', text: JSON.stringify(connection, null, 2) }] };
	}
);

// ─── Diagrams ────────────────────────────────────────────────────────────────

server.tool(
	'list_diagrams',
	'List all diagrams in a project',
	{ projectId: z.string(), limit: z.number().optional().default(50) },
	async ({ projectId, limit }) => {
		const diagrams = await db.diagram.findMany({
			where: { projectId },
			select: { id: true, name: true, description: true, parentObjectId: true, createdAt: true, updatedAt: true },
			orderBy: { updatedAt: 'desc' },
			take: limit
		});
		return { content: [{ type: 'text', text: JSON.stringify(diagrams, null, 2) }] };
	}
);

// ─── Flows ───────────────────────────────────────────────────────────────────

server.tool(
	'list_flows',
	'List all flows (sequence overlays) in a project',
	{ projectId: z.string(), limit: z.number().optional().default(50) },
	async ({ projectId, limit }) => {
		const flows = await db.flow.findMany({
			where: { projectId },
			select: { id: true, name: true, description: true, diagramId: true, createdAt: true, updatedAt: true },
			orderBy: { updatedAt: 'desc' },
			take: limit
		});
		return { content: [{ type: 'text', text: JSON.stringify(flows, null, 2) }] };
	}
);

// ─── Tags ────────────────────────────────────────────────────────────────────

server.tool(
	'list_tags',
	'List all tag groups and tags in a project',
	{ projectId: z.string() },
	async ({ projectId }) => {
		const tagGroups = await db.tagGroup.findMany({
			where: { projectId },
			include: { tags: { select: { id: true, name: true, color: true } } },
			orderBy: { name: 'asc' }
		});
		return { content: [{ type: 'text', text: JSON.stringify(tagGroups, null, 2) }] };
	}
);

// ─── Decision Records ────────────────────────────────────────────────────────

server.tool(
	'list_decision_records',
	'List architecture decision records (ADRs) for a project',
	{ projectId: z.string(), status: z.string().optional(), limit: z.number().optional().default(50) },
	async ({ projectId, status, limit }) => {
		const decisions = await db.decisionRecord.findMany({
			where: { projectId, ...(status ? { status } : {}) },
			select: { id: true, title: true, status: true, context: true, decision: true, consequences: true, createdAt: true },
			orderBy: { updatedAt: 'desc' },
			take: limit
		});
		return { content: [{ type: 'text', text: JSON.stringify(decisions, null, 2) }] };
	}
);

// ─── Technologies ────────────────────────────────────────────────────────────

server.tool(
	'list_technologies',
	'List all technologies used in a project',
	{ projectId: z.string() },
	async ({ projectId }) => {
		const technologies = await db.technology.findMany({
			where: { OR: [{ projectId }, { projectId: null }] },
			select: { id: true, name: true, category: true, iconUrl: true, isCustom: true },
			orderBy: { name: 'asc' }
		});
		return { content: [{ type: 'text', text: JSON.stringify(technologies, null, 2) }] };
	}
);

// ─── Start Server ────────────────────────────────────────────────────────────

async function main() {
	const transport = new StdioServerTransport();
	await server.connect(transport);
	console.error('C4 Panel Model MCP server running on stdio');
}

main().catch((err) => {
	console.error('MCP server failed:', err);
	process.exit(1);
});
