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
		data as { label?: string; technology?: string; lineStyle?: string; direction?: string } | undefined
	);

	const path = $derived(
		getBezierPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition })
	);
	const edgePath = $derived(path[0]);
	const labelX = $derived(path[1]);
	const labelY = $derived(path[2]);

	const dash = $derived(
		d?.lineStyle === 'DASHED' ? '6 4' : d?.lineStyle === 'DOTTED' ? '2 3' : undefined
	);
</script>

<BaseEdge
	path={edgePath}
	{markerEnd}
	markerStart={d?.direction === 'BIDIRECTIONAL' ? markerStart : undefined}
	style="stroke:{selected ? '#fbbf24' : '#64748b'};stroke-width:{selected ? 2.5 : 1.5};{dash ? `stroke-dasharray:${dash};` : ''}"
/>

{#if d?.label || d?.technology}
	<EdgeLabel x={labelX} y={labelY}>
		<div class="nodrag nopan rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] shadow-sm">
			{#if d.label}<span class="text-slate-700">{d.label}</span>{/if}
			{#if d.technology}<span class="ml-1 text-slate-400">[{d.technology}]</span>{/if}
		</div>
	</EdgeLabel>
{/if}
