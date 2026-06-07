<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
</script>

<div class="grid min-h-full place-items-center bg-slate-50 px-4 py-12">
	<div class="w-full max-w-md text-center">
		<h1 class="text-2xl font-bold text-slate-900">Welcome to C4Panel 🎉</h1>
		<p class="mt-2 text-slate-600">Let's set up your first workspace.</p>
		<div class="mt-6 flex justify-center gap-3">
			<Button href="/onboarding/workspace">Create workspace</Button>
			<Button href="/dashboard" variant="outline">Skip to dashboard</Button>
		</div>
	</div>
</div>
