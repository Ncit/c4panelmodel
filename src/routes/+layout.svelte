<script lang="ts">
	import '../app.css';
	import { toasts } from '$lib/stores/toast.svelte';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

{@render children()}

<!-- Global toast region -->
<div class="pointer-events-none fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
	{#each toasts.items as t (t.id)}
		<div
			class="pointer-events-auto flex min-w-[260px] max-w-sm items-start gap-3 rounded-lg border bg-white px-4 py-3 shadow-lg"
			class:border-red-200={t.type === 'error'}
			class:border-green-200={t.type === 'success'}
			class:border-slate-200={t.type === 'info'}
		>
			<div
				class="mt-0.5 h-2 w-2 shrink-0 rounded-full"
				class:bg-red-500={t.type === 'error'}
				class:bg-green-500={t.type === 'success'}
				class:bg-blue-500={t.type === 'info'}
			></div>
			<div class="flex-1 text-sm text-slate-700">{t.message}</div>
			<button class="text-slate-400 hover:text-slate-600" onclick={() => toasts.dismiss(t.id)}>
				&times;
			</button>
		</div>
	{/each}
</div>
