<script lang="ts">
	import { ICONS } from '$lib/data/icons';
	import { yearOf, type Hackathon } from '$lib/experience';
	import type { Dict, Lang } from '$lib/i18n';
	import { localize } from '$lib/i18n/lang';
	import Icon from '../Icon.svelte';

	let {
		hackathon: h,
		lang,
		t
	}: { hackathon: Hackathon; lang: Lang; t: Dict['experience'] } = $props();

	const win = $derived(h.medal === 1);
</script>

<div class="hk">
	<span class="icon" class:win>
		<Icon path={win ? ICONS.trophy : ICONS.medal} size={26} stroke={2} />
	</span>
	<div class="what">
		<p class="event">{h.fullName ?? h.event}</p>
		<p class="detail">
			{#if h.project}{localize(h.project, lang)}{', '}{/if}<time datetime={h.date}
				>{yearOf(h.date)}</time
			>
		</p>
	</div>
	<p class="res" class:win>{t.results[h.medal]}</p>
</div>

<style>
	.hk {
		display: flex;
		align-items: center;
		gap: 1.125rem;
		padding: 0.875rem 0;
		border-top: 1px solid var(--rule);
	}
	p {
		margin: 0;
	}
	.icon {
		flex: none;
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border-radius: var(--radius);
		background: var(--brand-tile);
		color: var(--on-brand-soft);
	}
	.icon.win {
		background: var(--on-brand-soft);
		color: var(--brand);
	}
	.what {
		flex: 1;
		min-width: 0;
	}
	.event {
		font-family: var(--font-title);
		font-size: 1.4375rem;
		font-weight: 600;
		line-height: 1.15;
		letter-spacing: -0.01em;
	}
	.detail {
		margin-top: 0.1875rem;
		font-size: 1rem;
		color: var(--muted);
	}
	.res {
		flex: none;
		color: var(--muted);
	}
	.res.win {
		font-weight: 700;
		color: var(--text);
	}
	@media (width < 48rem) {
		.hk {
			gap: 0.75rem;
			padding: 0.75rem 0;
		}
		.icon {
			width: 2.5rem;
			height: 2.5rem;
		}
		.icon :global(svg) {
			width: 20px;
			height: 20px;
		}
		.event {
			font-size: 1.125rem;
		}
		.detail,
		.res {
			font-size: 0.9375rem;
		}
	}
	/* Without its background, the icon would be white on white. */
	@media print {
		.icon.win {
			background: none;
			color: var(--on-brand-soft);
		}
	}
</style>
