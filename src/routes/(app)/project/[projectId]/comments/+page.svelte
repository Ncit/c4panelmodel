<script lang="ts">
	import { enhance } from '$app/forms';
	import ProjectShell from '$lib/components/layout/ProjectShell.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Avatar from '$lib/components/ui/Avatar.svelte';
	import { Trash2, Check, MessageSquare, HelpCircle, AlertTriangle, Lightbulb } from '@lucide/svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let content = $state('');
	let type = $state('COMMENT');

	const TYPE_META: Record<string, { icon: typeof MessageSquare; color: string; label: string }> = {
		COMMENT: { icon: MessageSquare, color: '#64748b', label: 'Comment' },
		QUESTION: { icon: HelpCircle, color: '#2563eb', label: 'Question' },
		ISSUE: { icon: AlertTriangle, color: '#dc2626', label: 'Issue' },
		IDEA: { icon: Lightbulb, color: '#d97706', label: 'Idea' }
	};

	function rel(iso: string) {
		const d = new Date(iso);
		return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
	}
</script>

<ProjectShell user={data.user} project={data.project} projects={data.projectsList} workspaces={data.workspaces}>
	<div class="mx-auto max-w-2xl px-8 py-8">
		<h1 class="text-2xl font-bold text-slate-900">Comments</h1>
		<p class="mt-1 text-slate-500">Discuss this project's architecture with your team.</p>

		<form
			method="POST"
			action="?/create"
			use:enhance={() => {
				return async ({ update }) => {
					await update({ reset: false });
					content = '';
				};
			}}
			class="mt-5 rounded-xl border border-slate-200 bg-white p-4"
		>
			<textarea
				name="content"
				bind:value={content}
				rows="3"
				placeholder="Add a comment, question, issue or idea…"
				class="w-full resize-none rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400"
			></textarea>
			<div class="mt-2 flex items-center justify-between">
				<select name="type" bind:value={type} class="h-8 rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-600">
					{#each data.types as t}<option value={t}>{TYPE_META[t]?.label ?? t}</option>{/each}
				</select>
				<Button type="submit" size="sm" disabled={!content.trim()}>Post</Button>
			</div>
		</form>
		{#if form?.error}<p class="mt-2 text-sm text-red-600">{form.error}</p>{/if}

		<div class="mt-6 space-y-3">
			{#each data.comments as c}
				{@const meta = TYPE_META[c.type] ?? TYPE_META.COMMENT}
				{@const Icon = meta.icon}
				<div class="rounded-xl border border-slate-200 bg-white p-4" class:opacity-60={c.resolved}>
					<div class="flex items-start gap-3">
						<Avatar name={c.author.name} email={c.author.email} url={c.author.avatarUrl} size={32} />
						<div class="min-w-0 flex-1">
							<div class="flex items-center gap-2 text-sm">
								<span class="font-medium text-slate-800">{c.author.name ?? c.author.email}</span>
								<span class="inline-flex items-center gap-1 text-xs" style="color:{meta.color}">
									<Icon size={12} /> {meta.label}
								</span>
								{#if c.object}<span class="text-xs text-slate-400">on {c.object}</span>{/if}
								{#if c.resolved}<span class="rounded bg-green-100 px-1.5 py-0.5 text-[10px] font-medium text-green-700">Resolved</span>{/if}
								<span class="ml-auto text-xs text-slate-400">{rel(c.createdAt)}</span>
							</div>
							<p class="mt-1 whitespace-pre-wrap text-sm text-slate-700">{c.content}</p>
							<div class="mt-2 flex items-center gap-3 text-xs">
								<form method="POST" action="?/toggleResolved" use:enhance class="inline">
									<input type="hidden" name="id" value={c.id} />
									<button type="submit" class="inline-flex items-center gap-1 text-slate-400 hover:text-green-600">
										<Check size={13} /> {c.resolved ? 'Reopen' : 'Resolve'}
									</button>
								</form>
								<form method="POST" action="?/delete" use:enhance class="inline">
									<input type="hidden" name="id" value={c.id} />
									<button type="submit" class="inline-flex items-center gap-1 text-slate-400 hover:text-red-600">
										<Trash2 size={13} /> Delete
									</button>
								</form>
							</div>
						</div>
					</div>
				</div>
			{/each}
			{#if !data.comments.length}
				<p class="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-slate-400">
					No comments yet. Start the conversation above.
				</p>
			{/if}
		</div>
	</div>
</ProjectShell>
