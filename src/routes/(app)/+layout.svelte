<script lang="ts">
	import '../../app.css';
	import CommandPalette from '$lib/components/layout/CommandPalette.svelte';
	import { commandPalette } from '$lib/stores/commandPalette.svelte';
	import type { Snippet } from 'svelte';
	let { children }: { children: Snippet } = $props();

	// Global Ctrl/Cmd+K toggles the command palette.
	function onKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			commandPalette.toggle();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

{@render children()}

<CommandPalette />
