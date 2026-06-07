<script lang="ts">
	import { Construction } from '@lucide/svelte';
	interface Props {
		title: string;
		note?: string;
	}
	let { title, note }: Props = $props();
</script>

<div class="grid place-items-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
	<Construction size={32} class="text-amber-400" />
	<h2 class="mt-3 text-lg font-semibold text-slate-700">{title}</h2>
	<p class="mt-1 max-w-md text-sm text-slate-500">{note ?? 'This area is scaffolded — full functionality is planned for a later iteration.'}</p>
</div>
