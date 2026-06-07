<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import { Boxes, GitBranch, Layers, Share2, Workflow, Users } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const features = [
		{ icon: Layers, title: 'C4 Model', desc: 'Context, Container & Component diagrams with drill-down navigation.' },
		{ icon: Workflow, title: 'Flows', desc: 'Animate sequences across your architecture, step by step.' },
		{ icon: GitBranch, title: 'Versions & Drafts', desc: 'Snapshot, branch, compare and restore your model.' },
		{ icon: Users, title: 'Collaboration', desc: 'Comments, presence and real-time editing for your team.' },
		{ icon: Share2, title: 'Share & Embed', desc: 'Public links, password protection and live embeds.' },
		{ icon: Boxes, title: 'Export', desc: 'PNG, SVG, PDF, JSON, Mermaid, PlantUML & Structurizr DSL.' }
	];
</script>

<div class="min-h-full bg-gradient-to-b from-slate-50 to-white">
	<header class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
		<a href="/" class="flex items-center gap-2 text-lg font-bold text-slate-900">
			<span class="grid h-8 w-8 place-items-center rounded-md bg-blue-600 text-white">C4</span>
			C4Panel
		</a>
		<nav class="flex items-center gap-3">
			{#if data.user}
				<Button href="/dashboard" size="sm">Go to app</Button>
			{:else}
				<Button href="/login" variant="ghost" size="sm">Log in</Button>
				<Button href="/register" size="sm">Sign up</Button>
			{/if}
		</nav>
	</header>

	<main class="mx-auto max-w-6xl px-6">
		<section class="py-20 text-center">
			<h1 class="mx-auto max-w-3xl text-5xl font-extrabold tracking-tight text-slate-900">
				Map your software architecture, the C4 way.
			</h1>
			<p class="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
				A collaborative, browser-based modeling tool. Build living diagrams, animate flows,
				and keep your whole team aligned on how the system actually works.
			</p>
			<div class="mt-8 flex justify-center gap-3">
				<Button href={data.user ? '/dashboard' : '/register'} size="lg">
					{data.user ? 'Open dashboard' : 'Get started free'}
				</Button>
				<Button href="/login" variant="outline" size="lg">Log in</Button>
			</div>
		</section>

		<section class="grid grid-cols-1 gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
			{#each features as f}
				<div class="rounded-xl border border-slate-200 bg-white p-6">
					<div class="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-600">
						<f.icon size={20} />
					</div>
					<h3 class="text-base font-semibold text-slate-900">{f.title}</h3>
					<p class="mt-1 text-sm text-slate-600">{f.desc}</p>
				</div>
			{/each}
		</section>
	</main>

	<footer class="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
		C4Panel — an open clone of IcePanel. Built with SvelteKit.
	</footer>
</div>
