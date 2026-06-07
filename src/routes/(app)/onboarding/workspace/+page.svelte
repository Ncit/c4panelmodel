<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let loading = $state(false);
</script>

<div class="grid min-h-full place-items-center bg-slate-50 px-4 py-12">
	<div class="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
		<h1 class="text-xl font-semibold text-slate-900">Create a workspace</h1>
		<p class="mt-1 text-sm text-slate-500">A workspace holds your team's projects.</p>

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
			{#if form?.error}<div class="rounded bg-red-50 px-3 py-2 text-sm text-red-700">{form.error}</div>{/if}
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="name">Workspace name</label>
				<Input id="name" name="name" required placeholder="Acme Corp" value={form?.name ?? ''} />
			</div>
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="description">Description</label>
				<Input id="description" name="description" placeholder="Optional" />
			</div>
			<Button type="submit" class="w-full" disabled={loading}>{loading ? 'Creating…' : 'Create workspace'}</Button>
		</form>
	</div>
</div>
