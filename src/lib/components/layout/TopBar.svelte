<script lang="ts">
	import Dropdown from '$lib/components/ui/Dropdown.svelte';
	import Avatar from '$lib/components/ui/Avatar.svelte';
	import { ChevronDown, Search, Bell, Check, Plus } from '@lucide/svelte';
	import { commandPalette } from '$lib/stores/commandPalette.svelte';
	import type { Snippet } from 'svelte';

	interface Ws {
		id: string;
		name: string;
		slug: string;
	}
	interface Proj {
		id: string;
		name: string;
	}
	interface Props {
		user: { name: string | null; email: string; avatarUrl: string | null };
		workspaces?: Ws[];
		currentWorkspace?: Ws | null;
		projects?: Proj[];
		currentProject?: Proj | null;
		notificationCount?: number;
		center?: Snippet;
	}

	let {
		user,
		workspaces = [],
		currentWorkspace = null,
		projects = [],
		currentProject = null,
		notificationCount = 0,
		center
	}: Props = $props();
</script>

<header
	class="flex h-14 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-3 text-sm"
>
	<a href="/dashboard" class="flex items-center gap-2 font-bold text-slate-900">
		<span class="grid h-7 w-7 place-items-center rounded-md bg-blue-600 text-white">C4</span>
	</a>

	<!-- Workspace switcher -->
	{#if currentWorkspace}
		<Dropdown>
			{#snippet trigger({ toggle })}
				<button
					class="flex items-center gap-1 rounded-md px-2 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
					onclick={toggle}
				>
					{currentWorkspace.name}
					<ChevronDown size={14} class="text-slate-400" />
				</button>
			{/snippet}
			{#snippet children({ close })}
				{#each workspaces as ws}
					<a
						href="/dashboard?ws={ws.id}"
						class="flex items-center justify-between px-3 py-1.5 hover:bg-slate-50"
						onclick={close}
					>
						{ws.name}
						{#if ws.id === currentWorkspace.id}<Check size={14} class="text-blue-600" />{/if}
					</a>
				{/each}
				<div class="my-1 border-t border-slate-100"></div>
				<a href="/onboarding/workspace" class="flex items-center gap-2 px-3 py-1.5 text-slate-600 hover:bg-slate-50" onclick={close}>
					<Plus size={14} /> New workspace
				</a>
			{/snippet}
		</Dropdown>
	{/if}

	{#if currentProject}
		<span class="text-slate-300">/</span>
		<Dropdown>
			{#snippet trigger({ toggle })}
				<button
					class="flex items-center gap-1 rounded-md px-2 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
					onclick={toggle}
				>
					{currentProject.name}
					<ChevronDown size={14} class="text-slate-400" />
				</button>
			{/snippet}
			{#snippet children({ close })}
				{#each projects as p}
					<a href="/project/{p.id}" class="block px-3 py-1.5 hover:bg-slate-50" onclick={close}>{p.name}</a>
				{/each}
			{/snippet}
		</Dropdown>
	{/if}

	<div class="flex-1">
		{#if center}{@render center()}{/if}
	</div>

	<button
		class="flex items-center gap-2 rounded-md border border-slate-200 px-2.5 py-1.5 text-slate-400 hover:bg-slate-50"
		onclick={() => commandPalette.open()}
	>
		<Search size={15} />
		<span class="hidden text-xs sm:inline">Search</span>
		<kbd class="hidden rounded bg-slate-100 px-1 text-[10px] sm:inline">⌘K</kbd>
	</button>

	<a href="/dashboard/notifications" class="relative rounded-md p-2 text-slate-500 hover:bg-slate-100">
		<Bell size={18} />
		{#if notificationCount > 0}
			<span class="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[10px] text-white">
				{notificationCount}
			</span>
		{/if}
	</a>

	<Dropdown align="right">
		{#snippet trigger({ toggle })}
			<button onclick={toggle} class="rounded-full">
				<Avatar name={user.name} email={user.email} url={user.avatarUrl} size={30} />
			</button>
		{/snippet}
		{#snippet children({ close })}
			<div class="px-3 py-2">
				<div class="font-medium text-slate-900">{user.name ?? 'Account'}</div>
				<div class="text-xs text-slate-500">{user.email}</div>
			</div>
			<div class="border-t border-slate-100"></div>
			<a href="/profile" class="block px-3 py-1.5 hover:bg-slate-50" onclick={close}>Profile</a>
			<a href="/preferences" class="block px-3 py-1.5 hover:bg-slate-50" onclick={close}>Preferences</a>
			{#if currentWorkspace}
				<a href="/workspace/{currentWorkspace.id}/settings" class="block px-3 py-1.5 hover:bg-slate-50" onclick={close}>Workspace settings</a>
			{/if}
			<div class="border-t border-slate-100"></div>
			<form method="POST" action="/logout">
				<button type="submit" class="block w-full px-3 py-1.5 text-left text-red-600 hover:bg-red-50">Log out</button>
			</form>
		{/snippet}
	</Dropdown>
</header>
