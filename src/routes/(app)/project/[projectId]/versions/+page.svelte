<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import { History, Trash2, RotateCcw, Camera } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let name = $state('');
	let description = $state('');

	$effect(() => {
		if (form?.restoredProjectId) {
			toasts.success('Version restored as a new project.');
			goto(`/project/${form.restoredProjectId}`);
		}
	});

	function rel(iso: string) {
		return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
	}
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Versions</h1>
		<p class="mt-1 text-slate-500">Capture point-in-time snapshots of your model. Restore creates a new project from a snapshot.</p>

		<form
			method="POST"
			action="?/snapshot"
			use:enhance={() => {
				return async ({ update }) => {
					await update({ reset: false });
					name = '';
					description = '';
				};
			}}
			class="mt-5 space-y-3 rounded-xl border border-slate-200 bg-white p-4"
		>
			<div class="flex items-center gap-2 text-sm font-medium text-slate-700"><Camera size={16} /> New snapshot</div>
			<Input name="name" bind:value={name} placeholder="Version name (e.g. v1.0 — initial design)" />
			<Input name="description" bind:value={description} placeholder="Description (optional)" />
			{#if form?.error}<p class="text-sm text-red-600">{form.error}</p>{/if}
			<Button type="submit">Capture snapshot</Button>
		</form>

		<div class="mt-6 space-y-2">
			{#each data.versions as v}
				<div class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
					<History size={18} class="mt-0.5 shrink-0 text-slate-400" />
					<div class="min-w-0 flex-1">
						<div class="font-medium text-slate-800">{v.name}</div>
						{#if v.description}<div class="text-sm text-slate-500">{v.description}</div>{/if}
						<div class="mt-0.5 text-xs text-slate-400">{rel(v.createdAt)} · {v.author}</div>
					</div>
					<form method="POST" action="?/restore" use:enhance>
						<input type="hidden" name="versionId" value={v.id} />
						<button type="submit" class="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 hover:text-blue-600" title="Restore as new project">
							<RotateCcw size={13} /> Restore
						</button>
					</form>
					<form method="POST" action="?/delete" use:enhance>
						<input type="hidden" name="versionId" value={v.id} />
						<button type="submit" class="rounded p-1 text-slate-300 hover:text-red-600" title="Delete version"><Trash2 size={14} /></button>
					</form>
				</div>
			{/each}
			{#if !data.versions.length}
				<p class="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-slate-400">
					No versions yet. Capture a snapshot to preserve the current state.
				</p>
			{/if}
		</div>
	</div>
</ProjectShell>
