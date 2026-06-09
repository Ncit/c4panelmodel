<script lang="ts">
	import { BaseEdge, EdgeLabel, getBezierPath, type EdgeProps } from '@xyflow/svelte';

	let {
		sourceX,
		sourceY,
		targetX,
		targetY,
		sourcePosition,
		targetPosition,
		markerEnd,
		markerStart,
		data,
		selected
	}: EdgeProps = $props();

	const d = $derived(
		data as { label?: string; technology?: string; lineStyle?: string; direction?: string; isImplied?: boolean; viaObjectId?: string | null } | undefined
	);

	const path = $derived(
		getBezierPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition })
	);
	const edgePath = $derived(path[0]);
	const labelX = $derived(path[1]);
	const labelY = $derived(path[2]);

	const dash = $derived(
		d?.lineStyle === 'DASHED' || d?.isImplied ? '6 4' : d?.lineStyle === 'DOTTED' ? '2 3' : undefined
	);

	const strokeColor = $derived(selected ? '#fbbf24' : d?.isImplied ? '#94a3b8' : '#64748b');
	const strokeOpacity = $derived(d?.isImplied ? 0.6 : 1);
</script>

<BaseEdge
	path={edgePath}
	{markerEnd}
	markerStart={d?.direction === 'BIDIRECTIONAL' ? markerStart : undefined}
	style="stroke:{strokeColor};stroke-width:{selected ? 2.5 : 1.5};opacity:{strokeOpacity};{dash ? `stroke-dasharray:${dash};` : ''}"
/>

{#if d?.label || d?.technology}
	<EdgeLabel x={labelX} y={labelY}>
		<div class="nodrag nopan rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] shadow-sm" class:border-slate-300={!!selected}>
			{#if d.label}<span class="text-slate-700" class:italic={d.isImplied}>{d.label}</span>{/if}
			{#if d.technology}<span class="ml-1 text-slate-400">[{d.technology}]</span>{/if}
			{#if d.isImplied}<span class="ml-1 text-[8px] text-slate-400">(implied)</span>{/if}
		</div>
	</EdgeLabel>
{:else if d?.isImplied}
	<EdgeLabel x={labelX} y={labelY}>
		<div class="nodrag nopan rounded border border-slate-200 bg-white/80 px-1 py-0.5 text-[8px] text-slate-400 italic shadow-sm">
			implied
		</div>
	</EdgeLabel>
{/if}
