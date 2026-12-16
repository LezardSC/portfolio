/** Pure planning for `npm run photo`: which files to write from a source photo, never upscaling. */

export type Ratio = { w: number; h: number };
export type PhotoOptions = { name?: string; ratio?: Ratio; widths?: readonly number[] };

/** Default output widths (4:5 portrait). */
export const PHOTO_WIDTHS = [240, 480, 720] as const;
export const PHOTO_RATIO: Ratio = { w: 4, h: 5 };
export const PHOTO_FORMATS = [
	{ format: 'avif', ext: 'avif' },
	{ format: 'webp', ext: 'webp' },
	{ format: 'jpeg', ext: 'jpg' }
] as const;

export type PhotoOutput = {
	file: string;
	width: number;
	height: number;
	format: (typeof PHOTO_FORMATS)[number]['format'];
};

/** The largest centred rectangle of the source with this ratio. */
export function cropBox(srcW: number, srcH: number, ratio: Ratio = PHOTO_RATIO) {
	let width = srcW;
	let height = Math.round((srcW * ratio.h) / ratio.w);
	if (height > srcH) {
		height = srcH;
		width = Math.round((srcH * ratio.w) / ratio.h);
	}
	return {
		left: Math.floor((srcW - width) / 2),
		top: Math.floor((srcH - height) / 2),
		width,
		height
	};
}

export function planPhoto(
	srcW: number,
	srcH: number,
	{ name = 'photo', ratio = PHOTO_RATIO, widths = PHOTO_WIDTHS }: PhotoOptions = {}
) {
	const crop = cropBox(srcW, srcH, ratio);
	const outputs: PhotoOutput[] = [];
	const skipped: number[] = [];
	for (const width of widths) {
		if (width > crop.width) {
			skipped.push(width);
			continue;
		}
		const height = Math.round((width * ratio.h) / ratio.w);
		for (const { format, ext } of PHOTO_FORMATS) {
			outputs.push({ file: `${name}-${width}.${ext}`, width, height, format });
		}
	}
	return { crop, outputs, skipped, reachesRetina: skipped.length === 0 };
}
