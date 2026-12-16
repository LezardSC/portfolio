<script lang="ts" module>
	/** Ground of a band: the page itself, the pale tint or the brand burgundy (.tone-* in app.css). */
	export type Tone = 'page' | 'tint' | 'brand';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '$lib/reveal-dom';

	let { tone = 'page', children }: { tone?: Tone; children: Snippet } = $props();
</script>

<!-- Full-width ground, page-width content. Only the content fades in: a fading ground would flash the page colour. -->
<div class="band tone-{tone}">
	<div class="inner" use:reveal>{@render children()}</div>
</div>

<style>
	.inner {
		max-width: var(--page-max);
		margin: 0 auto;
		padding: 5rem var(--gutter);
	}
	.tone-page .inner {
		padding-block: 5.5rem 6rem;
	}
	@media (width < 48rem) {
		.inner,
		.tone-page .inner {
			padding-block: 3rem;
		}
	}
</style>
