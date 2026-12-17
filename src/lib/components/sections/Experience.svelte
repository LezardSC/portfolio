<script lang="ts">
	import { EDUCATION, HACKATHONS, JOBS } from '$lib/data/experience';
	import { PROFILE } from '$lib/data/profile';
	import { hackathonsHeading, hackathonsNewestFirst, newestFirst } from '$lib/experience';
	import type { Dict, Lang } from '$lib/i18n';
	import Band from '../Band.svelte';
	import EducationItem from '../experience/EducationItem.svelte';
	import HackathonItem from '../experience/HackathonItem.svelte';
	import JobItem from '../experience/JobItem.svelte';
	import Photo from '../Photo.svelte';
	import Section from '../Section.svelte';

	let {
		lang,
		title,
		t,
		newTab
	}: { lang: Lang; title: string; t: Dict['experience']; newTab: string } = $props();

	const jobs = newestFirst(JOBS);
	const education = newestFirst(EDUCATION);
	const hackathons = hackathonsNewestFirst(HACKATHONS);
	const { hackathonPhoto } = PROFILE;
</script>

<Section id="experience" bare>
	<Band>
		<h2 id="experience-title" class="section-title">{title}</h2>
		<ol role="list" class="list jobs" aria-labelledby="experience-title">
			{#each jobs as job (job.company + job.start)}
				<li><JobItem {job} {lang} {t} /></li>
			{/each}
		</ol>
	</Band>
	<Band tone="tint">
		<h3 id="experience-education" class="section-title">{t.education}</h3>
		<ol role="list" class="list schools" aria-labelledby="experience-education">
			{#each education as item (item.school + item.end)}
				<li><EducationItem {item} {lang} {t} {newTab} /></li>
			{/each}
		</ol>
	</Band>
	<Band tone="brand">
		<div class="hackathons">
			<figure>
				<div class="photo">
					<Photo photo={hackathonPhoto} {lang} sizes="(min-width: 48rem) 520px, 100vw" />
				</div>
				<figcaption>{hackathonPhoto.caption[lang]}</figcaption>
			</figure>
			<div>
				<h3 id="experience-hackathons" class="section-title">
					{hackathonsHeading(hackathons.length, lang, t)}
				</h3>
				<ol role="list" class="list results" aria-labelledby="experience-hackathons">
					{#each hackathons as h (h.event + h.date)}
						<li><HackathonItem hackathon={h} {lang} {t} /></li>
					{/each}
				</ol>
			</div>
		</div>
	</Band>
</Section>

<style>
	.list {
		margin: 2rem 0 0;
		padding: 0;
		list-style: none;
	}
	.jobs li:last-child > :global(.job) {
		padding-bottom: 0;
	}
	.schools {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
		gap: 1.5rem;
	}
	.hackathons {
		display: grid;
		grid-template-columns: minmax(0, 32.5rem) minmax(0, 1fr);
		gap: 2.5rem 4.5rem;
		align-items: center;
	}
	figure {
		margin: 0;
	}
	.photo {
		overflow: hidden;
		border-radius: var(--radius-lg);
	}
	figcaption {
		margin-top: 0.75rem;
		font-size: 1rem;
		color: var(--muted);
	}
	.results {
		margin-top: 1.75rem;
	}
	/* Too narrow for the event names beside the photo. */
	@media (width < 60rem) {
		.hackathons {
			grid-template-columns: minmax(0, 1fr);
		}
		figure {
			max-width: 32.5rem;
		}
	}
	@media (width < 48rem) {
		.list {
			margin-top: 1.25rem;
		}
		.schools {
			gap: 0.75rem;
		}
	}
</style>
