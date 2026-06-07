<script lang="ts">
	interface Props {
		name?: string | null;
		email?: string | null;
		url?: string | null;
		size?: number;
	}
	let { name, email, url, size = 32 }: Props = $props();

	const label = $derived(name || email || '?');
	const initials = $derived(
		label
			.split(/[\s@.]+/)
			.filter(Boolean)
			.slice(0, 2)
			.map((s) => s[0]?.toUpperCase())
			.join('')
	);
	// Deterministic color from the label.
	const hue = $derived(
		[...label].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7)
	);
</script>

{#if url}
	<img src={url} alt={label} class="rounded-full object-cover" style="width:{size}px;height:{size}px" />
{:else}
	<span
		class="inline-grid place-items-center rounded-full font-medium text-white"
		style="width:{size}px;height:{size}px;font-size:{size * 0.4}px;background:hsl({hue} 55% 45%)"
		title={label}
	>
		{initials}
	</span>
{/if}
