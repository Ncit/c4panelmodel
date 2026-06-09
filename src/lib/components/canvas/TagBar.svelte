<script lang="ts">
	import { Eye, EyeOff, X, Tags as TagsIcon } from '@lucide/svelte';
	import { tagFilter } from '$lib/stores/tagFilter.svelte';

	interface TagItem {
		id: string;
		name: string;
		color: string;
		groupId: string;
		groupName: string;
	}

	interface Props {
		tags: TagItem[];
		/** object tag ids for filtering visibility on canvas */
		objectTagIds?: Map<string, string[]>;
	}
	let { tags, objectTagIds }: Props = $props();

	// Group tags by their group name.
	const grouped = $derived.by(() => {
		const map = new Map<string, { groupName: string; tags: TagItem[] }>();
		for (const t of tags) {
			if (!map.has(t.groupId)) map.set(t.groupId, { groupName: t.groupName, tags: [] });
			map.get(t.groupId)!.tags.push(t);
		}
		return [...map.values()];
	});

	const hasFilters = $derived(tagFilter.isFiltered());
</script>

{#if tags.length > 0}
	<div class="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-1.5 overflow-x-auto">
		<TagsIcon size={13} class="shrink-0 text-slate-400" />

		{#each grouped as group}
			<div class="flex items-center gap-1">
				<span class="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-slate-400">{group.groupName}</span>
				{#each group.tags as tag}
					{@const active = tagFilter.isTagActive(tag.id)}
					<button
						class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium transition-all ring-1"
						style="background:{active === false ? '#f1f5f9' : tag.color + '18'};color:{active === false ? '#94a3b8' : tag.color};ring-color:{active !== undefined ? tag.color : 'transparent'}"
						onclick={() => tagFilter.toggle(tag.id)}
						title={active === false ? 'Hidden — click to show' : active === true ? 'Pinned — click to reset' : 'Click to hide'}
					>
						<span class="h-1.5 w-1.5 rounded-full" style="background:{active === false ? '#cbd5e1' : tag.color}"></span>
						{tag.name}
						{#if active === false}
							<EyeOff size={10} />
						{:else if active === true}
							<Eye size={10} />
						{/if}
					</button>
				{/each}
			</div>
			<div class="h-4 w-px bg-slate-200 shrink-0"></div>
		{/each}

		{#if hasFilters}
			<button
				class="ml-auto flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[10px] text-slate-500 hover:bg-slate-100 hover:text-slate-700"
				onclick={() => tagFilter.reset()}
			>
				<X size={10} /> Reset filters
			</button>
		{/if}
	</div>
{/if}
