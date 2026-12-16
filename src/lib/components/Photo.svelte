<script lang="ts">
	import { base } from '$app/paths';
	import { PHONE_QUERY } from '$lib/breakpoints';
	import type { Lang } from '$lib/i18n';
	import { photoSrcset, type PhotoFile } from '$lib/photo';
	import { assetHref } from '$lib/paths';

	let {
		photo,
		lang,
		sizes,
		eager = false,
		desktopOnly = false
	}: {
		photo: PhotoFile;
		lang: Lang;
		/** CSS width of the photo, as in the `sizes` attribute. */
		sizes: string;
		/** On the first screen: load it at once, with high priority. */
		eager?: boolean;
		/** Hidden on phones by the caller: they get an empty pixel instead of the download. */
		desktopOnly?: boolean;
	} = $props();

	const EMPTY = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
	const width = $derived(photo.widths[photo.widths.length - 1]);
	const height = $derived(Math.round((width * photo.ratio.h) / photo.ratio.w));
</script>

<picture>
	{#if desktopOnly}<source media={PHONE_QUERY} srcset={EMPTY} />{/if}
	<source type="image/avif" srcset={photoSrcset(base, photo, 'avif')} {sizes} />
	<source type="image/webp" srcset={photoSrcset(base, photo, 'webp')} {sizes} />
	<img
		src={assetHref(base, `${photo.name}-${width}.jpg`)}
		srcset={photoSrcset(base, photo, 'jpg')}
		{sizes}
		{width}
		{height}
		alt={photo.alt[lang]}
		loading={eager ? 'eager' : 'lazy'}
		fetchpriority={eager ? 'high' : undefined}
		decoding="async"
	/>
</picture>

<style>
	img {
		display: block;
		width: 100%;
		height: auto;
	}
</style>
