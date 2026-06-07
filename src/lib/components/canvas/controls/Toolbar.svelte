<script lang="ts">
	import { OBJECT_TYPE_LIST, type ObjectType } from '$lib/constants/c4';
	import { User, Box, Component as ComponentIcon, Cylinder, Group as GroupIcon, Boxes } from '@lucide/svelte';

	interface Props {
		oncreate: (type: ObjectType) => void;
		disabled?: boolean;
	}
	let { oncreate, disabled = false }: Props = $props();

	const icons: Record<ObjectType, any> = {
		ACTOR: User,
		SYSTEM: Boxes,
		CONTAINER: Box,
		COMPONENT: ComponentIcon,
		GROUP: GroupIcon,
		STORE: Cylinder
	};
</script>

<div class="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
	{#each OBJECT_TYPE_LIST as t}
		{@const Icon = icons[t.type]}
		<button
			class="flex flex-col items-center gap-0.5 rounded-md px-2 py-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
			title="Add {t.label} ({t.shortcut.toUpperCase()})"
			onclick={() => oncreate(t.type)}
			{disabled}
		>
			<Icon size={18} style="color:{t.color}" />
			<span class="text-[10px] font-medium">{t.label}</span>
		</button>
	{/each}
</div>
