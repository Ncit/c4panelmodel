<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import { Share2, Copy, Trash2, Link as LinkIcon } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let diagramId = $state('');
	let expiresDays = $state('0');
	let origin = $state('');

	$effect(() => {
		origin = window.location.origin;
	});

	function shareUrl(token: string) {
		return `${origin}/share/${token}`;
	}
	async function copy(token: string) {
		await navigator.clipboard.writeText(shareUrl(token));
		toasts.success('Share link copied');
	}
	function diagramName(id: string | null) {
		if (!id) return 'Whole project';
		return data.diagrams.find((d) => d.id === id)?.name ?? 'Diagram';
	}
	function rel(iso: string | null) {
		return iso ? new Date(iso).toLocaleDateString() : 'Never';
	}
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Sharing</h1>
		<p class="mt-1 text-slate-500">Create read-only links to share a diagram or the whole project.</p>

		<form method="POST" action="?/create" use:enhance class="mt-5 flex flex-wrap items-end gap-2 rounded-xl border border-slate-200 bg-white p-4">
			<div class="flex-1 min-w-[180px]">
				<label class="mb-1 block text-xs font-medium text-slate-600" for="diagramId">Scope</label>
				<select id="diagramId" name="diagramId" bind:value={diagramId} class="h-9 w-full rounded-md border border-slate-300 bg-white px-2 text-sm text-slate-700">
					<option value="">Whole project</option>
					{#each data.diagrams as d}<option value={d.id}>{d.name}</option>{/each}
				</select>
			</div>
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="expiresDays">Expires</label>
				<select id="expiresDays" name="expiresDays" bind:value={expiresDays} class="h-9 rounded-md border border-slate-300 bg-white px-2 text-sm text-slate-700">
					<option value="0">Never</option>
					<option value="7">7 days</option>
					<option value="30">30 days</option>
					<option value="90">90 days</option>
				</select>
			</div>
			<Button type="submit"><Share2 size={15} /> Create link</Button>
		</form>

		<div class="mt-6 space-y-2">
			{#each data.links as l}
				<div class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
					<LinkIcon size={16} class="shrink-0 text-slate-400" />
					<div class="min-w-0 flex-1">
						<div class="truncate font-mono text-xs text-slate-600">{shareUrl(l.token)}</div>
						<div class="text-xs text-slate-400">{diagramName(l.diagramId)} · expires {rel(l.expiresAt)} · {l.accessCount} views</div>
					</div>
					<button onclick={() => copy(l.token)} class="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600" title="Copy link"><Copy size={14} /></button>
					<form method="POST" action="?/revoke" use:enhance>
						<input type="hidden" name="id" value={l.id} />
						<button type="submit" class="rounded p-1.5 text-slate-300 hover:text-red-600" title="Revoke"><Trash2 size={14} /></button>
					</form>
				</div>
			{/each}
			{#if !data.links.length}
				<p class="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-slate-400">
					No share links yet.
				</p>
			{/if}
		</div>

		<p class="mt-4 text-xs text-slate-400">
			Note: public share viewing (<code>/share/&lt;token&gt;</code>) is scaffolded for a future iteration — links are stored and managed here.
		</p>
	</div>
</ProjectShell>
