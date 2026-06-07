<script lang="ts">
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import DashboardNav from '$lib/components/layout/DashboardNav.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { Layers } from '@lucide/svelte';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();

	const templates = [
		{ name: 'Blank Landscape', desc: 'Start from an empty system context.', cat: 'C4' },
		{ name: 'Microservices', desc: 'API gateway + services + datastores.', cat: 'Industry' },
		{ name: 'Web + Mobile + API', desc: 'Classic 3-tier client/server.', cat: 'Industry' },
		{ name: 'Event-Driven', desc: 'Producers, brokers, consumers.', cat: 'Industry' },
		{ name: 'Data Platform', desc: 'Ingestion, lake, warehouse, BI.', cat: 'Industry' }
	];
</script>

<DashboardShell user={data.user} workspaces={data.workspaces} currentWorkspaceId={data.currentWorkspaceId}>
	{#snippet nav()}<DashboardNav />{/snippet}
	<div class="mx-auto max-w-5xl px-6 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Templates</h1>
		<p class="mt-1 text-slate-500">Jump-start a project from a structure. <span class="text-amber-600">(Applying templates is a preview — creates a blank project for now.)</span></p>
		<div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each templates as t}
				<div class="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
					<div class="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-600"><Layers size={20} /></div>
					<div class="text-xs font-medium uppercase tracking-wide text-slate-400">{t.cat}</div>
					<h3 class="mt-0.5 font-semibold text-slate-900">{t.name}</h3>
					<p class="mt-1 flex-1 text-sm text-slate-500">{t.desc}</p>
					<Button href="/dashboard/projects?new=1" variant="outline" size="sm" class="mt-3">Use template</Button>
				</div>
			{/each}
		</div>
	</div>
</DashboardShell>
