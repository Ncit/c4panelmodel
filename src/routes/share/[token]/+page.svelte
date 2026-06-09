<script lang="ts">
	import { SvelteFlowProvider } from '@xyflow/svelte';
	import DiagramCanvas from '$lib/components/canvas/DiagramCanvas.svelte';

	let { data } = $props();
</script>

<div class="flex h-screen flex-col bg-white">
	<header class="flex items-center justify-between border-b border-slate-200 px-6 py-3">
		<div>
			<h1 class="text-lg font-semibold text-slate-800">{data.diagram.name}</h1>
			<p class="text-xs text-slate-500">{data.projectName}</p>
		</div>
		<span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">Shared View</span>
	</header>
	<div class="relative flex-1">
		<SvelteFlowProvider>
			<DiagramCanvas
				initialNodes={data.diagram.nodes}
				initialEdges={data.diagram.edges}
				editable={false}
			/>
		</SvelteFlowProvider>
	</div>
</div>
