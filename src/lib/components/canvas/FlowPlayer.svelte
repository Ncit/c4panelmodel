<script lang="ts">
	import { flowPlayer } from '$lib/stores/flowPlayer.svelte';
	import { Play, Pause, SkipBack, SkipForward, X, Edit3, ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { onMount, onDestroy } from 'svelte';

	interface Props {
		onedit?: () => void;
		onclose?: () => void;
	}
	let { onedit, onclose }: Props = $props();

	const step = $derived(flowPlayer.currentStep);
	const progress = $derived(flowPlayer.totalSteps > 0 ? ((flowPlayer.currentStepIndex + 1) / flowPlayer.totalSteps) * 100 : 0);

	const STEP_COLORS: Record<string, string> = {
		INTRODUCTION: '#3b82f6',
		MESSAGE: '#8b5cf6',
		PROCESS: '#f59e0b',
		INFORMATION: '#06b6d4',
		ALTERNATE_PATH: '#ec4899',
		PARALLEL_PATH: '#10b981',
		SUBFLOW: '#6366f1',
		CONCLUSION: '#64748b'
	};

	const stepColor = $derived(STEP_COLORS[step?.type ?? ''] ?? '#64748b');

	// Keyboard controls.
	onMount(() => {
		function onKey(e: KeyboardEvent) {
			const tag = (e.target as HTMLElement)?.tagName;
			if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

			switch (e.key) {
				case ' ':
					e.preventDefault();
					flowPlayer.playing ? flowPlayer.pause() : flowPlayer.play();
					break;
				case 'ArrowRight':
					e.preventDefault();
					flowPlayer.next();
					break;
				case 'ArrowLeft':
					e.preventDefault();
					flowPlayer.prev();
					break;
				case 'Escape':
					e.preventDefault();
					onclose?.();
					break;
				case 'e':
					if (e.metaKey || e.ctrlKey) {
						e.preventDefault();
						onedit?.();
					}
					break;
			}
		}
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

{#if flowPlayer.hasFlow}
	<div class="pointer-events-none absolute inset-0 z-20 flex flex-col">
		<!-- Top bar: step info -->
		<div class="pointer-events-auto mx-4 mt-3 flex items-center gap-3 rounded-lg border border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur">
			<div class="flex items-center gap-2">
				<span class="h-3 w-3 rounded-full" style="background:{stepColor}"></span>
				<span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
					{step?.type?.replace('_', ' ') ?? 'Flow'}
				</span>
			</div>
			<div class="flex-1 min-w-0">
				<p class="truncate text-sm font-medium text-slate-800">
					{step?.label ?? `Step ${flowPlayer.currentStepIndex + 1}`}
				</p>
				{#if step?.description}
					<p class="truncate text-xs text-slate-500">{step.description}</p>
				{/if}
			</div>
			<div class="flex items-center gap-1">
				{#if step?.sourceObject}
					<span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">{step.sourceObject.name}</span>
				{/if}
				{#if step?.targetObject}
					<span class="text-slate-300">&rarr;</span>
					<span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">{step.targetObject.name}</span>
				{/if}
			</div>
			<div class="flex items-center gap-1">
				<button class="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600" title="Edit (Cmd+E)" onclick={() => onedit?.()}>
					<Edit3 size={14} />
				</button>
				<button class="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600" title="Close (Esc)" onclick={onclose}>
					<X size={14} />
				</button>
			</div>
		</div>

		<!-- Spacer -->
		<div class="flex-1"></div>

		<!-- Bottom bar: playback controls -->
		<div class="pointer-events-auto mx-auto mb-4 flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 shadow-lg backdrop-blur">
			<!-- Step counter -->
			<span class="w-14 text-center text-xs font-medium text-slate-500">
				{flowPlayer.currentStepIndex + 1} / {flowPlayer.totalSteps}
			</span>

			<!-- Controls -->
			<button class="rounded-full p-1.5 text-slate-500 hover:bg-slate-100" onclick={() => flowPlayer.stop()} title="Reset">
				<SkipBack size={16} />
			</button>
			<button class="rounded-full p-1.5 text-slate-500 hover:bg-slate-100" onclick={() => flowPlayer.prev()} title="Previous (Left arrow)">
				<ChevronLeft size={18} />
			</button>
			<button
				class="rounded-full bg-blue-600 p-2 text-white hover:bg-blue-700"
				onclick={() => flowPlayer.playing ? flowPlayer.pause() : flowPlayer.play()}
				title={flowPlayer.playing ? 'Pause (Space)' : 'Play (Space)'}
			>
				{#if flowPlayer.playing}
					<Pause size={18} />
				{:else}
					<Play size={18} class="ml-0.5" />
				{/if}
			</button>
			<button class="rounded-full p-1.5 text-slate-500 hover:bg-slate-100" onclick={() => flowPlayer.next()} title="Next (Right arrow)">
				<ChevronRight size={18} />
			</button>
			<button class="rounded-full p-1.5 text-slate-500 hover:bg-slate-100" onclick={() => { flowPlayer.goTo(flowPlayer.totalSteps - 1); }} title="End">
				<SkipForward size={16} />
			</button>

			<!-- Speed selector -->
			<select
				class="h-7 rounded border border-slate-200 px-1.5 text-xs text-slate-600"
				value={flowPlayer.speed}
				onchange={(e) => flowPlayer.setSpeed(Number((e.target as HTMLSelectElement).value))}
			>
				<option value={0.5}>0.5x</option>
				<option value={1}>1x</option>
				<option value={2}>2x</option>
			</select>
		</div>

		<!-- Progress bar -->
		<div class="pointer-events-none h-0.5 w-full bg-slate-200">
			<div class="h-full transition-all duration-300" style="width:{progress}%;background:{stepColor}"></div>
		</div>
	</div>
{/if}
