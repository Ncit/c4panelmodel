<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { ArrowLeft, Plus, Trash2, ArrowUp, ArrowDown, Play, Pause, SkipBack, SkipForward, ArrowRight } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let stepType = $state('MESSAGE');
	let label = $state('');
	let description = $state('');
	let sourceObjectId = $state('');
	let targetObjectId = $state('');

	// ---- Playback state ----
	let playing = $state(false);
	let cursor = $state(0); // index of the highlighted step, -1 = none
	let timer: ReturnType<typeof setInterval> | null = null;

	const steps = $derived(data.flow.steps);

	function startPlay() {
		if (steps.length === 0) return;
		playing = true;
		if (cursor < 0 || cursor >= steps.length) cursor = 0;
		clearTimer();
		timer = setInterval(() => {
			if (cursor >= steps.length - 1) {
				stopPlay();
			} else {
				cursor += 1;
			}
		}, 1600);
	}
	function stopPlay() {
		playing = false;
		clearTimer();
	}
	function clearTimer() {
		if (timer) {
			clearInterval(timer);
			timer = null;
		}
	}
	function stepTo(i: number) {
		stopPlay();
		cursor = Math.max(0, Math.min(i, steps.length - 1));
	}

	$effect(() => {
		// Stop playback if the steps change (e.g. after add/delete).
		void steps.length;
		return () => clearTimer();
	});

	const TYPE_LABEL: Record<string, string> = {
		INTRODUCTION: 'Intro',
		MESSAGE: 'Message',
		PROCESS: 'Process',
		ALTERNATE_PATH: 'Alternate',
		PARALLEL_PATH: 'Parallel',
		INFORMATION: 'Info',
		CONCLUSION: 'Conclusion'
	};
	const TYPE_COLOR: Record<string, string> = {
		INTRODUCTION: '#16a34a',
		MESSAGE: '#2563eb',
		PROCESS: '#7c3aed',
		ALTERNATE_PATH: '#d97706',
		PARALLEL_PATH: '#0891b2',
		INFORMATION: '#64748b',
		CONCLUSION: '#dc2626'
	};
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-4xl px-8 py-8">
		<a href="/project/{data.project.id}/flows" class="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
			<ArrowLeft size={15} /> All flows
		</a>
		<div class="mt-2 flex items-center justify-between">
			<div>
				<h1 class="text-2xl font-bold text-slate-900">{data.flow.name}</h1>
				{#if data.flow.diagram}
					<p class="mt-0.5 text-sm text-slate-500">
						on <a href="/project/{data.project.id}/diagram/{data.flow.diagram.id}" class="text-blue-600 hover:underline">{data.flow.diagram.name}</a>
					</p>
				{/if}
			</div>
		</div>

		<div class="mt-5 grid gap-6 lg:grid-cols-[1fr_300px]">
			<!-- Step list / playback stage -->
			<div class="rounded-xl border border-slate-200 bg-white">
				<div class="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5">
					<span class="text-sm font-medium text-slate-600">Steps</span>
					<span class="text-xs text-slate-400">({steps.length})</span>
					<div class="ml-auto flex items-center gap-1">
						<button class="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30" onclick={() => stepTo(cursor - 1)} disabled={steps.length === 0} title="Previous"><SkipBack size={15} /></button>
						{#if playing}
							<button class="rounded bg-blue-600 p-1.5 text-white hover:bg-blue-700" onclick={stopPlay} title="Pause"><Pause size={15} /></button>
						{:else}
							<button class="rounded bg-blue-600 p-1.5 text-white hover:bg-blue-700 disabled:opacity-30" onclick={startPlay} disabled={steps.length === 0} title="Play"><Play size={15} /></button>
						{/if}
						<button class="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30" onclick={() => stepTo(cursor + 1)} disabled={steps.length === 0} title="Next"><SkipForward size={15} /></button>
					</div>
				</div>

				<ol class="divide-y divide-slate-100">
					{#each steps as s, i (s.id)}
						<li
							class="flex items-start gap-3 px-4 py-3 transition-colors"
							class:bg-blue-50={i === cursor}
						>
							<span
								class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
								style="background:{TYPE_COLOR[s.type] ?? '#64748b'}"
							>{i + 1}</span>
							<div class="min-w-0 flex-1">
								<div class="flex items-center gap-2">
									<span class="text-xs font-medium uppercase tracking-wide" style="color:{TYPE_COLOR[s.type] ?? '#64748b'}">{TYPE_LABEL[s.type] ?? s.type}</span>
									{#if s.source || s.target}
										<span class="inline-flex items-center gap-1 text-xs text-slate-500">
											{s.source ?? '?'} <ArrowRight size={11} /> {s.target ?? '?'}
										</span>
									{/if}
								</div>
								{#if s.label}<div class="text-sm font-medium text-slate-800">{s.label}</div>{/if}
								{#if s.description}<div class="text-sm text-slate-500">{s.description}</div>{/if}
							</div>
							<div class="flex shrink-0 items-center gap-0.5">
								<form method="POST" action="?/moveStep" use:enhance>
									<input type="hidden" name="stepId" value={s.id} /><input type="hidden" name="dir" value="up" />
									<button type="submit" class="rounded p-1 text-slate-300 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-20" disabled={i === 0} title="Move up"><ArrowUp size={13} /></button>
								</form>
								<form method="POST" action="?/moveStep" use:enhance>
									<input type="hidden" name="stepId" value={s.id} /><input type="hidden" name="dir" value="down" />
									<button type="submit" class="rounded p-1 text-slate-300 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-20" disabled={i === steps.length - 1} title="Move down"><ArrowDown size={13} /></button>
								</form>
								<form method="POST" action="?/deleteStep" use:enhance>
									<input type="hidden" name="stepId" value={s.id} />
									<button type="submit" class="rounded p-1 text-slate-300 hover:bg-slate-100 hover:text-red-600" title="Delete step"><Trash2 size={13} /></button>
								</form>
							</div>
						</li>
					{/each}
					{#if steps.length === 0}
						<li class="px-4 py-10 text-center text-sm text-slate-400">No steps yet — add the first one on the right.</li>
					{/if}
				</ol>
			</div>

			<!-- Add-step form -->
			<div class="h-fit rounded-xl border border-slate-200 bg-white p-4">
				<h3 class="text-sm font-semibold text-slate-700">Add step</h3>
				<form
					method="POST"
					action="?/addStep"
					use:enhance={() => {
						return async ({ update }) => {
							await update({ reset: false });
							label = '';
							description = '';
							sourceObjectId = '';
							targetObjectId = '';
						};
					}}
					class="mt-3 space-y-2.5"
				>
					<select name="type" bind:value={stepType} class="h-9 w-full rounded-md border border-slate-300 bg-white px-2 text-sm text-slate-700">
						{#each data.stepTypes as t}<option value={t}>{TYPE_LABEL[t] ?? t}</option>{/each}
					</select>
					<Input name="label" bind:value={label} placeholder="Label (optional)" />
					<textarea name="description" bind:value={description} rows="2" placeholder="Description (optional)" class="w-full resize-none rounded-md border border-slate-300 px-2 py-1.5 text-sm outline-none focus:border-blue-400"></textarea>
					<div class="grid grid-cols-2 gap-2">
						<select name="sourceObjectId" bind:value={sourceObjectId} class="h-9 w-full rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-600">
							<option value="">From…</option>
							{#each data.objects as o}<option value={o.id}>{o.name}</option>{/each}
						</select>
						<select name="targetObjectId" bind:value={targetObjectId} class="h-9 w-full rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-600">
							<option value="">To…</option>
							{#each data.objects as o}<option value={o.id}>{o.name}</option>{/each}
						</select>
					</div>
					<Button type="submit" class="w-full"><Plus size={15} /> Add step</Button>
					{#if form?.error}<p class="text-xs text-red-600">{form.error}</p>{/if}
				</form>
			</div>
		</div>
	</div>
</ProjectShell>
