<script lang="ts">
	import type { PeriodPoint } from '$lib/experience';

	/** `to` joins the two ends: "July 2025 to January 2026". */
	let { points, to }: { points: PeriodPoint[]; to: string } = $props();
</script>

{#each points as point, i (i)}{#if i > 0}{` ${to} `}{/if}{#if point.lead}{`${point.lead} `}{/if}<time
		datetime={point.datetime}>{point.text}</time
	>{/each}
