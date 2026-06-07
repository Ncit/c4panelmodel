<script lang="ts">
	import type { NodeProps } from '@xyflow/svelte';
	let { data, selected }: NodeProps = $props();
	const d = $derived(data as { name: string });
</script>

<div
	class="h-full w-full rounded-lg border-2 border-dashed bg-slate-400/5"
	class:border-amber-400={selected}
	class:border-slate-400={!selected}
	style="min-width:240px;min-height:160px"
>
	<div class="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{d.name}</div>
</div>
