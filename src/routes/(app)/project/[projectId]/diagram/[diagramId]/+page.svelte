<script lang="ts">
	import { SvelteFlowProvider } from '@xyflow/svelte';
	import { goto, invalidateAll } from '$app/navigation';
	import TopBar from '$lib/components/layout/TopBar.svelte';
	import DiagramCanvas from '$lib/components/canvas/DiagramCanvas.svelte';
	import Toolbar from '$lib/components/canvas/controls/Toolbar.svelte';
	import PresenceAvatars from '$lib/components/canvas/PresenceAvatars.svelte';
	import EditorSidePanel from '$lib/components/canvas/EditorSidePanel.svelte';
	import PropertiesPanel from '$lib/components/canvas/PropertiesPanel.svelte';
	import Breadcrumb from '$lib/components/navigation/Breadcrumb.svelte';
	import TagBar from '$lib/components/canvas/TagBar.svelte';
	import FlowEditor from '$lib/components/canvas/FlowEditor.svelte';
	import FlowPlayer from '$lib/components/canvas/FlowPlayer.svelte';
	import { flowPlayer, type FlowData } from '$lib/stores/flowPlayer.svelte';
	import { api } from '$lib/api';
	import { toasts } from '$lib/stores/toast.svelte';
	import { realtime } from '$lib/stores/realtime.svelte';
	import { OBJECT_TYPES, type ObjectType } from '$lib/constants/c4';
	import { onMount, onDestroy } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let canvas: DiagramCanvas | undefined = $state();
	let selection = $state<any>(null);
	let flowPanelOpen = $state(false);

	const editable = $derived(data.canEdit);

	// --- selection resolution ---
	function handleSelect(sel: { nodes: string[]; edges: string[] }) {
		if (sel.nodes.length === 1) {
			const n = data.nodes.find((x) => x.id === sel.nodes[0]);
			if (n) {
				selection = {
					kind: 'object',
					id: n.object.id,
					name: n.object.name,
					type: n.object.type,
					status: n.object.status,
					isExternal: n.object.isExternal,
					displayDescription: n.object.displayDescription
				};
				return;
			}
		}
		if (sel.edges.length === 1) {
			const e = data.edges.find((x) => x.id === sel.edges[0]);
			if (e) {
				selection = {
					kind: 'connection',
					id: e.id,
					label: e.label,
					technology: e.technology,
					direction: e.direction,
					lineStyle: e.lineStyle
				};
				return;
			}
		}
		selection = null;
	}

	// --- create object ---
	async function createObject(type: ObjectType) {
		if (!editable) return;
		try {
			const { object } = await api.createObject(data.project.id, {
				type,
				name: OBJECT_TYPES[type].label,
				parentId: data.diagram.parentObjectId ?? null,
				diagramId: data.diagram.id,
				x: 200 + Math.random() * 200,
				y: 160 + Math.random() * 160
			});
			await invalidateAll();
			realtime.broadcast('object-created', { objectId: object.id, type });
			toasts.success(`${OBJECT_TYPES[type].label} created`);
		} catch (e) {
			toasts.error('Create failed: ' + (e as Error).message);
		}
	}

	// --- connect ---
	async function handleConnect(c: { source: string; target: string }) {
		try {
			await api.createConnection(data.project.id, {
				sourceId: c.source,
				targetId: c.target,
				diagramId: data.diagram.id
			});
			await invalidateAll();
			realtime.broadcast('connection-created', { source: c.source, target: c.target });
		} catch (e) {
			toasts.error('Connect failed: ' + (e as Error).message);
		}
	}

	// --- move (persist positions) ---
	async function handleMove(positions: { objectId: string; x: number; y: number }[]) {
		try {
			await api.savePositions(data.diagram.id, { positions });
			realtime.broadcast('node-move', { positions });
		} catch {
			/* silent */
		}
	}

	// --- drill down ---
	async function drilldown(objectId: string) {
		try {
			const res = await api.drilldown(objectId);
			if (res.drillable) {
				await goto(`/project/${data.project.id}/diagram/${res.diagramId}`);
			} else {
				toasts.info('This object type has no deeper level.');
			}
		} catch (e) {
			toasts.error('Drill-down failed: ' + (e as Error).message);
		}
	}

	// --- delete ---
	async function handleDelete(kind: 'object' | 'connection', id: string) {
		try {
			if (kind === 'object') await api.deleteObject(data.project.id, id);
			else await api.deleteConnection(data.project.id, id);
			selection = null;
			await invalidateAll();
			realtime.broadcast(kind === 'object' ? 'object-deleted' : 'connection-deleted', { id });
			toasts.success('Deleted');
		} catch (e) {
			toasts.error('Delete failed: ' + (e as Error).message);
		}
	}

	function saveViewport(vp: { x: number; y: number; zoom: number }) {
		api.savePositions(data.diagram.id, { viewport: vp }).catch(() => {});
	}

	// --- drag from sidebar: add existing object to diagram ---
	async function handleDropObject(objectId: string, x: number, y: number) {
		if (!editable) return;
		try {
			await api.addNodeToDiagram(data.diagram.id, { objectId, x, y });
			await invalidateAll();
			realtime.broadcast('object-created', { objectId });
		} catch (e) {
			toasts.error('Add to diagram failed: ' + (e as Error).message);
		}
	}

	// --- flow management ---
	async function handleFlowSelect(flowId: string) {
		try {
			const result = await api.flowAction(data.project.id, { action: 'get', flowId });
			if (result.flow) {
				flowPlayer.loadFlow(result as FlowData);
				flowPanelOpen = true;
			}
		} catch (e) {
			toasts.error('Load flow failed: ' + (e as Error).message);
		}
	}

	async function handleCreateFlow() {
		try {
			const result = await api.flowAction(data.project.id, { action: 'create', name: 'New Flow', diagramId: data.diagram.id });
			if (result.flow) {
				await invalidateAll();
				const full = await api.flowAction(data.project.id, { action: 'get', flowId: result.flow.id });
				if (full.flow) {
					flowPlayer.loadFlow(full as FlowData);
					flowPanelOpen = true;
					flowPlayer.toggleEditMode();
				}
			}
		} catch (e) {
			toasts.error('Create flow failed: ' + (e as Error).message);
		}
	}

	function handleCloseFlow() {
		flowPlayer.unload();
		flowPanelOpen = false;
	}

	// --- realtime collaboration ---
	onMount(() => {
		realtime.subscribe(
			`diagram:${data.diagram.id}`,
			{
				'node-move': (payload) => {
					const p = payload as { positions: { objectId: string; x: number; y: number }[] };
					canvas?.updateNodePositions(p.positions);
				},
				'object-created': () => invalidateAll(),
				'object-updated': () => invalidateAll(),
				'object-deleted': () => invalidateAll(),
				'connection-created': () => invalidateAll(),
				'connection-deleted': () => invalidateAll()
			},
			data.user.id,
			{ user_id: data.user.id, user_name: data.user.name ?? data.user.email }
		);
	});

	onDestroy(() => {
		realtime.unsubscribe();
	});

	// --- keyboard shortcuts ---
	onMount(() => {
		function onKey(e: KeyboardEvent) {
			const tag = (e.target as HTMLElement)?.tagName;
			if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
			if (!editable) return;
			const k = e.key.toLowerCase();
			const typeByKey = Object.values(OBJECT_TYPES).find((t) => t.shortcut === k);
			if (typeByKey && !e.metaKey && !e.ctrlKey) {
				e.preventDefault();
				createObject(typeByKey.type);
			} else if ((e.key === 'Delete' || e.key === 'Backspace') && selection) {
				e.preventDefault();
				handleDelete(selection.kind, selection.id);
			} else if (e.key === 'Enter' && selection?.kind === 'object') {
				e.preventDefault();
				drilldown(selection.id);
			}
		}
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

<div class="flex h-full flex-col bg-slate-50">
	<TopBar
		user={data.user}
		workspaces={data.workspaces}
		currentProject={data.project}
		projects={data.projectsList}
	/>

	<div class="flex min-h-0 flex-1">
		<!-- Left side panel -->
		<aside class="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
			<EditorSidePanel
				projectId={data.project.id}
				currentDiagramId={data.diagram.id}
				diagrams={data.diagrams}
				objects={data.allObjects}
				flows={data.flows}
				onDropObject={handleDropObject}
				onFlowSelect={handleFlowSelect}
				onCreateFlow={handleCreateFlow}
			/>
		</aside>

		<!-- Canvas area -->
		<div class="relative flex min-w-0 flex-1 flex-col">
			<div class="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-2">
				<Breadcrumb crumbs={data.breadcrumb} projectId={data.project.id} projectName={data.project.name} />
			</div>

			<div class="relative min-h-0 flex-1 flex flex-col">
				{#key data.diagram.id}
					<SvelteFlowProvider>
						<DiagramCanvas
							bind:this={canvas}
							initialNodes={data.nodes}
							initialEdges={data.edges}
							viewport={data.diagram.viewport}
							{editable}
							tagData={data.tags}
							onselect={handleSelect}
							onconnect={handleConnect}
							onmove={handleMove}
							ondrilldown={drilldown}
							onpanechange={saveViewport}
							ondropobject={handleDropObject}
						/>
					</SvelteFlowProvider>
				{/key}

				<!-- Flow playback overlay -->
				{#if flowPlayer.hasFlow && !flowPlayer.editMode}
					<FlowPlayer onedit={() => flowPlayer.toggleEditMode()} onclose={handleCloseFlow} />
				{/if}
			
				{#if data.tags.length > 0 && !flowPlayer.hasFlow}
					<TagBar tags={data.tags} />
				{/if}

				{#if editable}
					<div class="absolute left-1/2 top-3 z-10 -translate-x-1/2">
						<Toolbar oncreate={createObject} />
					</div>
				{/if}

				<!-- Presence indicators -->
				<div class="absolute right-3 top-3 z-10">
					<PresenceAvatars currentUserId={data.user.id} />
				</div>
			</div>
		</div>

		<!-- Right panel: flow editor or properties -->
		<aside class="w-80 shrink-0 border-l border-slate-200 bg-white">
			{#if flowPanelOpen && flowPlayer.hasFlow}
				<FlowEditor
					projectId={data.project.id}
					objects={data.allObjects.map((o) => ({ id: o.id, name: o.name, type: o.type }))}
					onclose={handleCloseFlow}
					onchange={() => invalidateAll()}
				/>
			{:else}
				<PropertiesPanel
					projectId={data.project.id}
					{selection}
					{editable}
					allTags={data.tags}
					allObjects={data.allObjects.map((o) => ({ id: o.id, name: o.name, type: o.type }))}
					onchange={() => invalidateAll()}
					ondelete={handleDelete}
				/>
			{/if}
		</aside>
	</div>
</div>
