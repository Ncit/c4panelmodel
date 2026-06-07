<script lang="ts">
	import { enhance } from '$app/forms';
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import Avatar from '$lib/components/ui/Avatar.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<DashboardShell user={data.user} workspaces={data.workspaces} currentWorkspaceId={data.currentWorkspaceId}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Profile</h1>
		<div class="mt-6 flex items-center gap-4">
			<Avatar name={data.user.name} email={data.user.email} url={data.user.avatarUrl} size={64} />
			<div>
				<div class="font-medium text-slate-800">{data.user.name ?? 'Unnamed'}</div>
				<div class="text-sm text-slate-500">{data.user.email}</div>
			</div>
		</div>
		<form
			method="POST"
			action="?/update"
			use:enhance={() => async ({ update, result }) => {
				await update();
				if (result.type === 'success') toasts.success('Profile updated');
			}}
			class="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6"
		>
			{#if form?.error}<div class="rounded bg-red-50 px-3 py-2 text-sm text-red-700">{form.error}</div>{/if}
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="name">Display name</label>
				<Input id="name" name="name" value={data.user.name ?? ''} />
			</div>
			<Button type="submit">Save</Button>
		</form>
	</div>
</DashboardShell>
