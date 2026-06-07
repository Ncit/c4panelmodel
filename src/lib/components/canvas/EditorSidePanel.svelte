<script lang="ts">
	import { OBJECT_TYPES, DIAGRAM_LEVEL_LABEL, type ObjectType } from '$lib/constants/c4';
	import { Network, Boxes, Workflow } from '@lucide/svelte';

	interface DiagramItem {
		id: string;
		name: string;
		level: string;
		parentObjectId: string | null;
	}
	interface ObjItem {
		id: string;
		name: string;
		type: ObjectType;
		parentId: string | null;
	}
	interface FlowItem {
		id: string;
		name: string;
	}

	interface Props {
		projectId: string;
		currentDiagramId: string;
		diagrams: DiagramItem[];
		objects: ObjItem[];
		flows: FlowItem[];
		onObjectClick?: (id: string) => void;
	}
	let { projectId, currentDiagramId, diagrams, objects, flows, onObjectClick }: Props = $props();

	let tab = $state<'diagrams' | 'model' | 'flows'>('diagrams');

	// Build a top-level object tree (roots = no parent).
	const roots = $derived(objects.filter((o) => !o.parentId));
	function childrenOf(id: string) {
		return objects.filter((o) => o.parentId === id);
	}

	const tabs = [
		{ id: 'diagrams' as const, label: 'Diagrams', icon: Network },
		{ id: 'model' as const, label: 'Model', icon: Boxes },
		{ id: 'flows' as const, label: 'Flows', icon: Workflow }
	];
</script>

<div class="flex h-full flex-col">
	<div class="flex border-b border-slate-200">
		{#each tabs as t}
			<button
				class="flex flex-1 items-center justify-center gap-1.5 py-2.5 text-xs font-medium"
				class:text-blue-600={tab === t.id}
				class:border-b-2={tab === t.id}
				class:border-blue-600={tab === t.id}
				class:text-slate-500={tab !== t.id}
				onclick={() => (tab = t.id)}
			>
				<t.icon size={14} />
				{t.label}
			</button>
		{/each}
	</div>

	<div class="flex-1 overflow-auto p-2">
		{#if tab === 'diagrams'}
			<ul class="space-y-0.5">
				{#each diagrams as d}
					<li>
						<a
							href="/project/{projectId}/diagram/{d.id}"
							class="flex items-center gap-2 rounded px-2 py-1.5 text-sm"
							class:bg-blue-50={d.id === currentDiagramId}
							class:text-blue-700={d.id === currentDiagramId}
							class:text-slate-700={d.id !== currentDiagramId}
							class:hover:bg-slate-100={d.id !== currentDiagramId}
						>
							<Network size={14} class="shrink-0 text-slate-400" />
							<span class="truncate">{d.name}</span>
							<span class="ml-auto shrink-0 text-[10px] text-slate-400">{DIAGRAM_LEVEL_LABEL[d.level as keyof typeof DIAGRAM_LEVEL_LABEL]}</span>
						</a>
					</li>
				{/each}
			</ul>
		{:else if tab === 'model'}
			{#if roots.length}
				<ul class="space-y-0.5">
					{#each roots as o}
						{@render objectRow(o, 0)}
					{/each}
				</ul>
			{:else}
				<p class="px-2 py-4 text-center text-xs text-slate-400">No objects yet.</p>
			{/if}
		{:else}
			{#if flows.length}
				<ul class="space-y-0.5">
					{#each flows as f}
						<li>
							<a href="/project/{projectId}/flows?flow={f.id}" class="flex items-center gap-2 rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-100">
								<Workflow size={14} class="text-slate-400" />
								<span class="truncate">{f.name}</span>
							</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="px-2 py-4 text-center text-xs text-slate-400">No flows yet.</p>
			{/if}
		{/if}
	</div>
</div>

{#snippet objectRow(o: ObjItem, depth: number)}
	<li>
		<button
			class="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-sm text-slate-700 hover:bg-slate-100"
			style="padding-left:{8 + depth * 14}px"
			onclick={() => onObjectClick?.(o.id)}
		>
			<span class="h-2.5 w-2.5 shrink-0 rounded-sm" style="background:{OBJECT_TYPES[o.type].color}"></span>
			<span class="truncate">{o.name}</span>
		</button>
		{#each childrenOf(o.id) as child}
			{@render objectRow(child, depth + 1)}
		{/each}
	</li>
{/snippet}
