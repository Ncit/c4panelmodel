<script lang="ts">
	import { enhance } from '$app/forms';
	import WorkspaceShell from '$lib/components/layout/WorkspaceShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import { toasts } from '$lib/stores/toast.svelte';
	import { Shield, Key, Users, Webhook, Plus, Trash2 } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let activeTab = $state<'general' | 'sso' | 'api' | 'webhooks'>('general');

	// SSO state
	let ssoProvider = $state(data.workspace.ssoProvider ?? '');
	let ssoDomain = $state(data.workspace.ssoDomain ?? '');
	let ssoEntityId = $state(data.workspace.ssoEntityId ?? '');
	let ssoCallbackUrl = $state(data.workspace.ssoCallbackUrl ?? '');
	let scimEnabled = $state(data.workspace.scimEnabled ?? false);

	// Webhook state
	let webhookUrl = $state('');
	let webhookEvents = $state('object.created,object.updated,diagram.created');

	const tabs = [
		{ id: 'general' as const, label: 'General', icon: null },
		{ id: 'sso' as const, label: 'SSO / SAML', icon: Shield },
		{ id: 'api' as const, label: 'API Keys', icon: Key },
		{ id: 'webhooks' as const, label: 'Webhooks', icon: Webhook }
	];
</script>

<WorkspaceShell user={data.user} workspaces={data.workspaces} workspaceId={data.workspace.id}>
	<div class="mx-auto max-w-3xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Workspace settings</h1>

		<!-- Tab navigation -->
		<div class="mt-6 flex gap-1 border-b border-slate-200">
			{#each tabs as tab}
				<button
					class="flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium transition
						{activeTab === tab.id
							? 'border-violet-600 text-violet-700'
							: 'border-transparent text-slate-500 hover:text-slate-700'}"
					onclick={() => activeTab = tab.id}
				>
					{#if tab.icon}<tab.icon size={14} />{/if}
					{tab.label}
				</button>
			{/each}
		</div>

		<!-- General tab -->
		{#if activeTab === 'general'}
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
		{/if}

		<!-- SSO / SAML tab -->
		{#if activeTab === 'sso'}
			<form
				method="POST"
				action="?/updateSso"
				use:enhance={() => async ({ update, result }) => {
					await update();
					if (result.type === 'success') toasts.success('SSO settings saved');
				}}
				class="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6"
			>
				<div class="flex items-center gap-2">
					<Shield size={18} class="text-violet-600" />
					<h2 class="text-lg font-semibold text-slate-900">Single Sign-On (SSO)</h2>
				</div>
				<p class="text-sm text-slate-500">Configure SAML or OIDC-based SSO for your workspace. Requires Supabase SSO to be enabled.</p>

				<div>
					<label class="mb-1 block text-sm font-medium text-slate-700" for="sso-provider">SSO Provider</label>
					<select id="sso-provider" name="ssoProvider" class="h-9 w-full rounded-md border border-slate-300 px-2 text-sm" bind:value={ssoProvider}>
						<option value="">Disabled</option>
						<option value="saml">SAML 2.0</option>
						<option value="oidc">OpenID Connect (OIDC)</option>
						<option value="google">Google Workspace</option>
						<option value="azure">Azure AD / Entra ID</option>
					</select>
				</div>

				{#if ssoProvider}
					<div>
						<label class="mb-1 block text-sm font-medium text-slate-700" for="sso-domain">Email domain</label>
						<Input id="sso-domain" name="ssoDomain" placeholder="example.com" bind:value={ssoDomain} />
						<p class="mt-0.5 text-xs text-slate-400">Users with this email domain will automatically use SSO.</p>
					</div>

					{#if ssoProvider === 'saml'}
						<div>
							<label class="mb-1 block text-sm font-medium text-slate-700" for="sso-entity-id">Entity ID (Issuer)</label>
							<Input id="sso-entity-id" name="ssoEntityId" placeholder="https://idp.example.com/saml" bind:value={ssoEntityId} />
						</div>
						<div>
							<label class="mb-1 block text-sm font-medium text-slate-700" for="sso-callback">ACS / Callback URL</label>
							<Input id="sso-callback" name="ssoCallbackUrl" placeholder="https://your-app.supabase.co/auth/v1/sso/saml/acs" bind:value={ssoCallbackUrl} />
							<p class="mt-0.5 text-xs text-slate-400">Provide this URL to your identity provider as the Assertion Consumer Service (ACS) endpoint.</p>
						</div>
					{:else if ssoProvider === 'oidc'}
						<div>
							<label class="mb-1 block text-sm font-medium text-slate-700" for="sso-entity-id">Issuer URL</label>
							<Input id="sso-entity-id" name="ssoEntityId" placeholder="https://accounts.google.com" bind:value={ssoEntityId} />
						</div>
						<div>
							<label class="mb-1 block text-sm font-medium text-slate-700" for="sso-callback">Redirect URL</label>
							<Input id="sso-callback" name="ssoCallbackUrl" placeholder="https://your-app.supabase.co/auth/v1/callback" bind:value={ssoCallbackUrl} />
						</div>
					{/if}

					<hr class="border-slate-200" />

					<label class="flex items-center gap-2 text-sm text-slate-700">
						<input type="checkbox" name="scimEnabled" class="rounded border-slate-300" bind:checked={scimEnabled} />
						Enable SCIM provisioning
					</label>
					{#if scimEnabled}
						<div class="rounded-md bg-slate-50 p-3">
							<p class="text-xs font-medium text-slate-600">SCIM Endpoint</p>
							<code class="text-xs text-slate-500">/api/scim/v2/{data.workspace.id}</code>
							<p class="mt-1 text-xs text-slate-400">Use this endpoint with your identity provider to auto-provision users.</p>
						</div>
					{/if}
				{/if}

				<Button type="submit">Save SSO settings</Button>
			</form>
		{/if}

		<!-- API Keys tab -->
		{#if activeTab === 'api'}
			<div class="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6">
				<div class="flex items-center gap-2">
					<Key size={18} class="text-violet-600" />
					<h2 class="text-lg font-semibold text-slate-900">API Keys</h2>
				</div>
				<p class="text-sm text-slate-500">
					Generate API keys to access the REST API. Use Bearer token authentication on <code class="text-xs">/api/v1/</code> endpoints.
				</p>

				<form
					method="POST"
					action="?/createApiKey"
					use:enhance={() => async ({ update, result }) => {
						await update();
						if (result.type === 'success') toasts.success('API key created — copy it now, it won\'t be shown again');
					}}
					class="flex items-end gap-3"
				>
					<div class="flex-1">
						<label class="mb-1 block text-xs font-medium text-slate-600" for="key-name">Key name</label>
						<Input id="key-name" name="name" placeholder="CI/CD Pipeline" required />
					</div>
					<Button type="submit" size="sm"><Plus size={14} /> Generate key</Button>
				</form>

				{#if form?.apiKey}
					<div class="rounded-md border border-green-200 bg-green-50 p-3">
						<p class="text-xs font-medium text-green-800">New API key created — copy it now!</p>
						<code class="mt-1 block break-all rounded bg-green-100 px-2 py-1 text-xs text-green-900">{form.apiKey}</code>
					</div>
				{/if}
			</div>
		{/if}

		<!-- Webhooks tab -->
		{#if activeTab === 'webhooks'}
			<div class="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6">
				<div class="flex items-center gap-2">
					<Webhook size={18} class="text-violet-600" />
					<h2 class="text-lg font-semibold text-slate-900">Webhooks</h2>
				</div>
				<p class="text-sm text-slate-500">Receive HTTP POST notifications when architecture model events occur.</p>

				<form
					method="POST"
					action="?/createWebhook"
					use:enhance={() => async ({ update, result }) => {
						await update();
						if (result.type === 'success') {
							toasts.success('Webhook created');
							webhookUrl = '';
						}
					}}
					class="space-y-3"
				>
					<div>
						<label class="mb-1 block text-xs font-medium text-slate-600" for="wh-url">Endpoint URL</label>
						<Input id="wh-url" name="url" type="url" placeholder="https://hooks.example.com/c4panel" bind:value={webhookUrl} required />
					</div>
					<div>
						<label class="mb-1 block text-xs font-medium text-slate-600" for="wh-events">Events (comma-separated)</label>
						<Input id="wh-events" name="events" bind:value={webhookEvents} placeholder="object.created,object.updated,diagram.created" />
						<p class="mt-0.5 text-xs text-slate-400">Available: object.created, object.updated, object.deleted, connection.created, diagram.created, version.created, flow.created</p>
					</div>
					<Button type="submit" size="sm"><Plus size={14} /> Add webhook</Button>
				</form>
			</div>
		{/if}

		<!-- Danger zone -->
		<div class="mt-8 rounded-xl border border-red-200 bg-white p-6">
			<h2 class="font-semibold text-red-700">Danger zone</h2>
			<p class="mt-1 text-sm text-slate-500">Deleting a workspace removes all its projects. (Disabled in this build.)</p>
			<Button variant="danger" size="sm" class="mt-3" disabled>Delete workspace</Button>
		</div>
	</div>
</WorkspaceShell>
