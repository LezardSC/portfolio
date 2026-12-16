<script lang="ts">
	import '@fontsource/zilla-slab/500.css';
	import '@fontsource/zilla-slab/600.css';
	import '@fontsource-variable/source-sans-3';
	import '../app.css';
	import { base } from '$app/paths';
	import { assetHref } from '$lib/paths';
	// The packages' exports maps only expose CSS, so the woff2 files the first screen needs are
	// imported by path to preload them (Vite emits one file: the asset the @font-face rule points to).
	import titleFont from '../../node_modules/@fontsource/zilla-slab/files/zilla-slab-latin-600-normal.woff2?url';
	import textFont from '../../node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2?url';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="preload" href={titleFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={textFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="icon" href={assetHref(base, 'favicon.svg')} type="image/svg+xml" />
	<link rel="icon" href={assetHref(base, 'favicon.ico')} sizes="32x32" />
	<link rel="apple-touch-icon" href={assetHref(base, 'apple-touch-icon.png')} />
</svelte:head>

{@render children()}
