import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { LANGS } from '$lib/i18n/lang';
import { glanceRows } from '$lib/glance';
import { dicts } from '$lib/i18n';
import { HACKATHONS, JOBS } from './experience';
import { PROFILE } from './profile';
import { SKILL_GROUPS } from './skills';
import { findSkills, shownGroups } from '$lib/skills';

/** static/ at the repo root, found from this file so the test works from any cwd. */
const staticFile = (src: string) =>
	resolve(fileURLToPath(new URL('../../../static', import.meta.url)), src);

describe('profile data', () => {
	it('has a name', () => {
		expect(PROFILE.name.trim()).not.toBe('');
	});

	it('has non-empty text in both languages', () => {
		const texts = [PROFILE.role, PROFILE.pitch, PROFILE.pitchMore, ...PROFILE.bio];
		for (const text of texts)
			for (const lang of LANGS) expect(text[lang].trim(), JSON.stringify(text)).not.toBe('');
	});

	it.each(LANGS)('renders every glance row with text (%s)', (lang) => {
		const rows = glanceRows(
			PROFILE.glance,
			{ jobs: JOBS, hackathons: HACKATHONS },
			lang,
			dicts[lang].hero.glanceText
		);
		for (const r of rows) {
			expect(r.label.trim(), JSON.stringify(r)).not.toBe('');
			expect(r.value.trim(), JSON.stringify(r)).not.toBe('');
			if (r.short !== undefined) expect(r.short.trim(), JSON.stringify(r)).not.toBe('');
		}
	});

	it('links GitHub over https', () => {
		expect(PROFILE.github).toMatch(/^https:\/\/github\.com\//);
	});

	it('has a plain email address', () => {
		expect(PROFILE.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i);
	});

	it('links LinkedIn and Malt profiles over https', () => {
		expect(PROFILE.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[^/]+\/?$/);
		expect(PROFILE.malt).toMatch(/^https:\/\/www\.malt\.fr\/profile\/[^/]+$/);
	});

	it('points the CV of every language at relative files in static/', () => {
		const paths = LANGS.map((l) => PROFILE.cv[l]);
		const bad = paths.filter((p) => p.startsWith('/') || !existsSync(staticFile(p)));
		expect(bad).toEqual([]);
	});

	it.each([PROFILE.photo, PROFILE.hackathonPhoto])(
		'has every size of the $name photo, without metadata',
		(photo) => {
			for (const width of photo.widths)
				for (const ext of ['avif', 'webp', 'jpg']) {
					const file = staticFile(`${photo.name}-${width}.${ext}`);
					expect(existsSync(file), file).toBe(true);
					expect(readFileSync(file).includes('Exif'), `${file} has metadata`).toBe(false);
				}
		}
	);

	it('describes both photos in both languages', () => {
		const { photo, hackathonPhoto } = PROFILE;
		for (const text of [photo.alt, hackathonPhoto.alt, hackathonPhoto.caption])
			for (const lang of LANGS) expect(text[lang].trim()).not.toBe('');
	});

	it('names only listed skills in the main stack', () => {
		expect(findSkills(PROFILE.stack, shownGroups(SKILL_GROUPS))).toHaveLength(PROFILE.stack.length);
		// The phone tile spells out the same list.
		const tile = PROFILE.glance.find((e) => e.wide);
		for (const lang of LANGS)
			expect(tile && 'value' in tile && tile.value[lang]).toBe(PROFILE.stack.join(', '));
	});
});
