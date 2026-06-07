<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { page } from '$app/state';

	let sent = $state(false);
	let email = $state('');

	const formError = $derived(page.form?.error);
</script>

<h1 class="text-xl font-semibold text-slate-900">Reset your password</h1>

{#if sent || page.form?.success}
	<p class="mt-3 text-sm text-slate-600">
		If an account exists for <strong>{email}</strong>, we've sent a reset link.
		Check your inbox and follow the instructions.
	</p>
{:else}
	<p class="mt-1 text-sm text-slate-500">We'll email you a reset link.</p>

	{#if formError}
		<p class="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>
	{/if}

	<form method="POST" class="mt-6 space-y-4" onsubmit={() => { sent = true; }}>
		<Input name="email" type="email" required placeholder="you@company.com" bind:value={email} />
		<Button type="submit" class="w-full">Send reset link</Button>
	</form>
{/if}

<p class="mt-6 text-center text-sm text-slate-500">
	<a href="/login" class="font-medium text-blue-600 hover:underline">Back to login</a>
</p>
