<script lang="ts">
	import { ICONS } from '$lib/data/icons';
	import { placements, yearOf, type Hackathon } from '$lib/experience';
	import type { Dict } from '$lib/i18n';
	import { fill } from '$lib/i18n/format';
	import Icon from '../Icon.svelte';

	/** Desktop cards only. The project's hackathon results (projectResults); nothing when empty. */
	let { results, t }: { results: Hackathon[]; t: Dict['projects'] } = $props();

	const chips = $derived(placements(results));
	const [prefix, suffix] = $derived(t.placement.split('{place}'));
</script>

{#if chips.length}
	<ul class="results" role="list">
		{#each chips as chip (chip.medal)}
			<li
				class="chip"
				title={chip.results
					.map((h) => fill(t.resultItem, { event: h.event, year: yearOf(h.date) }))
					.join(', ')}
			>
				<Icon path={chip.medal === 1 ? ICONS.trophy : ICONS.medal} size={16} stroke={2} />
				<span
					>{prefix}<strong
						>{t.places[chip.medal]}{#if chip.results.length > 1}<span class="times"
								>×{chip.results.length}</span
							>{/if}</strong
					>{suffix}</span
				>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.results {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.3125rem 0.75rem;
		border-radius: var(--radius-sm);
		background: var(--band);
		color: var(--text);
		font-size: 1rem;
		line-height: 1.3;
		white-space: nowrap;
	}
	.chip :global(svg) {
		color: var(--accent);
		flex: none;
	}
	strong {
		font-weight: 600;
	}
	/* A space at the start of the span would be trimmed. */
	.times {
		margin-left: 0.25em;
	}
</style>
