<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let loading = $state(false);
</script>

<h1 class="text-xl font-semibold text-slate-900">Create your account</h1>
<p class="mt-1 text-sm text-slate-500">Start modeling your architecture in minutes.</p>

<form
	method="POST"
	class="mt-6 space-y-4"
	use:enhance={() => {
		loading = true;
		return async ({ update }) => {
			await update();
			loading = false;
		};
	}}
>
	{#if form?.error}
		<div class="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{form.error}</div>
	{/if}
	<div>
		<label class="mb-1 block text-sm font-medium text-slate-700" for="name">Name</label>
		<Input id="name" name="name" placeholder="Jane Doe" value={form?.name ?? ''} />
	</div>
	<div>
		<label class="mb-1 block text-sm font-medium text-slate-700" for="email">Email</label>
		<Input id="email" name="email" type="email" required placeholder="you@company.com" value={form?.email ?? ''} />
	</div>
	<div>
		<label class="mb-1 block text-sm font-medium text-slate-700" for="password">Password</label>
		<Input id="password" name="password" type="password" required placeholder="••••••••" />
		<p class="mt-1 text-xs text-slate-400">8+ chars with upper, lower & a number.</p>
	</div>
	<Button type="submit" class="w-full" disabled={loading}>
		{loading ? 'Creating…' : 'Sign up'}
	</Button>
</form>

<p class="mt-6 text-center text-sm text-slate-500">
	Already have an account?
	<a href="/login" class="font-medium text-blue-600 hover:underline">Log in</a>
</p>
