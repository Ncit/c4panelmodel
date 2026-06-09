<script lang="ts">
	import { api } from '$lib/api';
	import { toasts } from '$lib/stores/toast.svelte';
	import { flowPlayer, type FlowData, type FlowStepData } from '$lib/stores/flowPlayer.svelte';
	import { X, Plus, ChevronUp, ChevronDown, Trash2, Play, Edit3, RotateCcw } from '@lucide/svelte';

	const STEP_TYPES = [
		{ value: 'INTRODUCTION', label: 'Introduction', color: '#3b82f6' },
		{ value: 'MESSAGE', label: 'Message', color: '#8b5cf6' },
		{ value: 'PROCESS', label: 'Process', color: '#f59e0b' },
		{ value: 'INFORMATION', label: 'Information', color: '#06b6d4' },
		{ value: 'ALTERNATE_PATH', label: 'Alt Path', color: '#ec4899' },
		{ value: 'PARALLEL_PATH', label: 'Parallel', color: '#10b981' },
		{ value: 'SUBFLOW', label: 'Sub-flow', color: '#6366f1' },
		{ value: 'CONCLUSION', label: 'Conclusion', color: '#64748b' }
	];

	interface Props {
		projectId: string;
		objects: { id: string; name: string; type: string }[];
		onclose?: () => void;
		onchange?: () => void;
	}
	let { projectId, objects, onclose, onchange }: Props = $props();

	let showAddForm = $state(false);
	let newStepType = $state('MESSAGE');
	let newStepLabel = $state('');
	let newStepDesc = $state('');
	let newSourceId = $state('');
	let newTargetId = $state('');
	let loading = $state(false);

	const flow = $derived(flowPlayer.activeFlow);
	const editing = $derived(flowPlayer.editMode);

	function typeMeta(type: string) {
		return STEP_TYPES.find((t) => t.value === type) ?? STEP_TYPES[1];
	}

	async function addStep() {
		if (!flow) return;
		loading = true;
		try {
			await api.stepAction(projectId, flow.id, {
				action: 'add',
				type: newStepType,
				label: newStepLabel || null,
				description: newStepDesc || null,
				sourceObjectId: newSourceId || null,
				targetObjectId: newTargetId || null
			});
			await refreshFlow();
			showAddForm = false;
			newStepLabel = '';
			newStepDesc = '';
			newSourceId = '';
			newTargetId = '';
		} catch (e) {
			toasts.error('Add step failed: ' + (e as Error).message);
		} finally {
			loading = false;
		}
	}

	async function deleteStep(stepId: string) {
		if (!flow) return;
		try {
			await api.stepAction(projectId, flow.id, { action: 'delete', stepId });
			await refreshFlow();
		} catch (e) {
			toasts.error('Delete step failed: ' + (e as Error).message);
		}
	}

	async function moveStep(stepId: string, direction: 'up' | 'down') {
		if (!flow) return;
		try {
			await api.stepAction(projectId, flow.id, { action: 'move', stepId, direction });
			await refreshFlow();
		} catch {
			/* silent */
		}
	}

	async function refreshFlow() {
		if (!flow) return;
		try {
			const data = await api.flowAction(projectId, { action: 'get', flowId: flow.id });
			if (data.flow) {
				flowPlayer.loadFlow(data as FlowData);
			}
			onchange?.();
		} catch {
			/* silent */
		}
	}

	function objectName(id: string | null) {
		if (!id) return '—';
		return objects.find((o) => o.id === id)?.name ?? id.slice(0, 8);
	}
</script>

<div class="flex h-full flex-col bg-white">
	<!-- Header -->
	<div class="flex items-center justify-between border-b border-slate-200 px-4 py-3">
		<div class="flex items-center gap-2">
			<h3 class="text-sm font-semibold text-slate-800">{flow?.name ?? 'Flow'}</h3>
			<span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
				{flowPlayer.totalSteps} steps
			</span>
		</div>
		<div class="flex items-center gap-1">
			<button
				class="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
				title={editing ? 'Exit edit mode' : 'Edit mode'}
				onclick={() => flowPlayer.toggleEditMode()}
			>
				<Edit3 size={15} class={editing ? 'text-blue-600' : ''} />
			</button>
			<button class="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600" title="Close" onclick={onclose}>
				<X size={15} />
			</button>
		</div>
	</div>

	<!-- Step list -->
	<div class="flex-1 overflow-auto p-2">
		{#if flow?.steps.length}
			<div class="space-y-1">
				{#each flow.steps as step, i (step.id)}
					{@const meta = typeMeta(step.type)}
					<div
						class="group rounded border px-3 py-2 text-sm"
						class:border-blue-300={flowPlayer.currentStepIndex === i}
						class:bg-blue-50={flowPlayer.currentStepIndex === i}
						class:border-slate-200={flowPlayer.currentStepIndex !== i}
					>
						<div class="flex items-center gap-2">
							<span class="text-xs font-bold text-slate-400">{i + 1}</span>
							<span class="h-2 w-2 shrink-0 rounded-full" style="background:{meta.color}"></span>
							<span class="flex-1 truncate font-medium text-slate-700">
								{step.label || meta.label}
							</span>
							{#if editing}
								<div class="flex items-center gap-0.5 opacity-0 group-hover:opacity-100">
									<button onclick={() => moveStep(step.id, 'up')} class="rounded p-0.5 hover:bg-slate-200" title="Move up">
										<ChevronUp size={13} />
									</button>
									<button onclick={() => moveStep(step.id, 'down')} class="rounded p-0.5 hover:bg-slate-200" title="Move down">
										<ChevronDown size={13} />
									</button>
									<button onclick={() => deleteStep(step.id)} class="rounded p-0.5 text-red-400 hover:bg-red-50" title="Delete">
										<Trash2 size={13} />
									</button>
								</div>
							{/if}
						</div>
						{#if step.sourceObject || step.targetObject}
							<div class="mt-1 flex items-center gap-1 text-[11px] text-slate-500">
								<span class="truncate">{objectName(step.sourceObjectId)}</span>
								<span class="text-slate-300">&rarr;</span>
								<span class="truncate">{objectName(step.targetObjectId)}</span>
							</div>
						{/if}
						{#if step.description}
							<p class="mt-1 text-[11px] text-slate-400 line-clamp-2">{step.description}</p>
						{/if}
					</div>
				{/each}
			</div>
		{:else}
			<div class="flex h-32 items-center justify-center text-center text-xs text-slate-400">
				No steps yet. Add steps to build your flow.
			</div>
		{/if}
	</div>

	<!-- Add step form -->
	{#if editing}
		<div class="border-t border-slate-200 p-3">
			{#if showAddForm}
				<div class="space-y-2">
					<select class="h-8 w-full rounded border border-slate-200 px-2 text-xs" bind:value={newStepType}>
						{#each STEP_TYPES as t}<option value={t.value}>{t.label}</option>{/each}
					</select>
					<input class="w-full rounded border border-slate-200 px-2 py-1.5 text-xs" placeholder="Label (optional)" bind:value={newStepLabel} />
					<textarea class="w-full rounded border border-slate-200 px-2 py-1.5 text-xs" rows="2" placeholder="Description (optional)" bind:value={newStepDesc}></textarea>
					<select class="h-8 w-full rounded border border-slate-200 px-2 text-xs" bind:value={newSourceId}>
						<option value="">Source object (optional)</option>
						{#each objects as o}<option value={o.id}>{o.name}</option>{/each}
					</select>
					<select class="h-8 w-full rounded border border-slate-200 px-2 text-xs" bind:value={newTargetId}>
						<option value="">Target object (optional)</option>
						{#each objects as o}<option value={o.id}>{o.name}</option>{/each}
					</select>
					<div class="flex gap-2">
						<button class="flex-1 rounded bg-blue-600 py-1.5 text-xs font-medium text-white hover:bg-blue-700" onclick={addStep} disabled={loading}>
							Add Step
						</button>
						<button class="rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50" onclick={() => showAddForm = false}>
							Cancel
						</button>
					</div>
				</div>
			{:else}
				<button class="flex w-full items-center justify-center gap-1.5 rounded border border-dashed border-slate-300 py-2 text-xs text-slate-500 hover:border-blue-300 hover:text-blue-600" onclick={() => showAddForm = true}>
					<Plus size={14} /> Add Step
				</button>
			{/if}
		</div>
	{/if}

	<!-- Playback controls -->
	<div class="flex items-center justify-between border-t border-slate-200 px-3 py-2">
		<div class="flex items-center gap-1">
			<button class="rounded p-1.5 text-slate-500 hover:bg-slate-100" onclick={() => flowPlayer.stop()} title="Reset">
				<RotateCcw size={14} />
			</button>
			<button class="rounded p-1.5 text-slate-500 hover:bg-slate-100" onclick={() => flowPlayer.prev()} title="Previous">
				<ChevronUp size={14} />
			</button>
			<button
				class="rounded p-1.5 text-slate-500 hover:bg-slate-100"
				onclick={() => flowPlayer.playing ? flowPlayer.pause() : flowPlayer.play()}
				title={flowPlayer.playing ? 'Pause' : 'Play'}
			>
				<Play size={14} class={flowPlayer.playing ? 'fill-blue-600 text-blue-600' : ''} />
			</button>
			<button class="rounded p-1.5 text-slate-500 hover:bg-slate-100" onclick={() => flowPlayer.next()} title="Next">
				<ChevronDown size={14} />
			</button>
		</div>
		<div class="flex items-center gap-1.5">
			<span class="text-[10px] text-slate-400">{flowPlayer.currentStepIndex + 1}/{flowPlayer.totalSteps}</span>
			<select class="h-6 rounded border border-slate-200 px-1 text-[10px]" value={flowPlayer.speed} onchange={(e) => flowPlayer.setSpeed(Number((e.target as HTMLSelectElement).value))}>
				<option value={0.5}>0.5x</option>
				<option value={1}>1x</option>
				<option value={2}>2x</option>
			</select>
		</div>
	</div>
</div>
