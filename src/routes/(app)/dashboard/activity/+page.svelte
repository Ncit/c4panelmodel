<script lang="ts">
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import DashboardNav from '$lib/components/layout/DashboardNav.svelte';
	import { relativeTime } from '$lib/utils/date';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
</script>

<DashboardShell user={data.user} workspaces={data.workspaces} currentWorkspaceId={data.currentWorkspaceId}>
	{#snippet nav()}<DashboardNav />{/snippet}
	<div class="mx-auto max-w-3xl px-6 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Activity</h1>
		{#if data.activity.length}
			<ul class="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
				{#each data.activity as a}
					<li class="flex items-center gap-3 px-4 py-3 text-sm">
						<span class="font-medium text-slate-700">{a.user}</span>
						<span class="text-slate-500">{a.type.toLowerCase()} a {a.entityType}</span>
						<span class="text-slate-400">in {a.project}</span>
						<span class="ml-auto text-xs text-slate-400">{relativeTime(a.createdAt)}</span>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="mt-12 text-center text-slate-400">No activity yet.</p>
		{/if}
	</div>
</DashboardShell>
