<script lang="ts">
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { OBJECT_TYPES, STATUS_META, OBJECT_TYPE_LIST, type ObjectType, type ObjectStatus } from '$lib/constants/c4';
	import { Search } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let query = $state('');
	let typeFilter = $state<ObjectType | 'ALL'>('ALL');

	const filtered = $derived(
		data.objects
			.filter((o) => (typeFilter === 'ALL' ? true : o.type === typeFilter))
			.filter((o) => o.name.toLowerCase().includes(query.toLowerCase()))
	);
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-5xl px-8 py-8">
		<div class="flex items-center justify-between">
			<h1 class="text-2xl font-bold text-slate-900">Model</h1>
			<span class="text-sm text-slate-500">{data.objects.length} objects · {data.connectionCount} connections</span>
		</div>

		<div class="mt-5 flex items-center gap-3">
			<div class="relative flex-1">
				<Search size={16} class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
				<Input bind:value={query} placeholder="Search objects…" class="pl-9" />
			</div>
			<select bind:value={typeFilter} class="h-10 rounded-md border border-slate-300 px-2 text-sm">
				<option value="ALL">All types</option>
				{#each OBJECT_TYPE_LIST as t}<option value={t.type}>{t.label}</option>{/each}
			</select>
		</div>

		<div class="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
			<table class="w-full text-sm">
				<thead class="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
					<tr>
						<th class="px-4 py-2.5 font-medium">Name</th>
						<th class="px-4 py-2.5 font-medium">Type</th>
						<th class="px-4 py-2.5 font-medium">Status</th>
						<th class="px-4 py-2.5 font-medium">Technologies</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-100">
					{#each filtered as o}
						<tr class="hover:bg-slate-50">
							<td class="px-4 py-2.5">
								<div class="flex items-center gap-2">
									<span class="h-2.5 w-2.5 rounded-sm" style="background:{OBJECT_TYPES[o.type as ObjectType].color}"></span>
									<span class="font-medium text-slate-800">{o.name}</span>
									{#if o.isExternal}<Badge variant="gray">External</Badge>{/if}
								</div>
								{#if o.displayDescription}<div class="mt-0.5 text-xs text-slate-400">{o.displayDescription}</div>{/if}
							</td>
							<td class="px-4 py-2.5 text-slate-600">{OBJECT_TYPES[o.type as ObjectType].label}</td>
							<td class="px-4 py-2.5">
								<Badge color={STATUS_META[o.status as ObjectStatus].color}>{STATUS_META[o.status as ObjectStatus].label}</Badge>
							</td>
							<td class="px-4 py-2.5 text-slate-500">{o.technologies.join(', ') || '—'}</td>
						</tr>
					{/each}
					{#if !filtered.length}
						<tr><td colspan="4" class="px-4 py-10 text-center text-slate-400">No matching objects.</td></tr>
					{/if}
				</tbody>
			</table>
		</div>
	</div>
</ProjectShell>
