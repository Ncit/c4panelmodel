<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		trigger: Snippet<[{ toggle: () => void; open: boolean }]>;
		children: Snippet<[{ close: () => void }]>;
		align?: 'left' | 'right';
	}

	let { trigger, children, align = 'left' }: Props = $props();
	let open = $state(false);
	let el: HTMLElement;

	function toggle() {
		open = !open;
	}
	function close() {
		open = false;
	}

	$effect(() => {
		if (!open) return;
		const handler = (e: MouseEvent) => {
			if (el && !el.contains(e.target as Node)) close();
		};
		document.addEventListener('click', handler, true);
		return () => document.removeEventListener('click', handler, true);
	});
</script>

<div class="relative inline-block" bind:this={el}>
	{@render trigger({ toggle, open })}
	{#if open}
		<div
			class="absolute z-40 mt-1 min-w-[180px] rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
			class:right-0={align === 'right'}
			class:left-0={align === 'left'}
		>
			{@render children({ close })}
		</div>
	{/if}
</div>
