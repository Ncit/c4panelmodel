<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let loading = $state(false);
</script>

<h1 class="text-xl font-semibold text-slate-900">Welcome back</h1>
<p class="mt-1 text-sm text-slate-500">Log in to your workspace.</p>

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
		<label class="mb-1 block text-sm font-medium text-slate-700" for="email">Email</label>
		<Input id="email" name="email" type="email" required placeholder="you@company.com" value={form?.email ?? ''} />
	</div>
	<div>
		<div class="mb-1 flex items-center justify-between">
			<label class="block text-sm font-medium text-slate-700" for="password">Password</label>
			<a href="/reset-password" class="text-xs text-blue-600 hover:underline">Forgot?</a>
		</div>
		<Input id="password" name="password" type="password" required placeholder="••••••••" />
	</div>
	<label class="flex items-center gap-2 text-sm text-slate-600">
		<input type="checkbox" name="remember" class="rounded border-slate-300" />
		Remember me
	</label>
	<Button type="submit" class="w-full" disabled={loading}>
		{loading ? 'Logging in…' : 'Log in'}
	</Button>
</form>

<p class="mt-6 text-center text-sm text-slate-500">
	No account?
	<a href="/register" class="font-medium text-blue-600 hover:underline">Sign up</a>
</p>
