<script lang="ts">
	import { enhance } from '$app/forms';
	import DashboardShell from '$lib/components/layout/DashboardShell.svelte';
	import Avatar from '$lib/components/ui/Avatar.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import { uploadAvatar } from '$lib/storage';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let avatarFile = $state<File | null>(null);
	let uploading = $state(false);

	async function handleAvatarUpload() {
		if (!avatarFile) return;
		uploading = true;
		try {
			const url = await uploadAvatar(data.user.id, avatarFile);
			// Submit the URL to the server action to persist it
			const formEl = document.getElementById('avatar-form') as HTMLFormElement;
			const input = formEl.querySelector('input[name="avatarUrl"]') as HTMLInputElement;
			input.value = url;
			formEl.requestSubmit();
			toasts.success('Avatar updated');
		} catch (e) {
			toasts.error('Upload failed: ' + (e as Error).message);
		} finally {
			uploading = false;
			avatarFile = null;
		}
	}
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

		<!-- Avatar upload -->
		<form id="avatar-form" method="POST" action="?/avatar" use:enhance class="mt-4">
			<input type="hidden" name="avatarUrl" value="" />
			<div class="flex items-center gap-3">
				<label
					class="cursor-pointer rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
				>
					{uploading ? 'Uploading…' : 'Change avatar'}
					<input
						type="file"
						accept="image/jpeg,image/png,image/webp,image/gif"
						class="sr-only"
						onchange={(e) => {
							const file = (e.target as HTMLInputElement).files?.[0];
							if (file) {
								avatarFile = file;
								handleAvatarUpload();
							}
						}}
					/>
				</label>
				{#if data.user.avatarUrl}
					<button
						type="button"
						class="text-sm text-slate-500 hover:text-red-500"
						onclick={() => {
							const formEl = document.getElementById('avatar-form') as HTMLFormElement;
							const input = formEl.querySelector('input[name="avatarUrl"]') as HTMLInputElement;
							input.value = '';
							formEl.requestSubmit();
						}}
					>
						Remove
					</button>
				{/if}
			</div>
		</form>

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
