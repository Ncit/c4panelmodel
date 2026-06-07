<script lang="ts">
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import DashboardNav from '$lib/components/layout/DashboardNav.svelte';
	import ProjectCard from '$lib/components/widgets/ProjectCard.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { relativeTime } from '$lib/utils/date';
	import { Plus, FolderOpen } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<DashboardShell
	user={data.user}
	workspaces={data.workspaces}
	currentWorkspaceId={data.currentWorkspaceId}
>
	{#snippet nav()}<DashboardNav />{/snippet}

	<div class="mx-auto max-w-5xl px-6 py-8">
		<div class="flex items-center justify-between">
			<div>
				<h1 class="text-2xl font-bold text-slate-900">Welcome back{data.user.name ? `, ${data.user.name.split(' ')[0]}` : ''} 👋</h1>
				<p class="mt-1 text-slate-500">Pick up where you left off.</p>
			</div>
			<Button href="/dashboard/projects?new=1"><Plus size={16} /> New project</Button>
		</div>

		<section class="mt-8">
			<div class="mb-3 flex items-center justify-between">
				<h2 class="text-sm font-semibold uppercase tracking-wide text-slate-500">Recent projects</h2>
				<a href="/dashboard/projects" class="text-sm text-blue-600 hover:underline">View all</a>
			</div>
			{#if data.projects.length}
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{#each data.projects as p}
						<ProjectCard project={p} />
					{/each}
				</div>
			{:else}
				<div class="grid place-items-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
					<FolderOpen size={36} class="text-slate-300" />
					<p class="mt-3 text-slate-500">No projects yet.</p>
					<Button href="/dashboard/projects?new=1" class="mt-4"><Plus size={16} /> Create your first project</Button>
				</div>
			{/if}
		</section>

		<section class="mt-10">
			<h2 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Recent activity</h2>
			{#if data.recentActivity.length}
				<ul class="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
					{#each data.recentActivity as a}
						<li class="flex items-center gap-3 px-4 py-2.5 text-sm">
							<span class="font-medium text-slate-700">{a.user}</span>
							<span class="text-slate-500">{a.type.toLowerCase()} a {a.entityType}</span>
							{#if a.metadata?.name}<span class="text-slate-400">— {a.metadata.name}</span>{/if}
							<span class="ml-auto text-xs text-slate-400">{relativeTime(a.createdAt)}</span>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="rounded-xl border border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-400">No activity yet.</p>
			{/if}
		</section>
	</div>
</DashboardShell>
