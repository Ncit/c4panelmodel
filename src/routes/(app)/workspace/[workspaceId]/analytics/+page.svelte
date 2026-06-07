<script lang="ts">
	import WorkspaceShell from '$lib/components/layout/WorkspaceShell.svelte';
	import ComingSoon from '$lib/components/ui/ComingSoon.svelte';
	import type { LayoutData } from '../$types';
	let { data }: { data: LayoutData } = $props();
</script>
<WorkspaceShell user={data.user} workspaces={data.workspaces} workspaceId={data.workspace.id}>
	<div class="mx-auto max-w-4xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Analytics</h1>
		<div class="mt-6"><ComingSoon title="Usage analytics" note="Active users, diagram views, edit activity and popular objects over time." /></div>
	</div>
</WorkspaceShell>
