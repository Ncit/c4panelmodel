<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { Upload } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let loading = $state(false);
	let fileName = $state('');
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Import</h1>
		<p class="mt-1 text-slate-500">Import a C4Panel JSON export into a new project in this workspace.</p>

		<form
			method="POST"
			enctype="multipart/form-data"
			use:enhance={() => {
				loading = true;
				return async ({ update }) => {
					await update();
					loading = false;
				};
			}}
			class="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6"
		>
			{#if form?.error}<div class="rounded bg-red-50 px-3 py-2 text-sm text-red-700">{form.error}</div>{/if}
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="name">New project name (optional)</label>
				<Input id="name" name="name" placeholder="Defaults to name in the file" />
			</div>
			<label class="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 px-6 py-10 text-center hover:border-blue-400">
				<Upload size={28} class="text-slate-400" />
				<span class="text-sm text-slate-600">{fileName || 'Click to choose a .json file'}</span>
				<input type="file" name="file" accept="application/json,.json" class="sr-only" onchange={(e) => (fileName = (e.currentTarget.files?.[0]?.name ?? ''))} required />
			</label>
			<Button type="submit" class="w-full" disabled={loading}>{loading ? 'Importing…' : 'Import as new project'}</Button>
		</form>
	</div>
</ProjectShell>
