<script lang="ts">
	import '@xyflow/svelte/dist/style.css';
	import {
		SvelteFlow,
		Background,
		Controls,
		MiniMap,
		MarkerType,
		type Node,
		type Edge,
		type Connection
	} from '@xyflow/svelte';
	import C4Node from './nodes/C4Node.svelte';
	import GroupNode from './nodes/GroupNode.svelte';
	import C4Edge from './edges/C4Edge.svelte';
	import { OBJECT_TYPES, type ObjectType } from '$lib/constants/c4';
	import { tagFilter } from '$lib/stores/tagFilter.svelte';

	interface NodeInput {
		id: string;
		x: number;
		y: number;
		width?: number | null;
		height?: number | null;
		object: {
			id: string;
			name: string;
			type: ObjectType;
			status: string;
			isExternal: boolean;
			displayDescription?: string | null;
			technologies?: string[];
			tagColors?: string[];
		};
	}
	interface EdgeInput {
		id: string;
		source: string;
		target: string;
		label?: string | null;
		technology?: string | null;
		direction?: string;
		lineStyle?: string;
		isImplied?: boolean;
		viaObjectId?: string | null;
	}

	interface TagData {
		id: string;
		name: string;
		color: string;
		objectIds: string[];
	}

	interface Props {
		initialNodes: NodeInput[];
		initialEdges: EdgeInput[];
		viewport?: { x: number; y: number; zoom: number } | null;
		editable?: boolean;
		tagData?: TagData[];
		onselect?: (sel: { nodes: string[]; edges: string[] }) => void;
		onconnect?: (c: { source: string; target: string }) => void;
		onmove?: (positions: { objectId: string; x: number; y: number }[]) => void;
		ondrilldown?: (objectId: string) => void;
		onpanechange?: (v: { x: number; y: number; zoom: number }) => void;
		ondropobject?: (objectId: string, x: number, y: number) => void;
	}

	let {
		initialNodes,
		initialEdges,
		viewport = null,
		editable = true,
		tagData = [],
		onselect,
		onconnect,
		onmove,
		ondrilldown,
		onpanechange,
		ondropobject
	}: Props = $props();

	const nodeTypes = { c4: C4Node, group: GroupNode } as any;
	const edgeTypes = { c4: C4Edge } as any;

	function toFlowNode(n: NodeInput): Node {
		return {
			id: n.id,
			type: n.object.type === 'GROUP' ? 'group' : 'c4',
			position: { x: n.x, y: n.y },
			data: { ...n.object },
			...(n.object.type === 'GROUP' ? { width: n.width ?? 280, height: n.height ?? 180, zIndex: -1 } : {})
		};
	}
	function toFlowEdge(e: EdgeInput): Edge {
		const isImplied = e.isImplied ?? false;
		return {
			id: e.id,
			source: e.source,
			target: e.target,
			type: 'c4',
			markerEnd: e.direction === 'NONE' ? undefined : { type: MarkerType.ArrowClosed, color: isImplied ? '#94a3b8' : '#64748b' },
			markerStart: e.direction === 'BIDIRECTIONAL' ? { type: MarkerType.ArrowClosed, color: isImplied ? '#94a3b8' : '#64748b' } : undefined,
			style: isImplied ? 'stroke-dasharray: 6 3; opacity: 0.6' : undefined,
			data: { label: e.label, technology: e.technology, direction: e.direction, lineStyle: isImplied ? 'DASHED' : e.lineStyle, isImplied, viaObjectId: e.viaObjectId }
		};
	}

	// Tag-based visibility filtering.
	const hiddenObjectIds = $derived.by(() => {
		if (!tagData.length) return new Set<string>();
		const hidden = new Set<string>();
		const hiddenTags = tagFilter.getHiddenTagIds();
		if (!hiddenTags.length) return hidden;
		// Build tag -> objectIds map.
		const tagObjectMap = new Map(tagData.map((t) => [t.id, new Set(t.objectIds)]));
		// For each node, check if any hidden tag applies to it.
		for (const n of initialNodes) {
			for (const tagId of hiddenTags) {
				const objs = tagObjectMap.get(tagId);
				if (objs?.has(n.object.id)) {
					hidden.add(n.id);
					break;
				}
			}
		}
		return hidden;
	});

	let nodes = $state.raw<Node[]>(initialNodes.map(toFlowNode));
	let edges = $state.raw<Edge[]>(initialEdges.map(toFlowEdge));

	// Re-sync when the loaded diagram changes (navigation / drill).
	let lastSig = $state('');
	$effect(() => {
		const sig = initialNodes.map((n) => n.id).join(',') + '|' + initialEdges.map((e) => e.id).join(',');
		if (sig !== lastSig) {
			lastSig = sig;
			nodes = initialNodes.map(toFlowNode);
			edges = initialEdges.map(toFlowEdge);
		}
	});

	// Apply tag visibility filtering to nodes.
	$effect(() => {
		const hidden = hiddenObjectIds;
		if (hidden.size === 0) {
			// Show all.
			nodes = initialNodes.map(toFlowNode);
		} else {
			nodes = initialNodes.map((n) => {
				const flowNode = toFlowNode(n);
				if (hidden.has(n.id)) {
					return { ...flowNode, hidden: true };
				}
				return flowNode;
			});
		}
	});

	function handleConnect(conn: Connection) {
		if (!editable) return;
		onconnect?.({ source: conn.source, target: conn.target });
	}

	function emitSelection() {
		onselect?.({
			nodes: nodes.filter((n) => n.selected).map((n) => n.id),
			edges: edges.filter((e) => e.selected).map((e) => e.id)
		});
	}

	let saveTimer: ReturnType<typeof setTimeout> | undefined;
	function scheduleSave() {
		if (!editable) return;
		clearTimeout(saveTimer);
		saveTimer = setTimeout(() => {
			onmove?.(nodes.map((n) => ({ objectId: n.id, x: n.position.x, y: n.position.y })));
		}, 600);
	}

	// Manual double-click detection (SvelteFlow 1.x has no onnodedoubleclick).
	let lastClick = { id: '', t: 0 };
	function handleNodeClick({ node }: { node: Node }) {
		const now = Date.now();
		if (lastClick.id === node.id && now - lastClick.t < 350) {
			ondrilldown?.(node.id);
			lastClick = { id: '', t: 0 };
		} else {
			lastClick = { id: node.id, t: now };
		}
		emitSelection();
	}

	// expose a method to add a node imperatively
	export function addNode(n: NodeInput) {
		nodes = [...nodes, toFlowNode(n)];
	}
	export function removeNode(id: string) {
		nodes = nodes.filter((n) => n.id !== id);
		edges = edges.filter((e) => e.source !== id && e.target !== id);
	}
	export function addEdge(e: EdgeInput) {
		edges = [...edges, toFlowEdge(e)];
	}
	export function removeEdge(id: string) {
		edges = edges.filter((e) => e.id !== id);
	}
	/** Update node positions from an external source (e.g. realtime). */
	export function updateNodePositions(positions: { objectId: string; x: number; y: number }[]) {
		const map = new Map(positions.map((p) => [p.objectId, p]));
		nodes = nodes.map((n) => {
			const p = map.get(n.id);
			return p ? { ...n, position: { x: p.x, y: p.y } } : n;
		});
	}
	/** Full re-sync from server data. */
	export function resync(newNodes: NodeInput[], newEdges: EdgeInput[]) {
		nodes = newNodes.map(toFlowNode);
		edges = newEdges.map(toFlowEdge);
	}

	// --- drag-and-drop from sidebar ---
	let wrapperEl: HTMLDivElement | undefined = $state();

	function handleDragOver(e: DragEvent) {
		if (e.dataTransfer?.types.includes('application/c4-object-id')) {
			e.preventDefault();
			if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
		}
	}

	function handleDrop(e: DragEvent) {
		const objectId = e.dataTransfer?.getData('application/c4-object-id');
		if (!objectId || !editable || !wrapperEl) return;
		e.preventDefault();
		const rect = wrapperEl.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		ondropobject?.(objectId, x, y);
	}
</script>

<div class="h-full w-full" bind:this={wrapperEl} ondragover={handleDragOver} ondrop={handleDrop}>
	<SvelteFlow
		bind:nodes
		bind:edges
		{nodeTypes}
		{edgeTypes}
		fitView={!viewport}
		initialViewport={viewport ?? undefined}
		nodesDraggable={editable}
		nodesConnectable={editable}
		elementsSelectable={true}
		minZoom={0.1}
		maxZoom={2.5}
		deleteKey={null}
		onconnect={handleConnect}
		onnodedragstop={scheduleSave}
		onnodeclick={handleNodeClick}
		onedgeclick={emitSelection}
		onpaneclick={emitSelection}
		onmoveend={(_e, vp) => onpanechange?.(vp)}
		proOptions={{ hideAttribution: true }}
	>
		<Background gap={16} />
		<Controls />
		<MiniMap
			pannable
			zoomable
			nodeColor={(n: Node) => OBJECT_TYPES[(n.data as any)?.type as ObjectType]?.color ?? '#94a3b8'}
		/>
	</SvelteFlow>
</div>
