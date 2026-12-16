<script lang="ts">
	import { base } from '$app/paths';
	import { assetHref } from '$lib/paths';
	import { prefersReducedMotion } from 'svelte/motion';
	import { MediaQuery } from 'svelte/reactivity';
	import { DESKTOP_QUERY, PHONE_QUERY } from '$lib/breakpoints';
	import { primaryLink, shouldPlayVideo, type Project } from '$lib/projects';

	let {
		project,
		still = false
	}: {
		project: Project;
		/** Never play the video: show its poster. */
		still?: boolean;
	} = $props();

	const href = $derived(primaryLink(project));
	const media = $derived(project.media);
	/** False on the server, so the prerendered HTML never contains a video. */
	const desktop = new MediaQuery(DESKTOP_QUERY, false);

	let frame = $state<HTMLElement>();
	let video = $state<HTMLVideoElement>();
	let inView = $state(false);
	/** Set the first time the video should play; it then stays (paused off-screen) so scrolling back doesn't reload it. */
	let started = $state(false);
	/** The video failed to load: keep showing the poster. */
	let failed = $state(false);

	const play = $derived(
		!still &&
			shouldPlayVideo({
				desktop: desktop.current,
				reducedMotion: prefersReducedMotion.current,
				inView
			})
	);

	$effect(() => {
		if (play) started = true;
	});

	$effect(() => {
		const el = frame;
		if (!el || media?.kind !== 'video') return;
		const io = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
			threshold: 0.25
		});
		io.observe(el);
		return () => io.disconnect();
	});

	$effect(() => {
		const v = video;
		if (!v) return;
		if (play) v.play().catch(() => {});
		else v.pause();
	});
</script>

{#snippet content()}
	<div class="frame" bind:this={frame}>
		{#if media}
			<picture>
				{#if media.phone}
					<source media={PHONE_QUERY} srcset={assetHref(base, media.phone)} />
				{/if}
				<img
					src={assetHref(base, media.kind === 'video' ? media.poster : media.src)}
					alt=""
					loading="lazy"
					decoding="async"
				/>
			</picture>
			{#if media.kind === 'video' && started && !failed}
				<video
					bind:this={video}
					src={assetHref(base, media.src)}
					poster={assetHref(base, media.poster)}
					muted
					loop
					playsinline
					preload="auto"
					onerror={() => (failed = true)}
				></video>
			{/if}
		{:else}
			<div class="placeholder" aria-hidden="true">
				<span>{project.title}</span>
			</div>
		{/if}
	</div>
{/snippet}

{#if href}
	<a
		class="media"
		{href}
		target="_blank"
		rel="noopener noreferrer"
		tabindex="-1"
		aria-hidden="true"
	>
		{@render content()}
	</a>
{:else}
	<div class="media">{@render content()}</div>
{/if}

<style>
	.media {
		display: block;
		aspect-ratio: 16 / 9;
		overflow: hidden;
		border: 1px solid var(--rule);
		border-radius: var(--radius-lg);
		background: var(--band);
		/* The placeholder title inside the link must not be underlined. */
		text-decoration: none;
	}
	/* Cards scale this on hover (see ProjectCardLarge). */
	.frame {
		position: relative;
		height: 100%;
		transition: transform 0.3s;
	}
	img,
	video {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.placeholder {
		display: grid;
		place-items: center;
		height: 100%;
		padding: 1rem;
		background: var(--brand);
	}
	.placeholder span {
		color: var(--on-brand-soft);
		font-family: var(--font-title);
		font-size: 2.125rem;
		font-weight: 600;
		line-height: 1.08;
		letter-spacing: -0.01em;
		text-align: center;
	}
	@media (prefers-reduced-motion: reduce) {
		.frame {
			transition: none;
		}
	}
</style>
