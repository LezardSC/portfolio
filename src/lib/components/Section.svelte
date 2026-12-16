<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SectionId } from '$lib/sections';
	import Band, { type Tone } from './Band.svelte';

	let {
		id,
		title,
		lead,
		tone,
		bare = false,
		children
	}: {
		id: SectionId;
		title?: string;
		lead?: string;
		tone?: Tone;
		/** The caller renders its own bands, and its own heading with id="{id}-title". */
		bare?: boolean;
		children?: Snippet;
	} = $props();
</script>

<section {id} aria-labelledby="{id}-title">
	{#if bare}
		{@render children?.()}
	{:else}
		<Band {tone}>
			<h2 id="{id}-title" class="section-title">{title}</h2>
			{#if lead}<p class="lead">{lead}</p>{/if}
			<div class="body">
				{@render children?.()}
			</div>
		</Band>
	{/if}
</section>

<style>
	.lead {
		margin: 0.75rem 0 0;
		font-size: 1.25rem;
		color: var(--muted);
	}
	.body {
		margin-top: 2rem;
	}
	@media (width < 48rem) {
		.lead {
			margin-top: 0.5rem;
			font-size: 1rem;
		}
		.body {
			margin-top: 1.25rem;
		}
	}
</style>
