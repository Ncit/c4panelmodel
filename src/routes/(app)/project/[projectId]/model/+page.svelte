<script lang="ts">
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { OBJECT_TYPES, STATUS_META, OBJECT_TYPE_LIST, type ObjectType, type ObjectStatus } from '$lib/constants/c4';
	import { Search, ChevronRight, ChevronDown, GitBranch, Table, TreeDeciduous } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let query = $state('');
	let typeFilter = $state<ObjectType | 'ALL'>('ALL');
	let viewMode = $state<'tree' | 'table' | 'connections'>('tree');

	// Build object lookup for connections.
	const objectMap = $derived(new Map(data.objects.map((o) => [o.id, o])));

	// Tree helpers.
	const roots = $derived(
		data.objects
			.filter((o) => !o.parentId)
			.filter((o) => (typeFilter === 'ALL' ? true : o.type === typeFilter))
			.filter((o) => o.name.toLowerCase().includes(query.toLowerCase()))
	);
	function childrenOf(id: string) {
		return data.objects.filter((o) => o.parentId === id);
	}

	// Flat filtered list for table view.
	const filtered = $derived(
		data.objects
			.filter((o) => (typeFilter === 'ALL' ? true : o.type === typeFilter))
			.filter((o) => o.name.toLowerCase().includes(query.toLowerCase()))
	);

	// Connections with resolved names.
	const connectionsResolved = $derived(
		data.connections.map((c) => ({
			...c,
			sourceName: objectMap.get(c.sourceId)?.name ?? '?',
			targetName: objectMap.get(c.targetId)?.name ?? '?',
			sourceType: objectMap.get(c.sourceId)?.type ?? 'SYSTEM',
			targetType: objectMap.get(c.targetId)?.type ?? 'SYSTEM'
		}))
	);

	let expanded = $state(new Set<string>());
	function toggle(id: string) {
		const s = new Set(expanded);
		s.has(id) ? s.delete(id) : s.add(id);
		expanded = s;
	}
	function objectHref(objectId: string) {
		const o = objectMap.get(objectId);
		if (!o?.diagramId) return null;
		return `/project/${data.project.id}/diagram/${o.diagramId}`;
	}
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
			<div class="flex rounded-md border border-slate-300 overflow-hidden">
				<button class="px-3 py-2 text-sm flex items-center gap-1.5" class:bg-blue-50={viewMode === 'tree'} class:text-blue-700={viewMode === 'tree'} class:text-slate-500={viewMode !== 'tree'} onclick={() => viewMode = 'tree'}>
					<TreeDeciduous size={14} /> Tree
				</button>
				<button class="px-3 py-2 text-sm flex items-center gap-1.5 border-l border-slate-300" class:bg-blue-50={viewMode === 'table'} class:text-blue-700={viewMode === 'table'} class:text-slate-500={viewMode !== 'table'} onclick={() => viewMode = 'table'}>
					<Table size={14} /> Table
				</button>
				<button class="px-3 py-2 text-sm flex items-center gap-1.5 border-l border-slate-300" class:bg-blue-50={viewMode === 'connections'} class:text-blue-700={viewMode === 'connections'} class:text-slate-500={viewMode !== 'connections'} onclick={() => viewMode = 'connections'}>
					<GitBranch size={14} /> Connections
				</button>
			</div>
		</div>

		<!-- Tree View -->
		{#if viewMode === 'tree'}
			<div class="mt-5 rounded-xl border border-slate-200 bg-white">
				{#if roots.length}
					<ul class="divide-y divide-slate-50 p-2">
						{#each roots as o}
							{@render treeNode(o, 0)}
						{/each}
					</ul>
				{:else}
					<p class="px-4 py-10 text-center text-slate-400">No matching objects.</p>
				{/if}
			</div>
		{/if}

		<!-- Table View -->
		{#if viewMode === 'table'}
			<div class="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
				<table class="w-full text-sm">
					<thead class="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
						<tr>
							<th class="px-4 py-2.5 font-medium">Name</th>
							<th class="px-4 py-2.5 font-medium">Type</th>
							<th class="px-4 py-2.5 font-medium">Status</th>
							<th class="px-4 py-2.5 font-medium">Technologies</th>
							<th class="px-4 py-2.5 font-medium">Tags</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-slate-100">
						{#each filtered as o}
							<tr class="hover:bg-slate-50">
								<td class="px-4 py-2.5">
									<div class="flex items-center gap-2">
										<span class="h-2.5 w-2.5 rounded-sm" style="background:{OBJECT_TYPES[o.type as ObjectType].color}"></span>
										{#if o.diagramId}
											<a href="/project/{data.project.id}/diagram/{o.diagramId}" class="font-medium text-slate-800 hover:text-blue-600 hover:underline">{o.name}</a>
										{:else}
											<span class="font-medium text-slate-800">{o.name}</span>
										{/if}
										{#if o.isExternal}<Badge variant="gray">External</Badge>{/if}
									</div>
									{#if o.displayDescription}<div class="mt-0.5 text-xs text-slate-400">{o.displayDescription}</div>{/if}
								</td>
								<td class="px-4 py-2.5 text-slate-600">{OBJECT_TYPES[o.type as ObjectType].label}</td>
								<td class="px-4 py-2.5">
									<Badge color={STATUS_META[o.status as ObjectStatus].color}>{STATUS_META[o.status as ObjectStatus].label}</Badge>
								</td>
								<td class="px-4 py-2.5 text-slate-500">{o.technologies.join(', ') || '—'}</td>
								<td class="px-4 py-2.5">
									<div class="flex flex-wrap gap-1">
										{#each o.tags as tag}
											<span class="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium" style="background:{tag.color}22;color:{tag.color}">
												<span class="h-1.5 w-1.5 rounded-full" style="background:{tag.color}"></span>
												{tag.name}
											</span>
										{/each}
									</div>
								</td>
							</tr>
						{/each}
						{#if !filtered.length}
							<tr><td colspan="5" class="px-4 py-10 text-center text-slate-400">No matching objects.</td></tr>
						{/if}
					</tbody>
				</table>
			</div>
		{/if}

		<!-- Connections View -->
		{#if viewMode === 'connections'}
			<div class="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
				<table class="w-full text-sm">
					<thead class="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
						<tr>
							<th class="px-4 py-2.5 font-medium">Source</th>
							<th class="px-4 py-2.5 font-medium"></th>
							<th class="px-4 py-2.5 font-medium">Target</th>
							<th class="px-4 py-2.5 font-medium">Label</th>
							<th class="px-4 py-2.5 font-medium">Technology</th>
							<th class="px-4 py-2.5 font-medium">Style</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-slate-100">
						{#each connectionsResolved as c}
							<tr class="hover:bg-slate-50">
								<td class="px-4 py-2.5">
									<div class="flex items-center gap-2">
										<span class="h-2 w-2 rounded-sm" style="background:{OBJECT_TYPES[c.sourceType as ObjectType].color}"></span>
										<span class="font-medium text-slate-800">{c.sourceName}</span>
									</div>
								</td>
								<td class="px-2 py-2.5 text-slate-400">
									{c.direction === 'BIDIRECTIONAL' ? '⟷' : '→'}
								</td>
								<td class="px-4 py-2.5">
									<div class="flex items-center gap-2">
										<span class="h-2 w-2 rounded-sm" style="background:{OBJECT_TYPES[c.targetType as ObjectType].color}"></span>
										<span class="font-medium text-slate-800">{c.targetName}</span>
									</div>
								</td>
								<td class="px-4 py-2.5 text-slate-600">{c.label || '—'}</td>
								<td class="px-4 py-2.5 text-slate-500">{c.technology || '—'}</td>
								<td class="px-4 py-2.5">
									<Badge variant="gray">{c.lineStyle}</Badge>
								</td>
							</tr>
						{/each}
						{#if !connectionsResolved.length}
							<tr><td colspan="6" class="px-4 py-10 text-center text-slate-400">No connections yet.</td></tr>
						{/if}
					</tbody>
				</table>
			</div>
		{/if}
	</div>
</ProjectShell>

{#snippet treeNode(o: (typeof data.objects)[0], depth: number)}
	<li class="list-none">
		<div class="flex items-center gap-1 rounded-md px-2 py-1.5 hover:bg-slate-50" style="padding-left:{8 + depth * 20}px">
			{#if childrenOf(o.id).length > 0}
				<button onclick={() => toggle(o.id)} class="shrink-0 rounded p-0.5 text-slate-400 hover:text-slate-600">
					{#if expanded.has(o.id)}<ChevronDown size={14} />{:else}<ChevronRight size={14} />{/if}
				</button>
			{:else}
				<span class="w-5 shrink-0"></span>
			{/if}
			<span class="h-2.5 w-2.5 shrink-0 rounded-sm" style="background:{OBJECT_TYPES[o.type as ObjectType].color}"></span>
			{#if o.diagramId}
				<a href="/project/{data.project.id}/diagram/{o.diagramId}" class="truncate text-sm font-medium text-slate-800 hover:text-blue-600 hover:underline">
					{o.name}
				</a>
			{:else}
				<span class="truncate text-sm font-medium text-slate-800">{o.name}</span>
			{/if}
			<span class="text-[10px] uppercase text-slate-400">{OBJECT_TYPES[o.type as ObjectType].label}</span>
			{#if o.isExternal}<Badge variant="gray">Ext</Badge>{/if}
			<Badge color={STATUS_META[o.status as ObjectStatus].color}>{STATUS_META[o.status as ObjectStatus].label}</Badge>
			{#if o.displayDescription}
				<span class="ml-auto hidden truncate text-xs text-slate-400 sm:inline max-w-[200px]">{o.displayDescription}</span>
			{/if}
		</div>
		{#if expanded.has(o.id)}
			<ul>
				{#each childrenOf(o.id) as child}
					{@render treeNode(child, depth + 1)}
				{/each}
			</ul>
		{/if}
	</li>
{/snippet}
