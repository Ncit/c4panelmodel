<script lang="ts">
	import { page } from '$app/state';

	const message = $derived(page.data.message);
</script>

<div class="text-center">
	<h1 class="text-xl font-semibold text-slate-900">Verification failed</h1>
	<p class="mt-2 text-sm text-slate-500">{message}</p>
	<a href="/login" class="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline">
		Go to login
	</a>
</div>
