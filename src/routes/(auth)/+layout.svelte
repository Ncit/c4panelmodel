<script lang="ts">
	import '../../app.css';
	import type { Snippet } from 'svelte';
	let { children }: { children: Snippet } = $props();
</script>

<div class="grid min-h-full place-items-center bg-slate-50 px-4 py-12">
	<div class="w-full max-w-sm">
		<a href="/" class="mb-8 flex items-center justify-center gap-2 text-xl font-bold text-slate-900">
			<span class="grid h-8 w-8 place-items-center rounded-md bg-blue-600 text-white">C4</span>
			C4Panel
		</a>
		<div class="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
			{@render children()}
		</div>
	</div>
</div>
