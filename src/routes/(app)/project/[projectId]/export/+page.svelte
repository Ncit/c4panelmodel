<script lang="ts">
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { Download, Copy } from '@lucide/svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const formats = [
		{ id: 'json', label: 'JSON (full model)', preview: true },
		{ id: 'mermaid', label: 'Mermaid', preview: true },
		{ id: 'plantuml', label: 'PlantUML (C4)', preview: true },
		{ id: 'structurizr', label: 'Structurizr DSL', preview: true },
		{ id: 'markdown', label: 'Markdown', preview: true },
		{ id: 'csv-objects', label: 'CSV — objects', preview: false },
		{ id: 'csv-connections', label: 'CSV — connections', preview: false }
	];

	let selected = $state('json');
	let preview = $state('');
	let loading = $state(false);

	async function loadPreview(fmt: string) {
		selected = fmt;
		const meta = formats.find((f) => f.id === fmt);
		if (!meta?.preview) {
			preview = '(CSV — download to view)';
			return;
		}
		loading = true;
		try {
			const res = await fetch(`/api/projects/${data.project.id}/export?format=${fmt}`);
			preview = await res.text();
		} finally {
			loading = false;
		}
	}

	function downloadUrl(fmt: string) {
		return `/api/projects/${data.project.id}/export?format=${fmt}`;
	}

	async function copyPreview() {
		await navigator.clipboard.writeText(preview);
		toasts.success('Copied to clipboard');
	}

	$effect(() => {
		loadPreview('json');
	});
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-5xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Export</h1>
		<p class="mt-1 text-slate-500">Download your model in various formats.</p>

		<div class="mt-6 grid grid-cols-[240px_1fr] gap-6">
			<div class="space-y-1">
				{#each formats as f}
					<button
						class="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm"
						class:bg-blue-50={selected === f.id}
						class:text-blue-700={selected === f.id}
						class:text-slate-600={selected !== f.id}
						class:hover:bg-slate-100={selected !== f.id}
						onclick={() => loadPreview(f.id)}
					>
						{f.label}
					</button>
				{/each}
			</div>

			<div class="flex min-h-0 flex-col rounded-xl border border-slate-200 bg-white">
				<div class="flex items-center justify-between border-b border-slate-200 px-4 py-2">
					<span class="text-sm font-medium text-slate-600">Preview</span>
					<div class="flex gap-2">
						<Button variant="outline" size="sm" onclick={copyPreview}><Copy size={14} /> Copy</Button>
						<Button size="sm" href={downloadUrl(selected)}><Download size={14} /> Download</Button>
					</div>
				</div>
				<pre class="max-h-[60vh] flex-1 overflow-auto p-4 text-xs leading-relaxed text-slate-700">{loading ? 'Loading…' : preview}</pre>
			</div>
		</div>
	</div>
</ProjectShell>
