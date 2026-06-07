<script lang="ts">
	import { realtime, type PresenceUser } from '$lib/stores/realtime.svelte';

	interface Props {
		/** Current user ID to exclude from the list */
		currentUserId: string;
	}

	let { currentUserId }: Props = $props();

	/** Other users currently on this channel (excluding self). */
	const otherUsers = $derived(
		Object.entries(realtime.presence)
			.flatMap(([key, presences]) => presences)
			.filter((p) => p.user_id !== currentUserId)
			.filter((p, i, arr) => arr.findIndex((x) => x.user_id === p.user_id) === i) // dedupe by user_id
	);

	const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

	function colorFor(userId: string): string {
		let hash = 0;
		for (let i = 0; i < userId.length; i++) hash = (hash * 31 + userId.charCodeAt(i)) | 0;
		return colors[Math.abs(hash) % colors.length];
	}

	function initials(name?: string): string {
		if (!name) return '?';
		return name
			.split(' ')
			.map((w) => w[0])
			.join('')
			.toUpperCase()
			.slice(0, 2);
	}
</script>

{#if otherUsers.length > 0}
	<div class="flex items-center -space-x-2">
		{#each otherUsers as user}
			<div
				class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white shadow-sm"
				style="background-color: {colorFor(user.user_id)}"
				title={user.user_name ?? 'Anonymous'}
			>
				{initials(user.user_name)}
			</div>
		{/each}
		<span class="ml-3 text-xs text-slate-500">{otherUsers.length} editing</span>
	</div>
{/if}
