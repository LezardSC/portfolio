import type { Localized } from '$lib/i18n/lang';
import { assetHref } from '$lib/paths';

/** A photo exported by `npm run photo`: static/<name>-<width>.avif, .webp and .jpg. */
export type PhotoFile = {
	name: string;
	/** Exported widths, smallest first. */
	widths: readonly number[];
	ratio: { w: number; h: number };
	alt: Localized;
};

export function photoSrcset(base: string, photo: PhotoFile, ext: 'avif' | 'webp' | 'jpg'): string {
	return photo.widths
		.map((w) => `${assetHref(base, `${photo.name}-${w}.${ext}`)} ${w}w`)
		.join(', ');
}
