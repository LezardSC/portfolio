<script lang="ts">
	import { PROFILE } from '$lib/data/profile';
	import type { Dict } from '$lib/i18n';

	let { t }: { t: Dict['footer'] } = $props();

	/** Build year: the page is prerendered, so it updates on each rebuild. */
	const year = new Date().getFullYear();
</script>

<footer class="tone-brand">
	<div class="inner">
		<p>© {year} {PROFILE.name}</p>
		<a href="#hero">{t.backToTop} <span aria-hidden="true">↑</span></a>
	</div>
</footer>

<style>
	.inner {
		width: calc(100% - 2 * var(--gutter));
		max-width: calc(var(--page-max) - 2 * var(--gutter));
		min-height: 5.5rem;
		margin: 0 auto;
		border-top: 1px solid var(--rule);
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem 1rem;
	}
	p {
		margin: 0;
		font-weight: 600;
	}
	a {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		min-height: 2.75rem;
		color: var(--text);
		font-weight: 600;
	}
	a:hover {
		color: var(--accent);
	}
	/* Phone: name left, back-to-top right; may wrap to two lines at 360px. */
	@media (width < 48rem) {
		.inner {
			flex-wrap: wrap;
			min-height: 4.75rem;
			padding: 0.5rem 0;
			gap: 0 0.75rem;
		}
	}
</style>
