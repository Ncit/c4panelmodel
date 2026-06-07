<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { page } from '$app/state';

	const valid = $derived(page.data.valid);
	const email = $derived(page.data.email);

	let newPassword = $state('');
	let confirm = $state('');
</script>

{#if valid}
	<h1 class="text-xl font-semibold text-slate-900">Set a new password</h1>
	<p class="mt-1 text-sm text-slate-500">
		Resetting password for <strong>{email}</strong>.
	</p>

	{#if page.form?.error}
		<p class="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{page.form.error}</p>
	{/if}

	<form method="POST" class="mt-6 space-y-4">
		<Input
			name="password"
			type="password"
			required
			placeholder="New password"
			bind:value={newPassword}
		/>
		<Input
			name="confirm"
			type="password"
			required
			placeholder="Confirm new password"
			bind:value={confirm}
		/>
		<Button type="submit" class="w-full">Update password</Button>
	</form>
{:else}
	<div class="text-center">
		<h1 class="text-xl font-semibold text-slate-900">Invalid or expired link</h1>
		<p class="mt-2 text-sm text-slate-500">
			This password reset link is no longer valid. Please request a new one.
		</p>
		<a href="/reset-password" class="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline">
			Request new link
		</a>
	</div>
{/if}

<p class="mt-6 text-center text-sm text-slate-500">
	<a href="/login" class="font-medium text-blue-600 hover:underline">Back to login</a>
</p>
