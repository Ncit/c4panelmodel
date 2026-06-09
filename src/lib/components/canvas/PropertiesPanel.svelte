<script lang="ts">
	import Input from '$lib/components/ui/Input.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { OBJECT_TYPES, STATUS_META, type ObjectStatus } from '$lib/constants/c4';
	import { api } from '$lib/api';
	import { toasts } from '$lib/stores/toast.svelte';
	import { Trash2, ChevronDown, Plus, X, Tag, Sparkles } from '@lucide/svelte';

	interface SelObject {
		kind: 'object';
		id: string;
		name: string;
		type: keyof typeof OBJECT_TYPES;
		status: ObjectStatus;
		isExternal: boolean;
		displayDescription?: string | null;
		detailedDescription?: string | null;
		tags?: { id: string; name: string; color: string }[];
	}
	interface SelConnection {
		kind: 'connection';
		id: string;
		label?: string | null;
		technology?: string | null;
		direction?: string;
		lineStyle?: string;
		description?: string | null;
		viaObjectId?: string | null;
		tags?: { id: string; name: string; color: string }[];
	}

	interface Props {
		projectId: string;
		selection: SelObject | SelConnection | null;
		editable?: boolean;
		allTags?: { id: string; name: string; color: string; groupId: string; groupName: string }[];
		allObjects?: { id: string; name: string; type: string }[];
		onchange?: () => void;
		ondelete?: (kind: 'object' | 'connection', id: string) => void;
	}
	let { projectId, selection, editable = true, allTags = [], allObjects = [], onchange, ondelete }: Props = $props();

	let saving = $state(false);
	let aiLoading = $state<string | null>(null);
	let aiResult = $state<string | null>(null);

	async function saveObject(patch: Record<string, unknown>) {
		if (!selection || selection.kind !== 'object') return;
		saving = true;
		try {
			await api.updateObject(projectId, selection.id, patch);
			onchange?.();
		} catch (e) {
			toasts.error('Failed to save: ' + (e as Error).message);
		} finally {
			saving = false;
		}
	}

	async function saveConnection(patch: Record<string, unknown>) {
		if (!selection || selection.kind !== 'connection') return;
		saving = true;
		try {
			await api.updateConnection(projectId, selection.id, patch);
			onchange?.();
		} catch (e) {
			toasts.error('Failed to save: ' + (e as Error).message);
		} finally {
			saving = false;
		}
	}

	const statuses = Object.keys(STATUS_META) as ObjectStatus[];
	const directions = ['OUTGOING', 'BIDIRECTIONAL', 'NONE'];
	const lineStyles = ['SOLID', 'DASHED', 'DOTTED'];

	// Tags for the currently selected object.
	const objectTagIds = $derived(new Set((selection?.kind === 'object' ? selection.tags ?? [] : []).map((t) => t.id)));
	const connectionTagIds = $derived(new Set((selection?.kind === 'connection' ? selection.tags ?? [] : []).map((t) => t.id)));
	const availableTags = $derived(allTags.filter((t) => !objectTagIds.has(t.id)));
	const availableConnTags = $derived(allTags.filter((t) => !connectionTagIds.has(t.id)));

	async function assignTag(tagId: string) {
		if (selection?.kind !== 'object') return;
		try {
			await api.tagAction(projectId, { action: 'assign', objectId: selection.id, tagId });
			onchange?.();
		} catch (e) {
			toasts.error('Tag assign failed: ' + (e as Error).message);
		}
	}

	async function unassignTag(tagId: string) {
		if (selection?.kind !== 'object') return;
		try {
			await api.tagAction(projectId, { action: 'unassign', objectId: selection.id, tagId });
			onchange?.();
		} catch (e) {
			toasts.error('Tag remove failed: ' + (e as Error).message);
		}
	}

	async function assignConnectionTag(tagId: string) {
		if (selection?.kind !== 'connection') return;
		try {
			await api.connectionTagAction(projectId, selection.id, { action: 'assign', tagId });
			onchange?.();
		} catch (e) {
			toasts.error('Tag assign failed: ' + (e as Error).message);
		}
	}

	async function unassignConnectionTag(tagId: string) {
		if (selection?.kind !== 'connection') return;
		try {
			await api.connectionTagAction(projectId, selection.id, { action: 'unassign', tagId });
			onchange?.();
		} catch (e) {
			toasts.error('Tag remove failed: ' + (e as Error).message);
		}
	}

	async function askAiDescribe() {
		if (selection?.kind !== 'object') return;
		aiLoading = 'describe';
		aiResult = null;
		try {
			const res = await fetch(`/api/projects/${projectId}/ai`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ action: 'describe', objectId: selection.id })
			});
			const json = await res.json();
			aiResult = json.data?.result ?? 'No result';
		} catch (e) {
			toasts.error('AI request failed: ' + (e as Error).message);
		} finally {
			aiLoading = null;
		}
	}

	async function askAiSummary() {
		if (selection?.kind !== 'object') return;
		aiLoading = 'summary';
		aiResult = null;
		try {
			const res = await fetch(`/api/projects/${projectId}/ai`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ action: 'summary', objectId: selection.id })
			});
			const json = await res.json();
			aiResult = json.data?.result ?? 'No result';
		} catch (e) {
			toasts.error('AI request failed: ' + (e as Error).message);
		} finally {
			aiLoading = null;
		}
	}

	function applyAiToDescription() {
		if (!aiResult || selection?.kind !== 'object') return;
		saveObject({ displayDescription: aiResult });
		aiResult = null;
	}
</script>

<div class="flex h-full flex-col">
	{#if !selection}
		<div class="grid flex-1 place-items-center px-6 text-center text-sm text-slate-400">
			Select an object or connection to edit its properties.
		</div>
	{:else if selection.kind === 'object'}
		{@const meta = OBJECT_TYPES[selection.type]}
		<div class="border-b border-slate-200 px-4 py-3">
			<div class="flex items-center gap-2">
				<span class="h-3 w-3 rounded" style="background:{meta.color}"></span>
				<span class="text-xs font-medium uppercase tracking-wide text-slate-500">{meta.label}</span>
			</div>
		</div>
		<div class="flex-1 space-y-4 overflow-auto px-4 py-4">
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="po-name">Name</label>
				<Input
					id="po-name"
					value={selection.name}
					disabled={!editable}
					onblur={(e) => saveObject({ name: (e.target as HTMLInputElement).value })}
				/>
			</div>
			<div>
				<div class="flex items-center justify-between mb-1">
					<label class="block text-xs font-medium text-slate-600" for="po-desc">Display description</label>
					{#if editable}
						<button
							class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-violet-600 hover:bg-violet-50 transition"
							onclick={askAiDescribe}
							disabled={!!aiLoading}
						>
							<Sparkles size={11} />
							{aiLoading === 'describe' ? 'Thinking…' : 'Ask AI'}
						</button>
					{/if}
				</div>
				<textarea
					id="po-desc"
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
					rows="2"
					disabled={!editable}
					value={selection.displayDescription ?? ''}
					onblur={(e) => saveObject({ displayDescription: (e.target as HTMLTextAreaElement).value })}
				></textarea>
				{#if aiResult && selection.kind === 'object'}
					<div class="mt-1.5 rounded-md border border-violet-200 bg-violet-50 p-2">
						<p class="text-xs text-violet-800 whitespace-pre-wrap">{aiResult}</p>
						<div class="mt-1.5 flex gap-1.5">
							<button class="rounded bg-violet-600 px-2 py-0.5 text-[11px] font-medium text-white hover:bg-violet-700" onclick={applyAiToDescription}>Apply</button>
							<button class="rounded px-2 py-0.5 text-[11px] text-violet-600 hover:bg-violet-100" onclick={() => aiResult = null}>Dismiss</button>
						</div>
					</div>
				{/if}
			</div>
			<div>
				<div class="flex items-center justify-between mb-1">
					<label class="block text-xs font-medium text-slate-600" for="po-detail">Detailed description (Markdown)</label>
					{#if editable}
						<button
							class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-violet-600 hover:bg-violet-50 transition"
							onclick={askAiSummary}
							disabled={!!aiLoading}
						>
							<Sparkles size={11} />
							{aiLoading === 'summary' ? 'Thinking…' : 'AI Summary'}
						</button>
					{/if}
				</div>
				<textarea
					id="po-detail"
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
					rows="4"
					disabled={!editable}
					value={selection.detailedDescription ?? ''}
					onblur={(e) => saveObject({ detailedDescription: (e.target as HTMLTextAreaElement).value })}
				></textarea>
			</div>
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="po-status">Status</label>
				<select
					id="po-status"
					class="h-9 w-full rounded-md border border-slate-300 px-2 text-sm"
					disabled={!editable}
					value={selection.status}
					onchange={(e) => saveObject({ status: (e.target as HTMLSelectElement).value })}
				>
					{#each statuses as s}<option value={s}>{STATUS_META[s].label}</option>{/each}
				</select>
			</div>
			<label class="flex items-center gap-2 text-sm text-slate-700">
				<input
					type="checkbox"
					class="rounded border-slate-300"
					disabled={!editable}
					checked={selection.isExternal}
					onchange={(e) => saveObject({ isExternal: (e.target as HTMLInputElement).checked })}
				/>
				External
			</label>

			<!-- Tags section -->
			{#if allTags.length > 0}
				<div>
					<div class="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-600">
						<Tag size={12} /> Tags
					</div>
					{#if selection.tags?.length}
						<div class="flex flex-wrap gap-1 mb-2">
							{#each selection.tags as tag}
								<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style="background:{tag.color}22;color:{tag.color}">
									{tag.name}
									{#if editable}
										<button onclick={() => unassignTag(tag.id)} class="hover:opacity-100 opacity-60"><X size={10} /></button>
									{/if}
								</span>
							{/each}
						</div>
					{/if}
					{#if editable && availableTags.length > 0}
						<select
							class="h-8 w-full rounded border border-slate-200 px-2 text-xs text-slate-600"
							value=""
							onchange={(e) => { const v = (e.target as HTMLSelectElement).value; if (v) { assignTag(v); (e.target as HTMLSelectElement).value = ''; } }}
						>
							<option value="">+ Add tag…</option>
							{#each availableTags as t}
								<option value={t.id}>{t.groupName}: {t.name}</option>
							{/each}
						</select>
					{/if}
				</div>
			{/if}
		</div>
		{#if editable}
			<div class="border-t border-slate-200 p-3">
				<Button variant="ghost" size="sm" class="w-full text-red-600" onclick={() => ondelete?.('object', selection!.id)}>
					<Trash2 size={15} /> Delete object
				</Button>
			</div>
		{/if}
	{:else}
		<div class="border-b border-slate-200 px-4 py-3">
			<span class="text-xs font-medium uppercase tracking-wide text-slate-500">Connection</span>
		</div>
		<div class="flex-1 space-y-4 overflow-auto px-4 py-4">
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="pc-label">Label</label>
				<Input id="pc-label" value={selection.label ?? ''} disabled={!editable} onblur={(e) => saveConnection({ label: (e.target as HTMLInputElement).value })} />
			</div>
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="pc-tech">Technology / protocol</label>
				<Input id="pc-tech" value={selection.technology ?? ''} disabled={!editable} onblur={(e) => saveConnection({ technology: (e.target as HTMLInputElement).value })} />
			</div>
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="pc-dir">Direction</label>
				<select id="pc-dir" class="h-9 w-full rounded-md border border-slate-300 px-2 text-sm" disabled={!editable} value={selection.direction} onchange={(e) => saveConnection({ direction: (e.target as HTMLSelectElement).value })}>
					{#each directions as d}<option value={d}>{d}</option>{/each}
				</select>
			</div>
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="pc-style">Line style</label>
				<select id="pc-style" class="h-9 w-full rounded-md border border-slate-300 px-2 text-sm" disabled={!editable} value={selection.lineStyle} onchange={(e) => saveConnection({ lineStyle: (e.target as HTMLSelectElement).value })}>
					{#each lineStyles as s}<option value={s}>{s}</option>{/each}
				</select>
			</div>
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="pc-via">Via (intermediary object)</label>
				<select id="pc-via" class="h-9 w-full rounded-md border border-slate-300 px-2 text-sm" disabled={!editable} value={selection.viaObjectId ?? ''} onchange={(e) => saveConnection({ viaObjectId: (e.target as HTMLSelectElement).value || null })}>
					<option value="">None</option>
					{#each allObjects as o}
						<option value={o.id}>{o.name}</option>
					{/each}
				</select>
			</div>

			<!-- Connection Tags section -->
			{#if allTags.length > 0}
				<div>
					<div class="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-600">
						<Tag size={12} /> Tags
					</div>
					{#if selection.tags?.length}
						<div class="flex flex-wrap gap-1 mb-2">
							{#each selection.tags as tag}
								<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style="background:{tag.color}22;color:{tag.color}">
									{tag.name}
									{#if editable}
										<button onclick={() => unassignConnectionTag(tag.id)} class="hover:opacity-100 opacity-60"><X size={10} /></button>
									{/if}
								</span>
							{/each}
						</div>
					{/if}
					{#if editable && availableConnTags.length > 0}
						<select
							class="h-8 w-full rounded border border-slate-200 px-2 text-xs text-slate-600"
							value=""
							onchange={(e) => { const v = (e.target as HTMLSelectElement).value; if (v) { assignConnectionTag(v); (e.target as HTMLSelectElement).value = ''; } }}
						>
							<option value="">+ Add tag…</option>
							{#each availableConnTags as t}
								<option value={t.id}>{t.groupName}: {t.name}</option>
							{/each}
						</select>
					{/if}
				</div>
			{/if}
		</div>
		{#if editable}
			<div class="border-t border-slate-200 p-3">
				<Button variant="ghost" size="sm" class="w-full text-red-600" onclick={() => ondelete?.('connection', selection!.id)}>
					<Trash2 size={15} /> Delete connection
				</Button>
			</div>
		{/if}
	{/if}
</div>
