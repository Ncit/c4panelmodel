<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import DashboardNav from '$lib/components/layout/DashboardNav.svelte';
	import ProjectCard from '$lib/components/widgets/ProjectCard.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import Modal from '$lib/components/ui/Modal.svelte';
	import { Plus, Search, Archive } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let showCreate = $state(page.url.searchParams.get('new') === '1');
	let query = $state('');
	let showArchived = $state(false);
	let template = $state<'blank' | 'sample'>('blank');
	let creating = $state(false);

	const filtered = $derived(
		data.projects
			.filter((p) => (showArchived ? true : !p.archivedAt))
			.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
	);
</script>

<DashboardShell user={data.user} workspaces={data.workspaces} currentWorkspaceId={data.currentWorkspaceId}>
	{#snippet nav()}<DashboardNav />{/snippet}

	<div class="mx-auto max-w-5xl px-6 py-8">
		<div class="flex items-center justify-between">
			<h1 class="text-2xl font-bold text-slate-900">Projects</h1>
			<Button onclick={() => (showCreate = true)}><Plus size={16} /> New project</Button>
		</div>

		<div class="mt-5 flex items-center gap-3">
			<div class="relative flex-1">
				<Search size={16} class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
				<Input bind:value={query} placeholder="Search projects…" class="pl-9" />
			</div>
			<label class="flex items-center gap-2 whitespace-nowrap text-sm text-slate-600">
				<input type="checkbox" bind:checked={showArchived} class="rounded border-slate-300" />
				Show archived
			</label>
		</div>

		{#if filtered.length}
			<div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each filtered as p}
					<div class="relative">
						{#if p.archivedAt}
							<span class="absolute right-2 top-2 z-10 flex items-center gap-1 rounded bg-slate-700/80 px-1.5 py-0.5 text-[10px] text-white">
								<Archive size={10} /> Archived
							</span>
						{/if}
						<ProjectCard project={p} />
					</div>
				{/each}
			</div>
		{:else}
			<p class="mt-12 text-center text-slate-400">No matching projects.</p>
		{/if}
	</div>
</DashboardShell>

<Modal bind:open={showCreate} title="Create project">
	<form
		method="POST"
		action="?/create"
		use:enhance={() => {
			creating = true;
			return async ({ update }) => {
				await update();
				creating = false;
			};
		}}
		class="space-y-4"
		id="create-project-form"
	>
		{#if form?.error}<div class="rounded bg-red-50 px-3 py-2 text-sm text-red-700">{form.error}</div>{/if}
		<div>
			<label class="mb-1 block text-sm font-medium text-slate-700" for="name">Name</label>
			<Input id="name" name="name" required placeholder="E-Commerce Platform" />
		</div>
		<div>
			<label class="mb-1 block text-sm font-medium text-slate-700" for="description">Description</label>
			<Input id="description" name="description" placeholder="Optional" />
		</div>
		<div>
			<span class="mb-1 block text-sm font-medium text-slate-700">Start from</span>
			<div class="grid grid-cols-2 gap-2">
				<label class="cursor-pointer rounded-lg border p-3 text-sm" class:border-blue-500={template === 'blank'} class:bg-blue-50={template === 'blank'} class:border-slate-200={template !== 'blank'}>
					<input type="radio" name="template" value="blank" bind:group={template} class="sr-only" />
					<div class="font-medium text-slate-800">Blank</div>
					<div class="text-xs text-slate-500">Empty context diagram</div>
				</label>
				<label class="cursor-pointer rounded-lg border p-3 text-sm" class:border-blue-500={template === 'sample'} class:bg-blue-50={template === 'sample'} class:border-slate-200={template !== 'sample'}>
					<input type="radio" name="template" value="sample" bind:group={template} class="sr-only" />
					<div class="font-medium text-slate-800">Sample</div>
					<div class="text-xs text-slate-500">Customer → System</div>
				</label>
			</div>
		</div>
	</form>
	{#snippet footer()}
		<Button variant="outline" onclick={() => (showCreate = false)}>Cancel</Button>
		<Button type="submit" form="create-project-form" disabled={creating}>{creating ? 'Creating…' : 'Create'}</Button>
	{/snippet}
</Modal>
