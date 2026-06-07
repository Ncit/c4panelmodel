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
	}

	interface Props {
		initialNodes: NodeInput[];
		initialEdges: EdgeInput[];
		viewport?: { x: number; y: number; zoom: number } | null;
		editable?: boolean;
		onselect?: (sel: { nodes: string[]; edges: string[] }) => void;
		onconnect?: (c: { source: string; target: string }) => void;
		onmove?: (positions: { objectId: string; x: number; y: number }[]) => void;
		ondrilldown?: (objectId: string) => void;
		onpanechange?: (v: { x: number; y: number; zoom: number }) => void;
	}

	let {
		initialNodes,
		initialEdges,
		viewport = null,
		editable = true,
		onselect,
		onconnect,
		onmove,
		ondrilldown,
		onpanechange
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
		return {
			id: e.id,
			source: e.source,
			target: e.target,
			type: 'c4',
			markerEnd: e.direction === 'NONE' ? undefined : { type: MarkerType.ArrowClosed, color: '#64748b' },
			markerStart: e.direction === 'BIDIRECTIONAL' ? { type: MarkerType.ArrowClosed, color: '#64748b' } : undefined,
			data: { label: e.label, technology: e.technology, direction: e.direction, lineStyle: e.lineStyle }
		};
	}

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
</script>

<div class="h-full w-full">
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
