<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { Plus, Trash2, Workflow, ChevronRight } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let name = $state('');
	let diagramId = $state('');
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-3xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Flows</h1>
		<p class="mt-1 text-slate-500">Step-by-step walkthroughs that animate paths through a diagram.</p>

		<form
			method="POST"
			action="?/create"
			use:enhance={() => {
				return async ({ update }) => {
					await update({ reset: false });
					name = '';
				};
			}}
			class="mt-5 flex flex-wrap gap-2"
		>
			<Input name="name" bind:value={name} placeholder="New flow (e.g. User makes a payment)" class="flex-1 min-w-[200px]" />
			<select name="diagramId" bind:value={diagramId} class="h-9 rounded-md border border-slate-300 bg-white px-2 text-sm text-slate-600">
				<option value="">No diagram</option>
				{#each data.diagrams as d}<option value={d.id}>{d.name}</option>{/each}
			</select>
			<Button type="submit"><Plus size={16} /> Create</Button>
		</form>
		{#if form?.error}<p class="mt-2 text-sm text-red-600">{form.error}</p>{/if}

		<div class="mt-6 space-y-2">
			{#each data.flows as f}
				<div class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
					<Workflow size={18} class="shrink-0 text-blue-500" />
					<a href="/project/{data.project.id}/flows/{f.id}" class="min-w-0 flex-1">
						<div class="truncate font-medium text-slate-800">{f.name}</div>
						<div class="text-xs text-slate-400">
							{f.stepCount} step{f.stepCount === 1 ? '' : 's'}
							{#if f.diagram}· on {f.diagram.name}{/if}
						</div>
					</a>
					<a href="/project/{data.project.id}/flows/{f.id}" class="text-slate-400 hover:text-blue-600"><ChevronRight size={18} /></a>
					<form method="POST" action="?/delete" use:enhance>
						<input type="hidden" name="id" value={f.id} />
						<button type="submit" class="text-slate-300 hover:text-red-600" title="Delete flow"><Trash2 size={15} /></button>
					</form>
				</div>
			{/each}
			{#if !data.flows.length}
				<p class="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-slate-400">
					No flows yet. Create one to document how data or a user moves through your system.
				</p>
			{/if}
		</div>
	</div>
</ProjectShell>
