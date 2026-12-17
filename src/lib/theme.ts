export type Theme = 'dark' | 'light';
export const THEME_KEY = 'theme';

/** Page background per theme. Equal to `--bg` in src/app.css (theme-tokens.spec.ts). */
export const THEME_BG = { dark: '#1d0a11', light: '#ffffff' } as const;

/** Browser bar colour per theme: the nav's. Equal to `--brand` in src/app.css (theme-tokens.spec.ts). */
export const THEME_BAR = { dark: '#4a0d24', light: '#6d1233' } as const;

/** Card ground per theme. Equal to `--surface` in src/app.css (theme-tokens.spec.ts). */
export const CARD_BG = { dark: '#3a1623', light: '#ffffff' } as const;

/** The grounds a brand logo may sit on: the page, the tinted bands and the cards. The Malt logo's
	own tile is checked apart (theme-tokens.spec.ts): the other logos never sit on it. */
export const LOGO_GROUNDS = {
	dark: ['#1d0a11', '#2b101a', '#3a1623'],
	light: ['#ffffff', '#ffdfe5']
} as const;

/** Keep in sync with the inline script in src/app.html. */
export function resolveTheme(stored: string | null, prefersDark: boolean): Theme {
	if (stored === 'dark' || stored === 'light') return stored;
	return prefersDark ? 'dark' : 'light';
}

export function nextTheme(t: Theme): Theme {
	return t === 'dark' ? 'light' : 'dark';
}

/** Theme to apply when the OS preference changes, or null when the visitor picked one (their choice wins). */
export function themeOnSystemChange(stored: string | null, prefersDark: boolean): Theme | null {
	return stored === 'dark' || stored === 'light' ? null : resolveTheme(null, prefersDark);
}
