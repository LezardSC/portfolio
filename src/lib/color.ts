/** Below this contrast with its ground, a brand colour is replaced by the text colour. */
export const MIN_LOGO_CONTRAST = 2.2;

function luminance(hex: string): number {
	const h = hex.replace('#', '');
	const [r, g, b] = [0, 2, 4].map((i) => {
		const c = parseInt(h.slice(i, i + 2), 16) / 255;
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two hex colours (with or without `#`), from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
}

/** CSS colour for a logo: its brand colour, or the text colour if it would vanish on one of `grounds`. */
export function logoColor(hex: string, grounds: readonly string[]): string {
	return grounds.every((bg) => contrastRatio(hex, bg) >= MIN_LOGO_CONTRAST)
		? `#${hex}`
		: 'var(--text)';
}
