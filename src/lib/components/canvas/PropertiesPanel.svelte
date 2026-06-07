<script lang="ts">
	import Input from '$lib/components/ui/Input.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { OBJECT_TYPES, STATUS_META, type ObjectStatus } from '$lib/constants/c4';
	import { api } from '$lib/api';
	import { toasts } from '$lib/stores/toast.svelte';
	import { Trash2, ChevronDown } from '@lucide/svelte';

	interface SelObject {
		kind: 'object';
		id: string;
		name: string;
		type: keyof typeof OBJECT_TYPES;
		status: ObjectStatus;
		isExternal: boolean;
		displayDescription?: string | null;
		detailedDescription?: string | null;
	}
	interface SelConnection {
		kind: 'connection';
		id: string;
		label?: string | null;
		technology?: string | null;
		direction?: string;
		lineStyle?: string;
		description?: string | null;
	}

	interface Props {
		projectId: string;
		selection: SelObject | SelConnection | null;
		editable?: boolean;
		onchange?: () => void;
		ondelete?: (kind: 'object' | 'connection', id: string) => void;
	}
	let { projectId, selection, editable = true, onchange, ondelete }: Props = $props();

	let saving = $state(false);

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
				<label class="mb-1 block text-xs font-medium text-slate-600" for="po-desc">Display description</label>
				<textarea
					id="po-desc"
					class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
					rows="2"
					disabled={!editable}
					value={selection.displayDescription ?? ''}
					onblur={(e) => saveObject({ displayDescription: (e.target as HTMLTextAreaElement).value })}
				></textarea>
			</div>
			<div>
				<label class="mb-1 block text-xs font-medium text-slate-600" for="po-detail">Detailed description (Markdown)</label>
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
