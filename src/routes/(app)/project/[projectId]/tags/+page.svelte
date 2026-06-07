<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { Plus, X, Trash2 } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let newGroup = $state('');
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-3xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Tags</h1>
		<p class="mt-1 text-slate-500">Organize objects into tag groups for filtering.</p>

		<form method="POST" action="?/createGroup" use:enhance class="mt-5 flex gap-2">
			<Input name="name" bind:value={newGroup} placeholder="New tag group (e.g. Criticality)" class="flex-1" />
			<Button type="submit"><Plus size={16} /> Group</Button>
		</form>
		{#if form?.error}<p class="mt-2 text-sm text-red-600">{form.error}</p>{/if}

		<div class="mt-6 space-y-4">
			{#each data.groups as g}
				<div class="rounded-xl border border-slate-200 bg-white p-4">
					<div class="flex items-center justify-between">
						<h3 class="font-semibold text-slate-800">{g.name}</h3>
						<form method="POST" action="?/deleteGroup" use:enhance>
							<input type="hidden" name="groupId" value={g.id} />
							<button class="text-slate-400 hover:text-red-600" type="submit" title="Delete group"><Trash2 size={15} /></button>
						</form>
					</div>
					<div class="mt-3 flex flex-wrap items-center gap-2">
						{#each g.tags as t}
							<span class="flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium" style="background:{t.color}22;color:{t.color}">
								{t.name}
								<span class="opacity-60">{t.usage}</span>
								<form method="POST" action="?/deleteTag" use:enhance class="inline">
									<input type="hidden" name="tagId" value={t.id} />
									<button type="submit" class="hover:opacity-100" title="Delete tag"><X size={11} /></button>
								</form>
							</span>
						{/each}
						<form method="POST" action="?/createTag" use:enhance class="flex items-center gap-1">
							<input type="hidden" name="groupId" value={g.id} />
							<input name="name" placeholder="+ tag" class="h-7 w-24 rounded border border-slate-200 px-2 text-xs" />
						</form>
					</div>
				</div>
			{/each}
			{#if !data.groups.length}
				<p class="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-slate-400">No tag groups yet.</p>
			{/if}
		</div>
	</div>
</ProjectShell>
