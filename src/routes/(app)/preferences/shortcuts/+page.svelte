<script lang="ts">
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import { SHORTCUT_GROUPS } from '$lib/constants/shortcuts';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
</script>

<DashboardShell user={data.user} workspaces={data.workspaces} currentWorkspaceId={data.currentWorkspaceId}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Keyboard shortcuts</h1>
		<div class="mt-6 space-y-6">
			{#each SHORTCUT_GROUPS as g}
				<div class="rounded-xl border border-slate-200 bg-white p-5">
					<h2 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">{g.group}</h2>
					<dl class="space-y-1.5">
						{#each g.shortcuts as s}
							<div class="flex items-center justify-between text-sm">
								<dt class="text-slate-600">{s.action}</dt>
								<dd><kbd class="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700">{s.keys}</kbd></dd>
							</div>
						{/each}
					</dl>
				</div>
			{/each}
		</div>
	</div>
</DashboardShell>
