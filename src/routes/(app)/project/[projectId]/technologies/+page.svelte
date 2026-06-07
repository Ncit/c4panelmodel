<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { Plus, Trash2, Cpu } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let name = $state('');
	let category = $state('Language');

	// Group technologies by category for display.
	let byCategory = $derived.by(() => {
		const map = new Map<string, typeof data.technologies>();
		for (const t of data.technologies) {
			if (!map.has(t.category)) map.set(t.category, []);
			map.get(t.category)!.push(t);
		}
		return [...map.entries()];
	});
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-3xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Technologies</h1>
		<p class="mt-1 text-slate-500">Catalog of technologies you can attach to model objects.</p>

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
			<Input name="name" bind:value={name} placeholder="e.g. PostgreSQL" class="flex-1 min-w-[180px]" />
			<select name="category" bind:value={category} class="h-9 rounded-md border border-slate-300 bg-white px-2 text-sm text-slate-700">
				{#each data.categories as c}<option value={c}>{c}</option>{/each}
			</select>
			<Button type="submit"><Plus size={16} /> Add</Button>
		</form>
		{#if form?.error}<p class="mt-2 text-sm text-red-600">{form.error}</p>{/if}

		<div class="mt-6 space-y-5">
			{#each byCategory as [cat, techs]}
				<div>
					<h3 class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{cat}</h3>
					<div class="grid gap-2 sm:grid-cols-2">
						{#each techs as t}
							<div class="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2">
								<Cpu size={16} class="shrink-0 text-slate-400" />
								<div class="min-w-0 flex-1">
									<div class="truncate text-sm font-medium text-slate-800">{t.name}</div>
									{#if t.description}<div class="truncate text-xs text-slate-400">{t.description}</div>{/if}
								</div>
								<span class="shrink-0 text-xs text-slate-400" title="Objects using this">{t.usage}×</span>
								<form method="POST" action="?/delete" use:enhance>
									<input type="hidden" name="id" value={t.id} />
									<button type="submit" class="text-slate-300 hover:text-red-600" title="Delete"><Trash2 size={14} /></button>
								</form>
							</div>
						{/each}
					</div>
				</div>
			{/each}
			{#if !data.technologies.length}
				<p class="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-slate-400">
					No technologies yet. Add common ones like Java, React, or PostgreSQL.
				</p>
			{/if}
		</div>
	</div>
</ProjectShell>
