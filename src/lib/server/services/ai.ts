/**
 * AI-powered description and summary generation for model objects.
 *
 * Uses a configurable LLM endpoint (OpenAI-compatible) to generate:
 * - Object descriptions based on name, type, and context
 * - Object summaries showing connections, technologies, ownership
 * - Relationship analysis for multi-selected objects
 *
 * Set AI_API_URL and AI_API_KEY environment variables to enable.
 * Falls back to template-based generation if no API is configured.
 */

import { db } from '$lib/server/db';

const AI_API_URL = process.env.AI_API_URL ?? '';
const AI_API_KEY = process.env.AI_API_KEY ?? '';
const AI_MODEL = process.env.AI_MODEL ?? 'gpt-4o-mini';

interface AiMessage {
	role: 'system' | 'user' | 'assistant';
	content: string;
}

async function callLLM(messages: AiMessage[]): Promise<string> {
	if (!AI_API_URL || !AI_API_KEY) {
		return templateFallback(messages[messages.length - 1]?.content ?? '');
	}

	const res = await fetch(`${AI_API_URL}/chat/completions`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${AI_API_KEY}`
		},
		body: JSON.stringify({
			model: AI_MODEL,
			messages,
			temperature: 0.7,
			max_tokens: 500
		})
	});

	if (!res.ok) {
		const text = await res.text();
		throw new Error(`AI API error (${res.status}): ${text}`);
	}

	const data = await res.json();
	return data.choices?.[0]?.message?.content ?? '';
}

function templateFallback(prompt: string): string {
	// Simple template-based fallback when no AI API is configured.
	if (prompt.includes('description')) {
		return 'This component plays a key role in the architecture. Configure AI_API_URL for richer auto-generated descriptions.';
	}
	if (prompt.includes('summary')) {
		return 'Architecture summary unavailable. Configure AI_API_URL for AI-powered insights.';
	}
	return 'AI analysis unavailable. Configure AI_API_URL and AI_API_KEY environment variables to enable AI features.';
}

/**
 * Generate a description for a model object based on its name, type, and surrounding context.
 */
export async function generateDescription(objectId: string, projectId: string): Promise<string> {
	const object = await db.modelObject.findFirst({
		where: { id: objectId, projectId },
		include: {
			parent: { select: { name: true, type: true } },
			tags: { select: { tag: { select: { name: true } } } },
			technologies: { select: { technology: { select: { name: true, category: true } } } }
		}
	});

	if (!object) throw new Error('Object not found');

	const tagNames = object.tags.map((t) => t.tag.name).join(', ');
	const techNames = object.technologies.map((t) => t.technology.name).join(', ');

	const prompt = `Generate a concise, professional description (2-3 sentences) for an architecture component:

Name: ${object.name}
Type: ${object.type}
Parent: ${object.parent?.name ?? 'None'} (${object.parent?.type ?? 'N/A'})
Tags: ${tagNames || 'None'}
Technologies: ${techNames || 'None'}

Write a description suitable for an architecture diagram. Focus on the component's role and responsibilities.`;

	return callLLM([
		{ role: 'system', content: 'You are an enterprise architect writing clear, concise component descriptions for C4 architecture diagrams.' },
		{ role: 'user', content: prompt }
	]);
}

/**
 * Generate a summary for a model object showing connections, technologies, and ownership.
 */
export async function generateObjectSummary(objectId: string, projectId: string): Promise<string> {
	const object = await db.modelObject.findFirst({
		where: { id: objectId, projectId },
		include: {
			parent: { select: { name: true, type: true } },
			children: { select: { name: true, type: true } },
			outgoingConnections: {
				select: { label: true, target: { select: { name: true, type: true } } }
			},
			incomingConnections: {
				select: { label: true, source: { select: { name: true, type: true } } }
			},
			technologies: { select: { technology: { select: { name: true, category: true } } } }
		}
	});

	if (!object) throw new Error('Object not found');

	const outgoing = object.outgoingConnections
		.map((c) => `  → ${c.target.name} (${c.target.type})${c.label ? ` [${c.label}]` : ''}`)
		.join('\n');
	const incoming = object.incomingConnections
		.map((c) => `  ← ${c.source.name} (${c.source.type})${c.label ? ` [${c.label}]` : ''}`)
		.join('\n');
	const children = object.children.map((c) => `  - ${c.name} (${c.type})`).join('\n');
	const techs = object.technologies.map((t) => `  - ${t.technology.name} (${t.technology.category})`).join('\n');

	const prompt = `Provide an architecture summary for this component:

Name: ${object.name}
Type: ${object.type}
Parent: ${object.parent?.name ?? 'Root'}

Outgoing connections:
${outgoing || '  None'}

Incoming connections:
${incoming || '  None'}

Child objects:
${children || '  None'}

Technologies:
${techs || '  None'}

Write a 3-5 sentence summary explaining this component's role, its key relationships, and technology choices.`;

	return callLLM([
		{ role: 'system', content: 'You are an enterprise architect providing architecture insights and summaries.' },
		{ role: 'user', content: prompt }
	]);
}

/**
 * Analyze relationships between multiple selected objects.
 */
export async function analyzeRelationships(objectIds: string[], projectId: string, question?: string): Promise<string> {
	const objects = await db.modelObject.findMany({
		where: { id: { in: objectIds }, projectId },
		include: {
			outgoingConnections: {
				where: { targetId: { in: objectIds } },
				select: { label: true, target: { select: { name: true, type: true } } }
			},
			technologies: { select: { technology: { select: { name: true } } } }
		}
	});

	const objectSummaries = objects
		.map((o) => {
			const conns = o.outgoingConnections.map((c) => `→ ${c.target.name}${c.label ? ` [${c.label}]` : ''}`).join(', ');
			const techs = o.technologies.map((t) => t.technology.name).join(', ');
			return `${o.name} (${o.type}) | Connections: ${conns || 'none'} | Tech: ${techs || 'none'}`;
		})
		.join('\n');

	const prompt = question
		? `Analyze these architecture components and answer: "${question}"\n\nComponents:\n${objectSummaries}`
		: `Analyze the relationships and dependencies between these architecture components:\n\n${objectSummaries}\n\nProvide insights about their interactions, potential risks, and architectural patterns.`;

	return callLLM([
		{ role: 'system', content: 'You are an enterprise architect analyzing system architecture and component relationships.' },
		{ role: 'user', content: prompt }
	]);
}
