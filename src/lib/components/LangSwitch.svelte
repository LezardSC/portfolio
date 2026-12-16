<script lang="ts">
	import { base } from '$app/paths';
	import { localeHref, otherLang, type Dict, type Lang } from '$lib/i18n';
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { savePendingSection, takePendingSection } from '$lib/sections';
	import { currentSection } from '$lib/sections-dom';

	let { lang, t }: { lang: Lang; t: Dict['langSwitch'] } = $props();

	const target = $derived(otherLang(lang));
	const href = $derived(localeHref(base, target));

	// After a language switch the new page opens at the top, then glides to the section the
	// reader was on, so they can see where they are. A short pause lets the top register first.
	onMount(() => {
		const id = takePendingSection(() => sessionStorage);
		if (!id) return;
		const timer = setTimeout(() => {
			document
				.getElementById(id)
				?.scrollIntoView({ behavior: prefersReducedMotion.current ? 'instant' : 'smooth' });
		}, 250);
		return () => clearTimeout(timer);
	});

	// Remember the section on screen (not the stale #hash left by the last nav click).
	// Modified clicks (new tab, new window, download) keep their normal browser behaviour.
	function onclick(e: MouseEvent) {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
		e.preventDefault();
		savePendingSection(() => sessionStorage, currentSection());
		location.assign(href);
	}
</script>

<a
	class="lang"
	{href}
	hreflang={target}
	lang={target}
	aria-label={`${t.short} – ${t.name}`}
	title={t.label}
	data-sveltekit-reload
	{onclick}
>
	<span class="name">{t.name}</span><span class="short">{t.short}</span>
</a>

<style>
	.lang {
		display: grid;
		place-items: center;
		min-width: 2.75rem;
		height: 2.75rem;
		padding: 0 0.5rem;
		color: var(--text);
	}
	.lang:hover {
		color: var(--accent);
	}
	.short {
		display: none;
	}
	@media (width < 48rem) {
		.lang {
			border: 1px solid var(--rule);
			border-radius: var(--radius-sm);
			font-size: 0.85rem;
			font-weight: 600;
			text-decoration: none;
		}
		.name {
			display: none;
		}
		.short {
			display: inline;
		}
	}
</style>
