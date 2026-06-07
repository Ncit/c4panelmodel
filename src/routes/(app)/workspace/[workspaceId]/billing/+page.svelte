<script lang="ts">
	import WorkspaceShell from '$lib/components/layout/WorkspaceShell.svelte';
	import type { LayoutData } from '../$types';
	let { data }: { data: LayoutData } = $props();
	const plans = [
		{ name: 'Free', price: '$0', features: ['2 workspaces', '2 projects each', 'Public share links'] },
		{ name: 'Team', price: '$8/user', features: ['Unlimited projects', 'Password-protected links', 'Version history'] },
		{ name: 'Enterprise', price: 'Contact us', features: ['SSO / SAML', 'On-premise', 'White-labeling'] }
	];
</script>
<WorkspaceShell user={data.user} workspaces={data.workspaces} workspaceId={data.workspace.id}>
	<div class="mx-auto max-w-4xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Billing</h1>
		<p class="mt-1 text-slate-500">Current plan: <span class="font-medium capitalize">{data.workspace.plan}</span>. <span class="text-amber-600">(Payments are not wired up in this build.)</span></p>
		<div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
			{#each plans as p}
				<div class="rounded-xl border bg-white p-6" class:border-blue-500={p.name.toLowerCase() === data.workspace.plan}>
					<h3 class="font-semibold text-slate-900">{p.name}</h3>
					<div class="mt-1 text-2xl font-bold text-slate-900">{p.price}</div>
					<ul class="mt-4 space-y-1.5 text-sm text-slate-600">
						{#each p.features as f}<li>· {f}</li>{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</WorkspaceShell>
