<script lang="ts">
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import DashboardNav from '$lib/components/layout/DashboardNav.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { relativeTime } from '$lib/utils/date';
	import { BellOff } from '@lucide/svelte';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
</script>

<DashboardShell user={data.user} workspaces={data.workspaces} currentWorkspaceId={data.currentWorkspaceId} notificationCount={data.notifications.filter((n) => !n.read).length}>
	{#snippet nav()}<DashboardNav />{/snippet}
	<div class="mx-auto max-w-3xl px-6 py-8">
		<div class="flex items-center justify-between">
			<h1 class="text-2xl font-bold text-slate-900">Notifications</h1>
			{#if data.notifications.some((n) => !n.read)}
				<form method="POST" action="?/markAllRead"><Button variant="outline" size="sm">Mark all read</Button></form>
			{/if}
		</div>
		{#if data.notifications.length}
			<ul class="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
				{#each data.notifications as n}
					<li class="flex items-start gap-3 px-4 py-3" class:bg-blue-50={!n.read}>
						<div class="mt-1.5 h-2 w-2 shrink-0 rounded-full" class:bg-blue-500={!n.read} class:bg-transparent={n.read}></div>
						<div class="flex-1">
							<div class="text-sm font-medium text-slate-800">{n.title}</div>
							{#if n.body}<div class="text-sm text-slate-500">{n.body}</div>{/if}
						</div>
						<span class="text-xs text-slate-400">{relativeTime(n.createdAt)}</span>
					</li>
				{/each}
			</ul>
		{:else}
			<div class="mt-12 grid place-items-center text-slate-400">
				<BellOff size={36} class="text-slate-300" />
				<p class="mt-3">You're all caught up.</p>
			</div>
		{/if}
	</div>
</DashboardShell>
