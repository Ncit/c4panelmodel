<script lang="ts">
	import { ChevronRight } from '@lucide/svelte';

	interface Crumb {
		label: string;
		diagramId: string | null;
		level: string;
	}
	interface Props {
		crumbs: Crumb[];
		projectId: string;
		projectName: string;
	}
	let { crumbs, projectId, projectName }: Props = $props();
</script>

<nav class="flex items-center gap-1 text-sm">
	<a href="/project/{projectId}" class="text-slate-500 hover:text-slate-700">{projectName}</a>
	{#each crumbs as c, i}
		<ChevronRight size={14} class="text-slate-300" />
		{#if i === crumbs.length - 1}
			<span class="font-medium text-slate-900">{c.label}</span>
		{:else}
			<a href="/project/{projectId}/diagram/{c.diagramId}" class="text-slate-500 hover:text-slate-700">{c.label}</a>
		{/if}
	{/each}
</nav>
