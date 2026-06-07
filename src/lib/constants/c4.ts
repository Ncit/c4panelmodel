// Central C4 model constants: object types, statuses, colors, valid relationships.

export type ObjectType = 'ACTOR' | 'SYSTEM' | 'CONTAINER' | 'COMPONENT' | 'GROUP' | 'STORE';
export type ObjectStatus = 'LIVE' | 'FUTURE' | 'DEPRECATED' | 'REMOVED';
export type Direction = 'OUTGOING' | 'BIDIRECTIONAL' | 'NONE';
export type LineStyle = 'SOLID' | 'DASHED' | 'DOTTED';
export type DiagramLevel =
	| 'CONTEXT'
	| 'CONTAINER'
	| 'COMPONENT'
	| 'CODE'
	| 'DEPLOYMENT'
	| 'DYNAMIC'
	| 'CUSTOM';

export interface ObjectTypeMeta {
	type: ObjectType;
	label: string;
	shortcut: string; // keyboard key
	color: string; // node accent / fill
	level: number; // C4 level the type primarily lives at
	shape: 'rect' | 'rounded' | 'cylinder' | 'group' | 'person';
}

export const OBJECT_TYPES: Record<ObjectType, ObjectTypeMeta> = {
	ACTOR: { type: 'ACTOR', label: 'Actor', shortcut: 'a', color: '#08427b', level: 0, shape: 'person' },
	SYSTEM: { type: 'SYSTEM', label: 'System', shortcut: 's', color: '#1168bd', level: 1, shape: 'rounded' },
	CONTAINER: { type: 'CONTAINER', label: 'Container', shortcut: 'c', color: '#438dd5', level: 2, shape: 'rounded' },
	COMPONENT: { type: 'COMPONENT', label: 'Component', shortcut: 'p', color: '#85bbf0', level: 3, shape: 'rect' },
	GROUP: { type: 'GROUP', label: 'Group', shortcut: 'g', color: '#94a3b8', level: 0, shape: 'group' },
	STORE: { type: 'STORE', label: 'Store', shortcut: 'd', color: '#438dd5', level: 2, shape: 'cylinder' }
};

export const OBJECT_TYPE_LIST = Object.values(OBJECT_TYPES);

export const STATUS_META: Record<ObjectStatus, { label: string; color: string }> = {
	LIVE: { label: 'Live', color: '#16a34a' },
	FUTURE: { label: 'Future', color: '#2563eb' },
	DEPRECATED: { label: 'Deprecated', color: '#d97706' },
	REMOVED: { label: 'Removed', color: '#dc2626' }
};

// Which child types can live inside a given parent (drill-down child diagram).
export const CHILD_TYPES: Record<ObjectType, ObjectType[]> = {
	ACTOR: [],
	SYSTEM: ['CONTAINER', 'STORE', 'GROUP'],
	CONTAINER: ['COMPONENT', 'STORE', 'GROUP'],
	COMPONENT: ['COMPONENT', 'GROUP'],
	GROUP: [],
	STORE: []
};

// Valid connection target types per source type.
export const VALID_CONNECTIONS: Record<ObjectType, ObjectType[]> = {
	ACTOR: ['SYSTEM', 'CONTAINER', 'COMPONENT'],
	SYSTEM: ['SYSTEM', 'CONTAINER', 'STORE', 'ACTOR'],
	CONTAINER: ['CONTAINER', 'COMPONENT', 'STORE', 'SYSTEM'],
	COMPONENT: ['COMPONENT', 'STORE', 'CONTAINER'],
	GROUP: [],
	STORE: ['STORE']
};

export function canConnect(source: ObjectType, target: ObjectType): boolean {
	return VALID_CONNECTIONS[source]?.includes(target) ?? false;
}

// The child diagram level for drilling into an object of a given type.
export const CHILD_DIAGRAM_LEVEL: Partial<Record<ObjectType, DiagramLevel>> = {
	SYSTEM: 'CONTAINER',
	CONTAINER: 'COMPONENT',
	COMPONENT: 'CODE'
};

export const DIAGRAM_LEVEL_LABEL: Record<DiagramLevel, string> = {
	CONTEXT: 'System Context',
	CONTAINER: 'Container',
	COMPONENT: 'Component',
	CODE: 'Code',
	DEPLOYMENT: 'Deployment',
	DYNAMIC: 'Dynamic',
	CUSTOM: 'Custom'
};
