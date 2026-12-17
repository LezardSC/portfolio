<script lang="ts">
	import { CONTEXTS, DOMAINS } from '$lib/data/categories';
	import { HACKATHONS } from '$lib/data/experience';
	import { projectResults } from '$lib/experience';
	import type { Dict, Lang } from '$lib/i18n';
	import { mainDomain, primaryLink, projectMeta, titleParts, type Project } from '$lib/projects';
	import Icon from '../Icon.svelte';
	import ProjectLinks from './ProjectLinks.svelte';
	import ProjectMedia from './ProjectMedia.svelte';
	import ResultChips from './ResultChips.svelte';
	import ResultMedals from './ResultMedals.svelte';

	let { project, lang, t }: { project: Project; lang: Lang; t: Dict['projects'] } = $props();

	const href = $derived(primaryLink(project));
	const domain = $derived(DOMAINS[mainDomain(project)]);
	const year = $derived(project.date.slice(0, 4));
	const results = $derived(projectResults(project.id, HACKATHONS));
</script>

{#snippet title()}
	{#each titleParts(project.title) as part, i (i)}{#if i > 0}<wbr />{/if}{part}{/each}
{/snippet}

<article class="card" style:--dc={domain.color}>
	<ProjectMedia {project} still />
	<!-- Icon, label and context: phones only (CSS). -->
	<span class="icon"><Icon path={domain.icon} size={22} /></span>
	<p class="label">{domain.label[lang]} · {year}</p>
	<div class="head">
		<h4>
			{#if href}
				<a {href} target="_blank" rel="noopener noreferrer">{@render title()}</a>
			{:else}
				{@render title()}
			{/if}
		</h4>
		<ResultMedals {results} {t} />
	</div>
	<p class="meta">
		{projectMeta(project, {
			domain: domain.label[lang],
			context: CONTEXTS[project.context].label[lang]
		})}
	</p>
	<ResultChips {results} {t} />
	<p class="summary">{project.summary[lang]}</p>
	<p class="ctx">{CONTEXTS[project.context].label[lang]}</p>
	<ProjectLinks {project} {t} compact />
</article>

<style>
	/* Title, then the hackathon medals on the same line (phones). */
	.head {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	.head > :global(.medals),
	.icon,
	.label,
	.ctx {
		display: none;
	}
	h4 {
		min-width: 0;
		margin: 0;
		font-size: 1.5625rem;
	}
	h4 a {
		color: inherit;
		text-decoration: none;
	}
	h4 a:hover {
		color: var(--accent);
	}
	.meta {
		margin: 0.25rem 0 0;
		font-size: 1rem;
		font-weight: 600;
		color: var(--accent);
	}
	.card > :global(.results) {
		margin-top: 0.625rem;
	}
	.summary {
		margin: 0.375rem 0 0;
		font-size: 1.0625rem;
		line-height: 1.5;
	}

	/* Phone: tile tinted by the main domain, big domain icon as a watermark, one-sentence summary,
	   context and link at the bottom. Colours from the --tile-* tokens. */
	@media (width < 48rem) {
		.card {
			--dfg: color-mix(in srgb, var(--dc) var(--tile-fg), #ffffff);
			position: relative;
			overflow: hidden;
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto;
			grid-template-rows: auto auto auto 1fr auto;
			grid-template-areas:
				'label label'
				'title title'
				'summary summary'
				'. .'
				'ctx links';
			gap: 0.375rem 0;
			min-height: 12.5rem;
			padding: 0.875rem 0.75rem 0.25rem;
			border-radius: var(--radius);
			background: color-mix(in srgb, var(--dc) var(--tile-pct), var(--tile-base));
		}
		.card > :global(.media),
		.card > :global(.results) {
			display: none;
		}
		.icon {
			display: block;
			position: absolute;
			top: -1.625rem;
			right: -1.625rem;
			color: var(--dfg);
			opacity: 0.2;
			pointer-events: none;
		}
		.icon :global(svg) {
			width: 6.875rem;
			height: 6.875rem;
			stroke-width: 1.2;
		}
		/* Positioned so they paint above the (positioned) watermark. The links box itself stays
		   static so the demo link can be placed against the card. */
		.label,
		.head,
		.summary,
		.ctx,
		.card :global(.links a),
		.card :global(.private) {
			position: relative;
		}
		.label {
			grid-area: label;
			display: block;
			margin: 0;
			font-size: 0.6875rem;
			font-weight: 600;
			text-transform: uppercase;
			letter-spacing: 0.07em;
			color: var(--dfg);
		}
		.head {
			grid-area: title;
			gap: 0.375rem;
			margin: 0;
		}
		.head > :global(.medals) {
			display: flex;
		}
		.head :global(svg) {
			width: 1rem;
			height: 1rem;
		}
		h4 {
			font-size: 0.94rem;
			line-height: 1.15;
			overflow-wrap: anywhere;
		}
		.summary {
			grid-area: summary;
			margin: 0;
			font-size: 0.8125rem;
			line-height: 1.4;
		}
		.meta {
			display: none;
		}
		.ctx,
		.card :global(.links) {
			/* Same height, so the separator is one level line. */
			align-self: stretch;
			border-top: 1.5px solid color-mix(in srgb, var(--dfg) 35%, transparent);
		}
		.ctx {
			grid-area: ctx;
			display: flex;
			align-items: center;
			min-height: 2.25rem;
			margin: 0;
			font-size: 0.75rem;
			font-weight: 600;
			color: var(--muted);
		}
		.card :global(.links) {
			grid-area: links;
			padding-left: 0.375rem;
		}
		.card :global(.links a),
		.card :global(.private) {
			min-height: 2.25rem;
		}
		/* No room for two links at the bottom: with code too, the demo goes top right, level with
		   the label (which leaves it room). A margin, not padding: the label paints above the link,
		   so its box must stop short of it or it swallows the taps. */
		.card :global(.links:has(.repo) .demo) {
			position: absolute;
			top: 0.375rem;
			right: 0.75rem;
		}
		.card:has(:global(.repo)):has(:global(.demo)) .label {
			margin-right: 3.75rem;
		}
		.card :global(.links a) {
			color: var(--text);
			font-size: 0.8125rem;
			font-weight: 600;
		}
		.card :global(.private) {
			font-size: 0.75rem;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.card:hover :global(.frame),
		.card:focus-within :global(.frame) {
			transform: scale(1.02);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.card:hover :global(.frame),
		.card:focus-within :global(.frame) {
			transform: none;
		}
	}
</style>
