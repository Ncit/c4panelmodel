<script lang="ts">
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { DIAGRAM_LEVEL_LABEL } from '$lib/constants/c4';
	import { relativeTime } from '$lib/utils/date';
	import { Boxes, Network, GitBranch, Workflow, ArrowRight } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const stats = [
		{ label: 'Objects', value: data.stats.objectCount, icon: Boxes },
		{ label: 'Connections', value: data.stats.connectionCount, icon: GitBranch },
		{ label: 'Diagrams', value: data.stats.diagramCount, icon: Network },
		{ label: 'Flows', value: data.stats.flowCount, icon: Workflow }
	];
	const firstDiagram = $derived(data.diagrams[0]);
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-4xl px-8 py-8">
		<div class="flex items-start justify-between">
			<div>
				<h1 class="text-2xl font-bold text-slate-900">{data.project.name}</h1>
				<p class="mt-1 text-slate-500">{data.project.description || 'No description'}</p>
			</div>
			{#if firstDiagram}
				<Button href="/project/{data.project.id}/diagram/{firstDiagram.id}">
					Open editor <ArrowRight size={16} />
				</Button>
			{/if}
		</div>

		<div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
			{#each stats as s}
				<div class="rounded-xl border border-slate-200 bg-white p-4">
					<s.icon size={18} class="text-slate-400" />
					<div class="mt-2 text-2xl font-bold text-slate-900">{s.value}</div>
					<div class="text-sm text-slate-500">{s.label}</div>
				</div>
			{/each}
		</div>

		<section class="mt-8">
			<h2 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Diagrams</h2>
			<ul class="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
				{#each data.recentDiagrams as d}
					<li>
						<a href="/project/{data.project.id}/diagram/{d.id}" class="flex items-center gap-3 px-4 py-3 hover:bg-slate-50">
							<Network size={16} class="text-slate-400" />
							<span class="font-medium text-slate-800">{d.name}</span>
							<Badge variant="blue">{DIAGRAM_LEVEL_LABEL[d.level]}</Badge>
							<span class="ml-auto text-xs text-slate-400">{relativeTime(d.updatedAt)}</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	</div>
</ProjectShell>
