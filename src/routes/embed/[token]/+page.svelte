<script lang="ts">
	import { SvelteFlowProvider } from '@xyflow/svelte';
	import DiagramCanvas from '$lib/components/canvas/DiagramCanvas.svelte';

	let { data } = $props();
</script>

<div class="h-full w-full">
	<SvelteFlowProvider>
		<DiagramCanvas
			initialNodes={data.diagram.nodes}
			initialEdges={data.diagram.edges}
			editable={false}
		/>
	</SvelteFlowProvider>
</div>
