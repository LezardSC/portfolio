<script lang="ts">
	import type { Dict, Lang } from '$lib/i18n';
	import { fill, plural } from '$lib/i18n/format';
	import { durationMonths, periodPoints, type Job } from '$lib/experience';
	import { ICONS } from '$lib/data/icons';
	import { hydrated } from '$lib/hydrated.svelte';
	import Icon from '../Icon.svelte';
	import TechTags from '../projects/TechTags.svelte';
	import Period from './Period.svelte';

	let { job, lang, t }: { job: Job; lang: Lang; t: Dict['experience'] } = $props();

	const uid = $props.id();
	const quoteId = `${uid}-quote`;
	/** False in the prerendered HTML: without JS the quote shows and there is no button. */
	const ready = hydrated();
	let open = $state(false);
	const months = $derived(
		job.end ? plural(durationMonths(job.start, job.end), t.months, lang) : ''
	);
</script>

<article class="job">
	<p class="when">
		<Period
			points={periodPoints(job.start, job.end, lang, t.present)}
			to={t.to}
		/>{#if job.internship || months}<br /><span class="dur"
				>{[job.internship ? t.internship : '', months].filter(Boolean).join(', ')}</span
			>{/if}
	</p>
	<div class="what">
		<h3>{job.role[lang]}</h3>
		<p class="org">{job.company}</p>
		<ul class="points">
			{#each job.points as point, i (i)}
				<li>{point[lang]}</li>
			{/each}
		</ul>
		<TechTags tech={job.tech} />
		{#if job.quote}
			{#if ready.current}
				<!-- Phone only (CSS): on desktop the quote is always shown. -->
				<button
					type="button"
					class="rec"
					aria-expanded={open}
					aria-controls={quoteId}
					onclick={() => (open = !open)}
				>
					<span class="rec-mark" aria-hidden="true">“</span>
					<span class="rec-label">{fill(t.recommendation, { name: job.quote.author })}</span>
					<Icon path={open ? ICONS.chevronUp : ICONS.chevronDown} size={16} stroke={2.2} />
				</button>
			{/if}
			<figure id={quoteId} class="quote" class:folded={ready.current && !open}>
				<blockquote>
					<p>{fill(t.quoted, { text: job.quote.text[lang] })}</p>
				</blockquote>
				<figcaption>
					{job.quote.author}, {job.quote.role[lang]}
					{#if job.quote.original !== lang}<span class="note">{t.translated}</span>{/if}
				</figcaption>
			</figure>
		{/if}
	</div>
</article>

<style>
	.job {
		display: grid;
		grid-template-columns: 12.5rem minmax(0, 1fr);
		gap: 0.75rem 2.5rem;
		padding: 2.25rem 0;
		border-top: 2px solid var(--rule);
	}
	.when {
		margin: 0;
		line-height: 1.5;
		color: var(--muted);
	}
	.when::first-letter {
		text-transform: uppercase;
	}
	.what {
		min-width: 0;
	}
	h3 {
		margin: 0;
		font-size: 2rem;
	}
	.org {
		margin: 0.375rem 0 0;
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--accent);
	}
	.points {
		max-width: 46em;
		margin: 1rem 0 1.125rem;
		padding-left: 1.25rem;
		list-style: disc;
	}
	.points li + li {
		margin-top: 0.5rem;
	}
	.quote {
		margin: 1.5rem 0 0;
		padding: 1.5rem 1.75rem;
		background: var(--band);
		border-radius: var(--radius-lg);
	}
	blockquote {
		margin: 0;
	}
	blockquote p {
		margin: 0;
		font-family: var(--font-title);
		font-size: 1.3125rem;
		font-weight: 500;
		line-height: 1.4;
	}
	figcaption {
		margin-top: 0.75rem;
		font-size: 1rem;
		color: var(--muted);
	}
	.note {
		display: block;
	}
	.rec {
		display: none;
	}
	/* Phone: dates on one line; the recommendation folded behind a button. */
	@media (width < 48rem) {
		.job {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
			padding: 1.25rem 0;
		}
		.when {
			font-size: 0.8125rem;
		}
		.when br {
			display: none;
		}
		.dur::before {
			content: ', ';
		}
		h3 {
			margin-top: 0.25rem;
			font-size: 1.5rem;
		}
		.org {
			margin: 0 0 0.625rem;
			font-size: 1rem;
		}
		.points {
			margin: 0 0 0.75rem;
			padding-left: 1.125rem;
			font-size: 0.9375rem;
			line-height: 1.55;
		}
		.rec {
			display: flex;
			align-items: center;
			gap: 0.625rem;
			width: 100%;
			min-height: 3rem;
			margin-top: 0.75rem;
			padding: 0 0.875rem;
			background: var(--band);
			border: 0;
			border-radius: var(--radius);
			color: var(--text);
			font: inherit;
			font-size: 0.9375rem;
			font-weight: 600;
			text-align: left;
			cursor: pointer;
		}
		.rec-mark {
			height: 1.25rem;
			font-size: 1.875rem;
			line-height: 1;
			font-weight: 600;
			color: var(--accent);
		}
		.rec-label {
			flex: 1;
		}
		.quote {
			margin: 0.5rem 0 0;
			padding: 1rem;
		}
		.quote.folded {
			display: none;
		}
		blockquote p {
			font-size: 1.0625rem;
		}
		figcaption {
			margin-top: 0.5rem;
			font-size: 0.9375rem;
		}
	}
</style>
