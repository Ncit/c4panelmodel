<script lang="ts">
	import WorkspaceShell from '$lib/components/layout/WorkspaceShell.svelte';
	import ComingSoon from '$lib/components/ui/ComingSoon.svelte';
	import type { LayoutData } from '../$types';
	let { data }: { data: LayoutData } = $props();
</script>
<WorkspaceShell user={data.user} workspaces={data.workspaces} workspaceId={data.workspace.id}>
	<div class="mx-auto max-w-3xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Teams</h1>
		<div class="mt-6"><ComingSoon title="Team management" note="Create teams, assign members, and use teams as object owners. The data model is in place; the UI is on the roadmap." /></div>
	</div>
</WorkspaceShell>
