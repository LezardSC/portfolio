<script lang="ts">
	import { PROFILE } from '$lib/data/profile';
	import type { Dict, Lang } from '$lib/i18n';
	import { hydrated } from '$lib/hydrated.svelte';
	import Band from '../Band.svelte';
	import Photo from '../Photo.svelte';
	import Section from '../Section.svelte';

	let { lang, common }: { lang: Lang; common: Dict['common'] } = $props();

	const [first, ...rest] = PROFILE.bio;
	/** False in the prerendered HTML: without JS every paragraph shows and there is no button. */
	const ready = hydrated();
	let open = $state(false);
</script>

<Section id="about" bare>
	<Band tone="brand">
		<div class="about">
			<!-- Phones only: on desktop the portrait is in the hero. -->
			<div class="photo"><Photo photo={PROFILE.photo} {lang} sizes="88px" /></div>
			<h2 id="about-title">{first[lang]}</h2>
			<!-- Folded on phones only (CSS), and only once hydrated. -->
			<div id="about-more" class="rest" class:folded={ready.current && !open}>
				{#each rest as paragraph, i (i)}
					<p>{paragraph[lang]}</p>
				{/each}
			</div>
			{#if ready.current && rest.length > 0}
				<button
					type="button"
					class="btn read-more"
					aria-expanded={open}
					aria-controls="about-more"
					onclick={() => (open = !open)}>{open ? common.showLess : common.readMore}</button
				>
			{/if}
		</div>
	</Band>
</Section>

<style>
	.about {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2rem 4.5rem;
		align-items: start;
	}
	.photo,
	.read-more {
		display: none;
	}
	h2 {
		margin: 0;
		font-size: clamp(2.125rem, 4vw, 3.25rem);
	}
	.rest {
		font-size: 1.25rem;
	}
	p {
		margin: 0;
	}
	p + p {
		margin-top: 1.125rem;
	}
	p:last-child {
		font-weight: 600;
		color: var(--accent);
	}
	/* Phone: small photo beside the first paragraph; the rest behind "Read more". */
	@media (width < 48rem) {
		.about {
			grid-template-columns: 5.5rem minmax(0, 1fr);
			gap: 1rem;
		}
		.photo {
			display: block;
			overflow: hidden;
			border-radius: var(--radius-lg);
		}
		h2 {
			align-self: center;
			font-size: 1.375rem;
			line-height: 1.2;
		}
		.rest {
			grid-column: 1 / -1;
			font-size: 1.0625rem;
		}
		p + p {
			margin-top: 0.875rem;
		}
		.rest.folded {
			display: none;
		}
		.read-more {
			grid-column: 1 / -1;
			justify-self: start;
			display: inline-flex;
		}
	}
</style>
