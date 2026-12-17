<script lang="ts">
	import { ICONS } from '$lib/data/icons';
	import type { Dict, Lang } from '$lib/i18n';
	import { periodPoints, type Education } from '$lib/experience';
	import Icon from '../Icon.svelte';
	import Period from './Period.svelte';

	let {
		item,
		lang,
		t,
		newTab
	}: { item: Education; lang: Lang; t: Dict['experience']; newTab: string } = $props();
</script>

<article class="edu">
	<p class="when">
		<Period points={periodPoints(item.start, item.end, lang, t.present)} to={t.to} />
	</p>
	<h4>{item.school}</h4>
	<p class="title">{item.title[lang]}</p>
	{#each item.points as point, i (i)}
		<p class="point">{point[lang]}</p>
	{/each}
	{#if item.link}
		<p class="cert">
			<a class="btn" href={item.link.url} target="_blank" rel="noopener noreferrer"
				>{item.link.label[lang]}
				<Icon path={ICONS.arrowOut} size={18} stroke={2.2} />
				<span class="sr-only">{newTab}</span></a
			>
		</p>
	{/if}
</article>

<style>
	.edu {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		height: 100%;
		padding: 1.75rem 2rem 2rem;
		background: var(--surface);
		border: 2px solid var(--rule);
		border-radius: var(--radius-lg);
	}
	p {
		margin: 0;
	}
	.when {
		color: var(--muted);
	}
	h4 {
		margin: 0.25rem 0 0;
		font-size: 2rem;
	}
	.title {
		margin-top: 0.375rem;
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--accent);
	}
	.point {
		margin-top: 0.625rem;
	}
	.title + .point {
		margin-top: 1rem;
	}
	/* At the bottom of the card, so the buttons of a row line up. */
	.cert {
		margin-top: auto;
		padding-top: 1.5rem;
	}
	@media (width < 48rem) {
		.edu {
			padding: 1.125rem;
		}
		h4 {
			font-size: 1.5rem;
		}
		.title {
			font-size: 1.0625rem;
		}
		.point {
			font-size: 1rem;
		}
	}
</style>
