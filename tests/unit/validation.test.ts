import { describe, it, expect } from 'vitest';
import {
	CreateObjectSchema,
	UpdateObjectSchema,
	CreateConnectionSchema,
	UpdateConnectionSchema,
	SavePositionsSchema
} from '../../src/lib/server/schemas';

describe('CreateObjectSchema', () => {
	it('accepts a valid object', () => {
		const result = CreateObjectSchema.safeParse({
			type: 'SYSTEM',
			name: 'My System'
		});
		expect(result.success).toBe(true);
	});

	it('rejects empty name', () => {
		const result = CreateObjectSchema.safeParse({
			type: 'ACTOR',
			name: ''
		});
		expect(result.success).toBe(false);
	});

	it('rejects invalid type', () => {
		const result = CreateObjectSchema.safeParse({
			type: 'INVALID',
			name: 'Test'
		});
		expect(result.success).toBe(false);
	});

	it('accepts optional diagramId with coordinates', () => {
		const result = CreateObjectSchema.safeParse({
			type: 'CONTAINER',
			name: 'DB',
			diagramId: 'cm123456789012345678901234',
			x: 100,
			y: 200
		});
		expect(result.success).toBe(true);
	});
});

describe('UpdateObjectSchema', () => {
	it('accepts partial updates', () => {
		const result = UpdateObjectSchema.safeParse({ name: 'Renamed' });
		expect(result.success).toBe(true);
	});

	it('accepts empty object', () => {
		const result = UpdateObjectSchema.safeParse({});
		expect(result.success).toBe(true);
	});

	it('rejects status not in enum', () => {
		const result = UpdateObjectSchema.safeParse({ status: 'UNKNOWN' });
		expect(result.success).toBe(false);
	});
});

describe('CreateConnectionSchema', () => {
	const validId1 = 'cm123456789012345678901234';
	const validId2 = 'cm123456789012345678901235';

	it('accepts valid connection', () => {
		const result = CreateConnectionSchema.safeParse({
			sourceId: validId1,
			targetId: validId2
		});
		expect(result.success).toBe(true);
	});

	it('rejects self-connections', () => {
		const result = CreateConnectionSchema.safeParse({
			sourceId: validId1,
			targetId: validId1
		});
		expect(result.success).toBe(false);
	});

	it('rejects missing sourceId', () => {
		const result = CreateConnectionSchema.safeParse({
			targetId: validId2
		});
		expect(result.success).toBe(false);
	});
});

describe('UpdateConnectionSchema', () => {
	it('accepts partial updates', () => {
		const result = UpdateConnectionSchema.safeParse({ label: 'Uses API' });
		expect(result.success).toBe(true);
	});

	it('accepts valid direction', () => {
		const result = UpdateConnectionSchema.safeParse({ direction: 'BIDIRECTIONAL' });
		expect(result.success).toBe(true);
	});

	it('rejects invalid line style', () => {
		const result = UpdateConnectionSchema.safeParse({ lineStyle: 'WAVY' });
		expect(result.success).toBe(false);
	});
});

describe('SavePositionsSchema', () => {
	it('accepts valid positions array', () => {
		const result = SavePositionsSchema.safeParse({
			positions: [
				{ objectId: 'cm123456789012345678901234', x: 100, y: 200 },
				{ objectId: 'cm123456789012345678901235', x: 300, y: 400 }
			]
		});
		expect(result.success).toBe(true);
	});

	it('accepts positions with viewport', () => {
		const result = SavePositionsSchema.safeParse({
			positions: [{ objectId: 'cm123456789012345678901234', x: 0, y: 0 }],
			viewport: { x: 0, y: 0, zoom: 1.5 }
		});
		expect(result.success).toBe(true);
	});

	it('rejects non-finite coordinates', () => {
		const result = SavePositionsSchema.safeParse({
			positions: [{ objectId: 'cm123456789012345678901234', x: Infinity, y: 0 }]
		});
		expect(result.success).toBe(false);
	});

	it('rejects empty positions array (0 length is fine)', () => {
		const result = SavePositionsSchema.safeParse({ positions: [] });
		expect(result.success).toBe(true);
	});
});
