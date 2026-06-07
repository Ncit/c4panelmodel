<script lang="ts">
	import { page } from '$app/state';
	import { LayoutGrid, FolderKanban, LayoutTemplate, Activity, Bell } from '@lucide/svelte';

	const items = [
		{ href: '/dashboard', label: 'Home', icon: LayoutGrid, exact: true },
		{ href: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
		{ href: '/dashboard/templates', label: 'Templates', icon: LayoutTemplate },
		{ href: '/dashboard/activity', label: 'Activity', icon: Activity },
		{ href: '/dashboard/notifications', label: 'Notifications', icon: Bell }
	];

	function active(href: string, exact?: boolean) {
		return exact ? page.url.pathname === href : page.url.pathname.startsWith(href);
	}
</script>

<nav class="flex flex-col gap-0.5">
	{#each items as item}
		<a
			href={item.href}
			class="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors"
			class:bg-blue-50={active(item.href, item.exact)}
			class:text-blue-700={active(item.href, item.exact)}
			class:text-slate-600={!active(item.href, item.exact)}
			class:hover:bg-slate-100={!active(item.href, item.exact)}
		>
			<item.icon size={17} />
			{item.label}
		</a>
	{/each}
</nav>
