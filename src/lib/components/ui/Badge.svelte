<script lang="ts">
	import { cn } from '$lib/utils/cn';
	import type { Snippet } from 'svelte';

	interface Props {
		color?: string; // hex; if provided overrides variant
		variant?: 'gray' | 'blue' | 'green' | 'amber' | 'red';
		children: Snippet;
		class?: string;
	}
	let { color, variant = 'gray', children, class: klass }: Props = $props();

	const variants = {
		gray: 'bg-slate-100 text-slate-700',
		blue: 'bg-blue-100 text-blue-700',
		green: 'bg-green-100 text-green-700',
		amber: 'bg-amber-100 text-amber-700',
		red: 'bg-red-100 text-red-700'
	};
</script>

{#if color}
	<span
		class={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium', klass)}
		style="background:{color}22;color:{color}"
	>
		{@render children()}
	</span>
{:else}
	<span
		class={cn(
			'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
			variants[variant],
			klass
		)}
	>
		{@render children()}
	</span>
{/if}
