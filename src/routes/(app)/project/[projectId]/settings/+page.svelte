<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let name = $state(data.settings.name);
	let description = $state(data.settings.description);
	let confirmName = $state('');

	$effect(() => {
		if (form?.message) toasts.success(form.message);
	});
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Project settings</h1>
		<p class="mt-1 text-slate-500">Manage this project's details and lifecycle.</p>

		<div class="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
			<span>{data.settings.counts.objects} objects</span>
			<span>{data.settings.counts.connections} connections</span>
			<span>{data.settings.counts.diagrams} diagrams</span>
			<span>{data.settings.counts.flows} flows</span>
		</div>

		<!-- General -->
		<form method="POST" action="?/update" use:enhance class="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-5">
			<h2 class="text-sm font-semibold text-slate-700">General</h2>
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="name">Name</label>
				<Input id="name" name="name" bind:value={name} />
			</div>
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="description">Description</label>
				<textarea id="description" name="description" bind:value={description} rows="3" class="w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-400"></textarea>
			</div>
			{#if form?.error}<p class="text-sm text-red-600">{form.error}</p>{/if}
			<Button type="submit">Save changes</Button>
		</form>

		<!-- Archive -->
		<form method="POST" action="?/archive" use:enhance class="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
			<div>
				<h2 class="text-sm font-semibold text-slate-700">{data.settings.archived ? 'Restore project' : 'Archive project'}</h2>
				<p class="text-sm text-slate-500">{data.settings.archived ? 'This project is archived and hidden from lists.' : 'Hide this project from active lists. You can restore it later.'}</p>
			</div>
			<Button type="submit" variant="outline">{data.settings.archived ? 'Restore' : 'Archive'}</Button>
		</form>

		<!-- Danger zone -->
		<form method="POST" action="?/delete" use:enhance class="mt-4 space-y-3 rounded-xl border border-red-200 bg-red-50/40 p-5">
			<h2 class="text-sm font-semibold text-red-700">Danger zone</h2>
			<p class="text-sm text-slate-600">Permanently delete this project and all its objects, diagrams, flows and comments. This cannot be undone.</p>
			<Input name="confirm" bind:value={confirmName} placeholder={`Type "${data.settings.name}" to confirm`} />
			<Button type="submit" variant="danger" disabled={confirmName !== data.settings.name}>Delete project</Button>
		</form>
	</div>
</ProjectShell>
