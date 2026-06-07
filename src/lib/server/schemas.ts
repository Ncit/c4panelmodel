/**
 * Per-endpoint Zod request-body schemas.
 */

import { z } from 'zod';
import {
	cuid,
	nameField,
	descriptionField,
	ObjectTypeEnum,
	ObjectStatusEnum,
	DirectionEnum,
	LineStyleEnum
} from './validation';

// --- Model Objects ---

export const CreateObjectSchema = z.object({
	type: ObjectTypeEnum,
	name: nameField(200),
	parentId: cuid.nullish(),
	displayDescription: descriptionField(500),
	isExternal: z.boolean().optional(),
	diagramId: cuid.optional(),
	x: z.number().finite().optional(),
	y: z.number().finite().optional()
});

export const UpdateObjectSchema = z.object({
	name: nameField(200).optional(),
	displayDescription: descriptionField(500),
	detailedDescription: descriptionField(5000),
	status: ObjectStatusEnum.optional(),
	isExternal: z.boolean().optional(),
	ownerTeamId: cuid.nullish(),
	ownerUserId: cuid.nullish(),
	domainId: cuid.nullish(),
	metadata: z.unknown().optional()
});

// --- Connections ---

export const CreateConnectionSchema = z
	.object({
		sourceId: cuid,
		targetId: cuid,
		label: z.string().trim().max(500).nullish(),
		description: descriptionField(2000),
		technology: z.string().trim().max(200).nullish(),
		diagramId: cuid.optional()
	})
	.refine((d) => d.sourceId !== d.targetId, {
		message: 'Self-connections are not allowed',
		path: ['targetId']
	});

export const UpdateConnectionSchema = z.object({
	label: z.string().trim().max(500).nullish(),
	description: descriptionField(2000),
	technology: z.string().trim().max(200).nullish(),
	direction: DirectionEnum.optional(),
	lineStyle: LineStyleEnum.optional()
});

// --- Diagram positions ---

export const SavePositionsSchema = z.object({
	positions: z
		.array(
			z.object({
				objectId: cuid,
				x: z.number().finite(),
				y: z.number().finite(),
				width: z.number().finite().optional(),
				height: z.number().finite().optional()
			})
		)
		.max(500, 'Too many positions'),
	viewport: z
		.object({
			x: z.number().finite(),
			y: z.number().finite(),
			zoom: z.number().finite()
		})
		.optional()
});

// --- Import ---

const ImportObjectSchema = z.object({
	id: z.string(),
	type: ObjectTypeEnum,
	name: z.string(),
	parentId: z.string().nullable().optional(),
	displayDescription: z.string().nullable().optional(),
	detailedDescription: z.string().nullable().optional(),
	status: ObjectStatusEnum.optional(),
	isExternal: z.boolean().optional(),
	technologies: z.array(z.string()).optional(),
	tags: z.array(z.string()).optional(),
	links: z.array(z.object({ label: z.string(), url: z.string() })).optional()
});

const ImportConnectionSchema = z.object({
	id: z.string(),
	sourceId: z.string(),
	targetId: z.string(),
	label: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	direction: DirectionEnum.optional(),
	lineStyle: LineStyleEnum.optional(),
	technology: z.string().nullable().optional()
});

const ImportNodeSchema = z.object({
	objectId: z.string(),
	x: z.number(),
	y: z.number(),
	width: z.number().nullable().optional(),
	height: z.number().nullable().optional()
});

const ImportDiagramSchema = z.object({
	id: z.string(),
	name: z.string(),
	level: z.string().optional(),
	parentObjectId: z.string().nullable().optional(),
	nodes: z.array(ImportNodeSchema).optional(),
	edges: z.array(z.object({ connectionId: z.string() })).optional()
});

export const ImportProjectSchema = z.object({
	format: z.literal('c4panel'),
	version: z.number(),
	project: z.object({
		name: z.string(),
		description: z.string().nullable().optional()
	}),
	objects: z.array(ImportObjectSchema),
	connections: z.array(ImportConnectionSchema),
	diagrams: z.array(ImportDiagramSchema),
	flows: z.array(z.unknown()).optional(),
	tagGroups: z.array(z.unknown()).optional(),
	technologies: z.array(z.unknown()).optional()
});
