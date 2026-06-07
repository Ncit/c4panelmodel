<script lang="ts">
	import { enhance } from '$app/forms';
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let theme = $state(data.user.theme ?? 'system');
	const themes = ['light', 'dark', 'system'];
</script>

<DashboardShell user={data.user} workspaces={data.workspaces} currentWorkspaceId={data.currentWorkspaceId}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Preferences</h1>

		<form
			method="POST"
			action="?/theme"
			use:enhance={() => async ({ update, result }) => {
				await update({ reset: false });
				if (result.type === 'success') toasts.success('Theme saved');
			}}
			class="mt-6 rounded-xl border border-slate-200 bg-white p-6"
		>
			<h2 class="font-semibold text-slate-800">Theme</h2>
			<div class="mt-3 flex gap-2">
				{#each themes as t}
					<label class="cursor-pointer rounded-lg border px-4 py-2 text-sm capitalize" class:border-blue-500={theme === t} class:bg-blue-50={theme === t} class:border-slate-200={theme !== t}>
						<input type="radio" name="theme" value={t} bind:group={theme} class="sr-only" onchange={(e) => e.currentTarget.form?.requestSubmit()} />
						{t}
					</label>
				{/each}
			</div>
			<p class="mt-3 text-xs text-slate-400">Dark theme rendering is a planned enhancement; preference is saved.</p>
		</form>

		<div class="mt-6 rounded-xl border border-slate-200 bg-white p-6">
			<h2 class="font-semibold text-slate-800">Keyboard shortcuts</h2>
			<a href="/preferences/shortcuts" class="mt-2 inline-block text-sm text-blue-600 hover:underline">View all shortcuts →</a>
		</div>
	</div>
</DashboardShell>
