<script lang="ts">
	import { enhance } from '$app/forms';
	import WorkspaceShell from '$lib/components/layout/WorkspaceShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<WorkspaceShell user={data.user} workspaces={data.workspaces} workspaceId={data.workspace.id}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Workspace settings</h1>

		<form
			method="POST"
			action="?/update"
			use:enhance={() => async ({ update, result }) => {
				await update();
				if (result.type === 'success') toasts.success('Settings saved');
			}}
			class="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6"
		>
			{#if form?.error}<div class="rounded bg-red-50 px-3 py-2 text-sm text-red-700">{form.error}</div>{/if}
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="name">Name</label>
				<Input id="name" name="name" value={data.workspace.name} required />
			</div>
			<div>
				<label class="mb-1 block text-sm font-medium text-slate-700" for="description">Description</label>
				<Input id="description" name="description" value={data.workspace.description ?? ''} />
			</div>
			<div>
				<span class="mb-1 block text-sm font-medium text-slate-700">Slug</span>
				<code class="text-sm text-slate-500">{data.workspace.slug}</code>
			</div>
			<Button type="submit">Save changes</Button>
		</form>

		<div class="mt-8 rounded-xl border border-red-200 bg-white p-6">
			<h2 class="font-semibold text-red-700">Danger zone</h2>
			<p class="mt-1 text-sm text-slate-500">Deleting a workspace removes all its projects. (Disabled in this build.)</p>
			<Button variant="danger" size="sm" class="mt-3" disabled>Delete workspace</Button>
		</div>
	</div>
</WorkspaceShell>
