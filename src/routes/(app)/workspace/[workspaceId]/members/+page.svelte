<script lang="ts">
	import { enhance } from '$app/forms';
	import WorkspaceShell from '$lib/components/layout/WorkspaceShell.svelte';
	import Avatar from '$lib/components/ui/Avatar.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { relativeTime } from '$lib/utils/date';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	const roles = ['OWNER', 'ADMIN', 'EDITOR', 'VIEWER'];
	const canManage = $derived(data.role === 'OWNER' || data.role === 'ADMIN');
</script>

<WorkspaceShell user={data.user} workspaces={data.workspaces} workspaceId={data.workspace.id}>
	<div class="mx-auto max-w-3xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Members</h1>

		{#if canManage}
			<form method="POST" action="?/invite" use:enhance class="mt-5 flex items-end gap-2 rounded-xl border border-slate-200 bg-white p-4">
				<div class="flex-1">
					<label class="mb-1 block text-sm font-medium text-slate-700" for="email">Invite by email</label>
					<Input id="email" name="email" type="email" placeholder="teammate@company.com" />
				</div>
				<select name="role" class="h-10 rounded-md border border-slate-300 px-2 text-sm">
					{#each roles.filter((r) => r !== 'OWNER') as r}<option value={r}>{r}</option>{/each}
				</select>
				<Button type="submit">Invite</Button>
			</form>
			{#if form?.error}<p class="mt-2 text-sm text-red-600">{form.error}</p>{/if}
		{/if}

		<div class="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
			{#each data.members as m}
				<div class="flex items-center gap-3 px-4 py-3">
					<Avatar name={m.user.name} email={m.user.email} url={m.user.avatarUrl} size={36} />
					<div class="flex-1">
						<div class="font-medium text-slate-800">{m.user.name ?? m.user.email}</div>
						<div class="text-xs text-slate-400">{m.user.email} · joined {relativeTime(m.joinedAt)}</div>
					</div>
					{#if canManage && m.role !== 'OWNER'}
						<form method="POST" action="?/changeRole" use:enhance>
							<input type="hidden" name="memberId" value={m.id} />
							<select name="role" class="h-8 rounded border border-slate-200 px-1.5 text-xs" onchange={(e) => e.currentTarget.form?.requestSubmit()}>
								{#each roles.filter((r) => r !== 'OWNER') as r}<option value={r} selected={r === m.role}>{r}</option>{/each}
							</select>
						</form>
						<form method="POST" action="?/remove" use:enhance>
							<input type="hidden" name="memberId" value={m.id} />
							<Button type="submit" variant="ghost" size="sm" class="text-red-600">Remove</Button>
						</form>
					{:else}
						<Badge variant={m.role === 'OWNER' ? 'blue' : 'gray'}>{m.role}</Badge>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</WorkspaceShell>
