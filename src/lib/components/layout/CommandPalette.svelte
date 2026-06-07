<script lang="ts">
	import { commandPalette } from '$lib/stores/commandPalette.svelte';
	import { goto } from '$app/navigation';
	import { Search, Box, Workflow, FolderGit2, CornerDownLeft } from '@lucide/svelte';
	import { OBJECT_TYPES } from '$lib/constants/c4';

	type Hit = { kind: 'project' | 'object' | 'diagram'; id: string; label: string; sub: string; href: string };

	let query = $state('');
	let hits = $state<Hit[]>([]);
	let active = $state(0);
	let loading = $state(false);
	let inputEl = $state<HTMLInputElement | null>(null);
	let seq = 0;

	// Re-focus and reset whenever the palette opens.
	$effect(() => {
		if (commandPalette.isOpen) {
			query = '';
			hits = [];
			active = 0;
			queueMicrotask(() => inputEl?.focus());
		}
	});

	// Debounced search as the user types.
	$effect(() => {
		const q = query.trim();
		if (!commandPalette.isOpen) return;
		if (q.length < 1) {
			hits = [];
			return;
		}
		const mine = ++seq;
		loading = true;
		const t = setTimeout(async () => {
			try {
				const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
				const data = await res.json();
				if (mine !== seq) return; // a newer query superseded this one
				const next: Hit[] = [];
				for (const p of data.projects ?? [])
					next.push({ kind: 'project', id: p.id, label: p.name, sub: 'Project', href: `/project/${p.id}` });
				for (const d of data.diagrams ?? [])
					next.push({
						kind: 'diagram',
						id: d.id,
						label: d.name,
						sub: `${d.level} diagram`,
						href: `/project/${d.projectId}/diagram/${d.id}`
					});
				for (const o of data.objects ?? [])
					next.push({
						kind: 'object',
						id: o.id,
						label: o.name,
						sub: OBJECT_TYPES[o.type as keyof typeof OBJECT_TYPES]?.label ?? o.type,
						href: `/project/${o.projectId}/model`
					});
				hits = next;
				active = 0;
			} finally {
				if (mine === seq) loading = false;
			}
		}, 160);
		return () => clearTimeout(t);
	});

	function choose(h: Hit) {
		commandPalette.close();
		goto(h.href);
	}

	function onKey(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			commandPalette.close();
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			active = Math.min(active + 1, hits.length - 1);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			active = Math.max(active - 1, 0);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			if (hits[active]) choose(hits[active]);
		}
	}

	const ICONS = { project: FolderGit2, diagram: Workflow, object: Box };
</script>

{#if commandPalette.isOpen}
	<div
		class="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/30 pt-[12vh]"
		onclick={() => commandPalette.close()}
		role="presentation"
	>
		<div
			class="w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
			onclick={(e) => e.stopPropagation()}
			role="dialog"
			aria-modal="true"
			tabindex="-1"
		>
			<div class="flex items-center gap-2.5 border-b border-slate-100 px-4">
				<Search size={16} class="shrink-0 text-slate-400" />
				<!-- svelte-ignore a11y_autofocus -->
				<input
					bind:this={inputEl}
					bind:value={query}
					onkeydown={onKey}
					placeholder="Search projects, diagrams, objects…"
					class="h-12 w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
				/>
				{#if loading}<span class="text-xs text-slate-400">…</span>{/if}
			</div>

			<div class="max-h-80 overflow-auto py-1">
				{#if query.trim().length === 0}
					<p class="px-4 py-6 text-center text-sm text-slate-400">Type to search across your workspace.</p>
				{:else if hits.length === 0 && !loading}
					<p class="px-4 py-6 text-center text-sm text-slate-400">No results for “{query}”.</p>
				{:else}
					{#each hits as h, i (h.kind + h.id)}
						{@const Icon = ICONS[h.kind]}
						<button
							class="flex w-full items-center gap-3 px-4 py-2 text-left text-sm"
							class:bg-blue-50={i === active}
							onmouseenter={() => (active = i)}
							onclick={() => choose(h)}
						>
							<Icon size={16} class="shrink-0 text-slate-400" />
							<span class="flex-1 truncate text-slate-700">{h.label}</span>
							<span class="shrink-0 text-xs text-slate-400">{h.sub}</span>
							{#if i === active}<CornerDownLeft size={13} class="shrink-0 text-slate-300" />{/if}
						</button>
					{/each}
				{/if}
			</div>

			<div class="flex items-center gap-3 border-t border-slate-100 px-4 py-2 text-[11px] text-slate-400">
				<span><kbd class="rounded border border-slate-200 px-1">↑</kbd><kbd class="ml-0.5 rounded border border-slate-200 px-1">↓</kbd> navigate</span>
				<span><kbd class="rounded border border-slate-200 px-1">↵</kbd> open</span>
				<span><kbd class="rounded border border-slate-200 px-1">esc</kbd> close</span>
			</div>
		</div>
	</div>
{/if}
