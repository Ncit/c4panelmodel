<script lang="ts">
	import { Handle, Position, type NodeProps } from '@xyflow/svelte';
	import { OBJECT_TYPES, STATUS_META, type ObjectType, type ObjectStatus } from '$lib/constants/c4';
	import { User, Box, Cylinder, Component as ComponentIcon } from '@lucide/svelte';

	let { data, selected }: NodeProps = $props();

	const d = $derived(
		data as {
			name: string;
			type: ObjectType;
			status: ObjectStatus;
			isExternal: boolean;
			displayDescription?: string | null;
			technologies?: string[];
			tagColors?: string[];
		}
	);
	const meta = $derived(OBJECT_TYPES[d.type]);
	const status = $derived(STATUS_META[d.status]);

	const Icon = $derived(
		d.type === 'ACTOR' ? User : d.type === 'STORE' ? Cylinder : d.type === 'COMPONENT' ? ComponentIcon : Box
	);

	// Handle positions: 3 per side.
	const handleDefs = [
		{ pos: Position.Top, ids: ['t1', 't2', 't3'] },
		{ pos: Position.Right, ids: ['r1', 'r2', 'r3'] },
		{ pos: Position.Bottom, ids: ['b1', 'b2', 'b3'] },
		{ pos: Position.Left, ids: ['l1', 'l2', 'l3'] }
	];

	const isPerson = $derived(d.type === 'ACTOR');
	const isStore = $derived(d.type === 'STORE');
</script>

<div
	class="c4-node relative flex min-h-[72px] w-[200px] flex-col gap-1 px-3 py-2.5 text-white shadow-md transition-shadow"
	class:rounded-2xl={isPerson}
	class:rounded-lg={!isPerson && !isStore}
	style="background:{meta.color};border:2px solid {selected ? '#fbbf24' : meta.color};
	{isStore ? 'border-radius:8px 8px 18px 18px / 8px 8px 24px 24px;' : ''}"
>
	{#each handleDefs as side}
		{#each side.ids as id, i}
			<Handle
				type="source"
				position={side.pos}
				id={id}
				class="!h-2 !w-2 !border-white/70 !bg-white/40 hover:!bg-white"
				style={side.pos === Position.Top || side.pos === Position.Bottom
					? `left:${25 + i * 25}%`
					: `top:${25 + i * 25}%`}
			/>
		{/each}
	{/each}

	<div class="flex items-start gap-2">
		<Icon size={16} class="mt-0.5 shrink-0 opacity-90" />
		<div class="min-w-0 flex-1">
			<div class="truncate text-sm font-semibold leading-tight">{d.name}</div>
			<div class="text-[10px] uppercase tracking-wide opacity-75">
				{meta.label}{d.isExternal ? ' · External' : ''}
			</div>
		</div>
	</div>

	{#if d.displayDescription}
		<div class="line-clamp-2 text-[11px] leading-snug opacity-90">{d.displayDescription}</div>
	{/if}

	{#if d.technologies?.length}
		<div class="mt-0.5 flex flex-wrap gap-1">
			{#each d.technologies.slice(0, 3) as tech}
				<span class="rounded bg-white/20 px-1.5 py-px text-[9px]">{tech}</span>
			{/each}
		</div>
	{/if}

	<div class="absolute right-1.5 top-1.5 flex items-center gap-1">
		{#each d.tagColors ?? [] as c}
			<span class="h-2 w-2 rounded-full ring-1 ring-white/50" style="background:{c}"></span>
		{/each}
		<span class="h-2 w-2 rounded-full ring-1 ring-white/50" style="background:{status.color}" title={status.label}></span>
	</div>
</div>
