<script lang="ts">
	import { CONTEXTS, DOMAINS } from '$lib/data/categories';
	import { HACKATHONS } from '$lib/data/experience';
	import { ICONS } from '$lib/data/icons';
	import { projectResults } from '$lib/experience';
	import type { Dict, Lang } from '$lib/i18n';
	import { mainDomain, projectMeta, type Project } from '$lib/projects';
	import Icon from '../Icon.svelte';
	import ProjectLinks from './ProjectLinks.svelte';
	import ProjectMedia from './ProjectMedia.svelte';
	import ResultChips from './ResultChips.svelte';
	import ResultMedals from './ResultMedals.svelte';
	import TechTags from './TechTags.svelte';

	let { project, lang, t }: { project: Project; lang: Lang; t: Dict['projects'] } = $props();

	const domain = $derived(DOMAINS[mainDomain(project)]);
	const results = $derived(projectResults(project.id, HACKATHONS));
</script>

<article class="card" class:has-media={!!project.media} style:--dc={domain.color}>
	<ProjectMedia {project} />
	{#if !project.media}
		<span class="wm"><Icon path={domain.icon} size={160} /></span>
	{/if}
	<div class="body">
		<!-- Phones only (CSS): desktop has one line under the title. -->
		<p class="meta phone">
			<span class="dom"><Icon path={domain.icon} size={18} />{domain.label[lang]}</span>
			<span>{project.date.slice(0, 4)} · {CONTEXTS[project.context].label[lang]}</span>
		</p>
		<!-- Hackathon results: chips on desktop, medals next to the title on phones. -->
		<div class="head">
			<h3><span class="title">{project.title}</span></h3>
			<ResultMedals {results} {t} />
		</div>
		<p class="line">
			{projectMeta(project, {
				domain: domain.label[lang],
				context: CONTEXTS[project.context].label[lang]
			})}
		</p>
		{#if project.company}
			<p class="award phone">
				<Icon path={ICONS.briefcase} size={18} stroke={2} />
				{project.company}
			</p>
		{/if}
		<ResultChips {results} {t} />
		<p class="summary">{project.summary[lang]}</p>
		<div class="footer">
			<TechTags tech={project.tech} />
			<ProjectLinks {project} {t} />
		</div>
	</div>
</article>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}
	.wm,
	.phone {
		display: none;
	}
	.head {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	/* Desktop shows the chips instead. */
	.head > :global(.medals) {
		display: none;
	}
	h3 {
		min-width: 0;
		margin: 0;
		font-size: 2rem;
	}
	.title {
		background-image: linear-gradient(var(--accent), var(--accent));
		background-size: 0 3px;
		background-repeat: no-repeat;
		background-position: 0 100%;
		transition: background-size 0.3s;
	}
	.line {
		margin: 0.25rem 0 0;
		font-weight: 600;
		color: var(--accent);
	}
	.body > :global(.results) {
		margin-top: 0.625rem;
	}
	.summary {
		margin: 0.5rem 0 0;
	}
	.footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0 1.25rem;
		color: var(--muted);
	}
	/* Desktop: the techs as one line of text, not tags. */
	@media (width >= 48rem) {
		.footer > :global(ul) {
			display: block;
			/* Room above it when the links wrap below (no effect on one line: the links are taller). */
			padding: 0.375rem 0;
		}
		.footer > :global(ul li) {
			display: inline;
			padding: 0;
			background: none;
			color: inherit;
			font-size: inherit;
			line-height: inherit;
		}
		.footer > :global(ul li:not(:last-child)::after) {
			content: ', ';
		}
	}

	/* Phone: the photo (or the domain colour) fills the card under a dark veil; text at the bottom.
	   Light text in both themes. */
	@media (width < 48rem) {
		.card {
			--veil: 0.35;
			position: relative;
			isolation: isolate;
			overflow: hidden;
			justify-content: flex-end;
			gap: 0;
			min-height: 18.75rem;
			padding: 1.125rem 1.125rem 0.5rem;
			border-radius: var(--radius-lg);
			background: var(--dc);
			color: var(--on-photo-soft);
		}
		.card.has-media {
			--veil: 0.58;
		}
		.card::before {
			content: '';
			position: absolute;
			inset: 0;
			z-index: -1;
			background: var(--photo-veil);
			opacity: var(--veil);
		}
		/* Bigger than the card so the blur has no soft edge. */
		.card > :global(.media) {
			position: absolute;
			inset: -1rem;
			z-index: -2;
			aspect-ratio: auto;
			border: 0;
			border-radius: 0;
			filter: blur(var(--blur, 4px));
		}
		/* No photo: the domain colour is the ground (the empty media box would cover it). */
		.card:not(.has-media) > :global(.media) {
			display: none;
		}
		.wm {
			display: block;
			position: absolute;
			top: -1.75rem;
			right: -1.75rem;
			z-index: -1;
			color: var(--on-photo);
			opacity: 0.15;
			pointer-events: none;
		}
		.body {
			--text: var(--on-photo);
			--muted: var(--on-photo-muted);
			--accent: var(--on-photo);
			display: flex;
			flex-direction: column;
			gap: 0.5rem;
		}
		.line {
			display: none;
		}
		.meta {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			margin: 0;
			gap: 0.25rem 0.625rem;
			font-size: 0.8125rem;
			color: var(--on-photo-muted);
		}
		.dom {
			display: inline-flex;
			align-items: center;
			gap: 0.375rem;
			font-weight: 600;
			color: var(--on-photo-domain);
		}
		.dom :global(svg) {
			width: 1rem;
			height: 1rem;
		}
		h3 {
			font-size: 1.4375rem;
			color: var(--on-photo);
		}
		.title {
			background: none;
		}
		.award {
			display: inline-flex;
			align-items: flex-start;
			gap: 0.5rem;
			margin: 0;
			font-weight: 600;
			font-size: 0.875rem;
			line-height: 1.35;
			color: var(--on-photo-award);
		}
		.award :global(svg) {
			flex: none;
		}
		.body > :global(.results) {
			display: none;
		}
		.head > :global(.medals) {
			display: flex;
		}
		.summary {
			margin: 0;
			font-size: 0.9375rem;
			line-height: 1.5;
			color: var(--on-photo-body);
		}
		.footer {
			flex-wrap: wrap;
			align-items: center;
			gap: 0.375rem;
			margin-top: 0.125rem;
			padding-top: 0.375rem;
			border-top: 1px solid var(--photo-rule);
		}
		.footer > :global(ul) {
			flex: 1;
			min-width: 0;
		}
		.footer :global(li) {
			background: var(--photo-tag);
			color: var(--on-photo-soft);
		}
		.footer :global(a) {
			font-weight: 600;
			color: var(--on-photo);
		}
		.footer :global(.private) {
			font-size: 0.8125rem;
			color: var(--on-photo-muted);
		}
	}

	/* Paper is as narrow as a phone, but cannot have light text over a photo. */
	@media print {
		.card {
			min-height: 0;
			break-inside: avoid;
		}
		.card::before,
		.card.has-media > :global(.media) {
			display: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.card:hover .title,
		.card:focus-within .title {
			background-size: 100% 3px;
		}
		.card:hover :global(.frame),
		.card:focus-within :global(.frame) {
			transform: scale(1.02);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.title {
			transition: none;
		}
		.card:hover :global(.frame),
		.card:focus-within :global(.frame) {
			transform: none;
		}
	}
</style>
