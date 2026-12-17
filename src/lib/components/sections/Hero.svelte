<script lang="ts">
	import { base } from '$app/paths';
	import { logoColor } from '$lib/color';
	import { HACKATHONS, JOBS } from '$lib/data/experience';
	import { PROFILE } from '$lib/data/profile';
	import { glanceRows } from '$lib/glance';
	import type { Dict, Lang } from '$lib/i18n';
	import { localize } from '$lib/i18n/lang';
	import { assetHref } from '$lib/paths';
	import { findSkills, type ShownSkillGroup } from '$lib/skills';
	import { LOGO_GROUNDS } from '$lib/theme';
	import Photo from '../Photo.svelte';

	let {
		lang,
		t,
		newTab,
		groups,
		sprite
	}: {
		lang: Lang;
		t: Dict['hero'];
		newTab: string;
		groups: ShownSkillGroup[];
		/** URL of skill-logos.svg, the sprite the stack logos are drawn from. */
		sprite: string;
	} = $props();

	const glance = $derived(
		glanceRows(PROFILE.glance, { jobs: JOBS, hackathons: HACKATHONS }, lang, t.glanceText)
	);
	/** The full-width phone tile is the main stack: a row of logos on desktop. */
	const stackRow = $derived(glance.find((row) => row.wide));
	const stack = $derived(findSkills(PROFILE.stack, groups));
	const [first, ...others] = PROFILE.name.split(' ');
	const last = others.join(' ');
</script>

<section id="hero">
	<div class="tone-brand">
		<div class="top">
			<div class="intro">
				<h1>
					<span class="line">{first}</span>
					<span class="line">{last}</span>
				</h1>
				<p class="role">{PROFILE.role[lang]}</p>
				<p class="pitch">
					{PROFILE.pitch[lang]}<span class="pitch-more">{' '}{PROFILE.pitchMore[lang]}</span>
				</p>
				<!-- Phones only (CSS): the same facts are a band below the hero on desktop. -->
				<dl class="tiles">
					{#each glance as row, i (i)}
						<div class="tile" class:wide={row.wide}>
							<dt>{row.label}</dt>
							<dd>{row.short ?? row.value}</dd>
						</div>
					{/each}
				</dl>
				<div class="ctas">
					<a class="btn btn-primary see" href="#projects">{t.projects}</a>
					<a
						class="btn"
						href={assetHref(base, PROFILE.cv[lang])}
						target="_blank"
						rel="noopener noreferrer">{t.cv} <span class="sr-only">{newTab}</span></a
					>
					<a class="btn" href={PROFILE.malt} target="_blank" rel="noopener noreferrer"
						><span class="long">{t.malt}</span><span class="short">{t.maltShort}</span>
						<span class="sr-only">{newTab}</span></a
					>
				</div>
				{#if PROFILE.available}<p class="available">{t.available}</p>{/if}
			</div>
			<div class="portrait">
				<Photo photo={PROFILE.photo} {lang} sizes="min(440px, 36vw)" eager desktopOnly />
			</div>
		</div>
	</div>
	<div class="facts tone-tint">
		<div class="facts-inner">
			<dl class="columns">
				{#each glance.filter((row) => !row.wide) as row, i (i)}
					<div>
						<dt>{row.label}</dt>
						<dd>{row.value}</dd>
					</div>
				{/each}
			</dl>
			{#if stackRow}
				<div class="stack">
					<p id="stack-label">{stackRow.label}</p>
					<ul role="list" aria-labelledby="stack-label">
						{#each stack as skill (skill.logo.id)}
							<li
								style:--logo-dark={logoColor(skill.logo.hex, LOGO_GROUNDS.dark)}
								style:--logo-light={logoColor(skill.logo.hex, LOGO_GROUNDS.light)}
							>
								<svg
									class="logo"
									viewBox="0 0 24 24"
									width="30"
									height="30"
									fill="currentColor"
									aria-hidden="true"
								>
									<use href="{sprite}#{skill.logo.id}" />
								</svg>
								{localize(skill.name, lang)}
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	.top {
		display: grid;
		grid-template-columns: minmax(0, 1fr) min(27.5rem, 36vw);
		gap: 4.5rem;
		align-items: end;
		max-width: var(--page-max);
		margin: 0 auto;
		padding: calc(var(--nav-h) + 1rem) var(--gutter) 0;
	}
	.intro {
		padding: 2.5rem 0 4rem;
	}
	h1 {
		margin: 0;
		font-size: clamp(3.5rem, 8vw, 7rem);
		line-height: 0.94;
		letter-spacing: -0.025em;
	}
	.line {
		display: block;
	}
	.role {
		margin: 1.75rem 0 0;
		font-size: 1.625rem;
		font-weight: 600;
		line-height: 1.3;
		color: var(--accent);
	}
	.pitch {
		max-width: 34em;
		margin: 0.875rem 0 0;
		font-size: 1.25rem;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.875rem;
	}
	.available {
		margin: 1.25rem 0 0;
		color: var(--muted);
	}
	.portrait {
		overflow: hidden;
		border-radius: 13.75rem 13.75rem 0 0;
	}
	.tiles,
	.short {
		display: none;
	}
	.facts-inner {
		max-width: var(--page-max);
		margin: 0 auto;
		padding: 2rem var(--gutter);
	}
	dl {
		margin: 0;
	}
	.columns {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem 2rem;
	}
	dt,
	.stack p {
		margin: 0;
		font-size: 1rem;
		color: var(--muted);
	}
	dd,
	.stack li {
		margin: 0;
		font-family: var(--font-title);
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.01em;
	}
	.columns dd {
		margin-top: 0.25rem;
	}
	.stack,
	.stack ul {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.875rem 2.25rem;
	}
	.stack {
		margin-top: 1.75rem;
		padding-top: 1.5rem;
		border-top: 2px solid var(--rule);
	}
	.stack ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.stack li {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	@media (width < 60rem) {
		.columns {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	/* Phone: availability, name, role, first pitch sentence, fact tiles, buttons; no portrait. */
	@media (width < 48rem) {
		.top {
			display: block;
			padding: calc(var(--nav-h) + 1.75rem) var(--gutter) 2.5rem;
		}
		.intro {
			display: flex;
			flex-direction: column;
			padding: 0;
		}
		.portrait,
		.facts,
		.pitch-more,
		.long {
			display: none;
		}
		.short {
			display: inline;
		}
		.available {
			order: -1;
			margin: 0 0 0.875rem;
			font-size: 0.9375rem;
			font-weight: 600;
		}
		h1 {
			/* 58px from 390px wide, smaller below so "Renault" always fits. */
			font-size: min(3.625rem, 14.9vw);
		}
		.role {
			margin: 1.25rem 0 0.5rem;
			font-size: 1.25rem;
		}
		.pitch {
			margin: 0 0 1.25rem;
			font-size: 1rem;
		}
		.tiles {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.5rem;
			margin-bottom: 1.25rem;
		}
		.tile {
			min-width: 0;
			padding: 0.75rem 0.875rem;
			background: var(--brand-tile);
			border-radius: var(--radius);
		}
		.tile.wide {
			grid-column: 1 / -1;
			order: 1;
		}
		.tile dt {
			font-size: 0.8125rem;
		}
		.tile dd {
			margin-top: 0.125rem;
			font-size: 1.0625rem;
		}
		.ctas {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.5rem;
			margin-top: 0;
		}
		.ctas .btn {
			justify-content: center;
		}
		.see {
			grid-column: 1 / -1;
		}
	}
</style>
