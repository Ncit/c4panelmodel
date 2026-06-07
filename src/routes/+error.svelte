<script lang="ts">
	import { page } from '$app/state';

	const status = $derived(page.status);
	const message = $derived(page.error?.message ?? 'Something went wrong.');

	const titles: Record<number, string> = {
		403: "You don't have access",
		404: 'Page not found',
		500: 'Server error'
	};
	const title = $derived(titles[status] ?? 'Error');
	const blurb = $derived(
		status === 404
			? "The page you're looking for doesn't exist or may have been moved."
			: status === 403
				? "You don't have permission to view this resource."
				: message
	);
</script>

<div class="grid min-h-screen place-items-center bg-slate-50 px-6">
	<div class="text-center">
		<p class="text-7xl font-bold text-slate-200">{status}</p>
		<h1 class="mt-2 text-2xl font-bold text-slate-800">{title}</h1>
		<p class="mx-auto mt-2 max-w-sm text-slate-500">{blurb}</p>
		<div class="mt-6 flex justify-center gap-3">
			<a href="/dashboard" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Go to dashboard</a>
			<a href="/" class="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Home</a>
		</div>
	</div>
</div>
