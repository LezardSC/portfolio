# Visual Redesign "Grenat", Phase 1 (Desktop) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the site its new burgundy identity and full-width desktop layout, matching the validated mock-ups.

**Architecture:** Change the tokens and fonts first, then rework each section inside the existing components, so filters, tabs, i18n and accessibility logic stay. A new `Band` component paints full-width coloured bands and remaps the colour tokens for what is inside, so child components need no per-band styles. Phones keep their current layout with the new identity.

**Tech Stack:** SvelteKit, Svelte 5 (runes), TypeScript, Vitest, Playwright, sharp, Fontsource.

**Spec:** `docs/superpowers/specs/2026-12-17-visual-redesign-design.md`
**Mock-ups:** `docs/superpowers/designs/2026-12-17-grenat/` (all styles inline: take exact sizes from there).

## Global Constraints

- Follow `CLAUDE.md`: runes only, no hardcoded `/en/`, every UI text in both `en.ts` and `fr.ts`, `@media` widths only from `breakpoints.ts`.
- Radius: 6px controls, 8px cards and pictures, 4px tags. No `999px`, no pills. Only the portrait arch is round.
- No offset shadows, no 2px black frames, no dot after the name, no cream, no orange.
- Titles: Zilla Slab 600 (500 for recommendations). Everything else: Source Sans 3, body 18px / 1.55.
- Desktop is ≥ 48rem. Below it, keep the current layout; only colours, fonts, radii, order and content change.
- Text contrast ≥ 4.5:1. Control borders use the accent, never the decorative line.
- The data files win over the mock-ups' wording.
- 0 axe violations, Lighthouse 100 (Performance ≥ 95), no sideways scroll at 360px.
- Source photos are never committed; exported ones carry no metadata.
- Every commit message ends with the Co-Authored-By line given by the session.

## Review Focus

1. A visitor without JavaScript whose system is light: every band must be readable (the light palette exists twice). Pinned in Task 1.
2. A project with neither picture nor link, unfolded among the small cards: shows its name on the brand colour and "Privé", no empty box. Pinned in Task 4.
3. A school without a certificate: its card keeps its shape and shows no empty button. Pinned in Task 6.
4. Windows between 768 and 1024px in French ("Systèmes & bas niveau", the long e-mail address): nothing cut or overflowing. Pinned in Task 8.
5. Switching language from the middle of the page after the section order changed: lands on the same section. Pinned in Task 2.

---

### Task 1: Colours, fonts and shared controls

**Files:**
- Modify: `package.json`, `src/app.css`, `src/routes/+layout.svelte`, `src/lib/theme.ts`, `src/lib/color.ts`, `src/routes/[lang=lang]/+page.svelte`, `src/lib/components/contact/ContactIcon.svelte`, `src/lib/components/sections/Skills.svelte`, `src/lib/data/categories.ts`
- Test: `src/lib/theme-tokens.spec.ts`, `src/lib/color.spec.ts`

**Interfaces:**
- Produces, in `theme.ts`: `THEME_BG = { dark: '#1d0a11', light: '#ffffff' }`, `THEME_BAR = { dark: '#4a0d24', light: '#6d1233' }`, `LOGO_GROUNDS = { dark: ['#1d0a11', '#2b101a', '#3a1623'], light: ['#ffffff', '#ffdfe5'] }`.
- Produces, in `color.ts`: `logoColor(hex: string, grounds: readonly string[]): string`: the brand colour only if it reaches `MIN_LOGO_CONTRAST` on every ground, else `var(--text)`.
- Produces these CSS tokens:

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#ffffff` | `#1d0a11` |
| `--surface` | `#ffffff` | `#3a1623` |
| `--band`, `--tag`, `--tint` | `#ffdfe5` | `#2b101a` |
| `--text`, `--body` | `#2a0a15` | `#fbeef0` |
| `--muted` | `#6f4552` | `#d3acb5` |
| `--accent` | `#8f1743` | `#ff9db0` |
| `--on-accent`, `--on-text` | `#ffffff` | `#2b101a` |
| `--border`, `--rule` | `#dba3b1` | `#6b3648` |
| `--brand` | `#6d1233` | `#4a0d24` |
| `--on-brand` | `#ffffff` | `#ffe4e8` |
| `--on-brand-soft` | `#ffc9d3` | `#f3b9c4` |
| `--brand-rule` | `#9c4a67` | `#7a3450` |
| `--brand-tile` | `#86294c` | `#64203b` |
| `--brand-card` | `#ffffff` | `#1d0a11` |

Also `--font-title: 'Zilla Slab', Rockwell, Georgia, serif`, `--radius: 6px`, `--radius-sm: 4px`, `--radius-lg: 8px`, and in `:root` only: `--page-text: var(--text)`, `--page-muted: var(--muted)`, `--page-accent: var(--accent)`, `--page-on-accent: var(--on-accent)`, `--page-rule: var(--rule)`. They are resolved on `:root`, so they keep the page value inside a band that remaps the originals.

- [ ] **Step 1: Capture the current site.** Run `npm ci`, then `npm run screens`. Expected: 25 pages in `reports/screens-baseline/`. If Chromium is missing: `npx playwright install chromium`.

- [ ] **Step 2: Write the failing tests.** In `theme-tokens.spec.ts`:

```ts
it('has THEME_BAR (the browser bar colour) equal to --brand', () => {
	expect(dark['--brand']).toBe(THEME_BAR.dark);
	expect(light['--brand']).toBe(THEME_BAR.light);
});
it('lists every ground a logo sits on', () => {
	for (const [t, grounds] of [[dark, LOGO_GROUNDS.dark], [light, LOGO_GROUNDS.light]] as const)
		for (const name of ['--bg', '--band', '--surface', '--brand-card'])
			expect(grounds, name).toContain(t[name]);
});
it.each([
	['--text', '--bg'], ['--text', '--band'], ['--text', '--surface'],
	['--muted', '--bg'], ['--muted', '--band'], ['--muted', '--surface'],
	['--accent', '--bg'], ['--accent', '--band'], ['--accent', '--surface'],
	['--on-accent', '--accent'], ['--on-brand', '--brand'], ['--on-brand-soft', '--brand'],
	['--on-brand-soft', '--brand-tile'], ['--text', '--brand-card'],
	['--muted', '--brand-card'], ['--accent', '--brand-card']
])('%s reads on %s at 4.5:1 in both themes', (fg, bg) => {
	for (const t of [dark, light, noJsLight])
		expect(contrastRatio(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5);
});
```

  In `color.spec.ts`, replace the `logoColor` cases:

```ts
expect(logoColor('F7DF1E', LOGO_GROUNDS.dark)).toBe('#F7DF1E'); // JavaScript yellow on dark
expect(logoColor('000000', LOGO_GROUNDS.dark)).toBe('var(--text)'); // Rust black on dark
expect(logoColor('F7DF1E', LOGO_GROUNDS.light)).toBe('var(--text)'); // yellow on light
// Passes on the first ground only: not enough.
expect(logoColor('777777', ['#ffffff', '#777777'])).toBe('var(--text)');
```

- [ ] **Step 3: Run them.** `npx vitest run src/lib/theme-tokens.spec.ts src/lib/color.spec.ts`. Expected: FAIL (missing exports and tokens).

- [ ] **Step 4: Install the fonts.** `npm uninstall @fontsource-variable/schibsted-grotesk && npm install -D @fontsource/zilla-slab @fontsource-variable/source-sans-3`. In `+layout.svelte` import `@fontsource/zilla-slab/500.css`, `@fontsource/zilla-slab/600.css` and `@fontsource-variable/source-sans-3`; preload only `zilla-slab-latin-600-normal.woff2` and `source-sans-3-latin-wght-normal.woff2`, the way the current font is. `scripts/og.ts` still points to the old font and breaks until Task 8.

- [ ] **Step 5: Apply the tokens** to the dark block and to both light blocks of `app.css`, and remove `--footer-bg`, `--footer-text`. `--font` becomes `'Source Sans 3 Variable', 'Segoe UI', system-ui, sans-serif`; body is 1.125rem / 1.55 (phones keep 1.0625rem). Add `h1, h2, h3, h4 { font-family: var(--font-title); font-weight: 600; letter-spacing: -0.01em; }` and remove the weights above 600 and the tighter letter-spacings from headings in every component. `.btn`: border and text in `--accent`; `.btn-primary`: `--accent` ground, `--on-accent` text; hover swaps the two.

- [ ] **Step 6: Implement `THEME_BAR`, `LOGO_GROUNDS` and `logoColor`**, and update its callers (`ContactIcon`, `Skills`) and the two `theme-color` metas (`THEME_BAR`).

- [ ] **Step 7: Re-tune the phone card colours.** Set `--tile-base` to `--bg`'s value, `--photo-veil: #1d0a11`, `--on-photo-domain` and `--on-photo-award: #ffc9d3`, `--on-photo-soft`, `--on-photo-body`, `--on-photo-muted: #fbeef0, #f3dfe3, #e6c8cf`, and the "low-level" domain colour `#8f1743`. If a domain contrast test fails, change `--tile-pct` / `--tile-fg` until it passes; never the thresholds.

- [ ] **Step 8: Verify.** `npm test && npm run check && npm run lint`. Expected: all pass. `git grep -niE "schibsted|faf8f4|121210|c2391b|ff7f5e" src`: no result.

- [ ] **Step 9: Commit.** `feat: burgundy palette, Zilla Slab and Source Sans 3 (#51)`

---

### Task 2: Bands, section order, nav and footer

**Files:**
- Create: `src/lib/components/Band.svelte`
- Modify: `src/lib/components/Section.svelte`, `Nav.svelte`, `ThemeToggle.svelte`, `LangSwitch.svelte`, `Footer.svelte`, `src/lib/sections.ts`, `src/app.css`, `src/routes/[lang=lang]/+page.svelte`
- Test: `src/lib/sections.spec.ts`

**Interfaces:**
- Consumes: Task 1 tokens, `reveal` from `$lib/reveal-dom`.
- Produces: `Band.svelte`, props `{ tone?: 'page' | 'tint' | 'brand'; children: Snippet }` (default `page`): a full-width ground, and an inner column (`--page-max`, `--gutter`, 5.5rem vertical padding, 3rem on phones) that carries `use:reveal`. The ground itself never fades, or the page would flash white.
- Produces: `Section.svelte`, props `{ id: SectionId; title?: string; lead?: string; tone?: Tone; bare?: boolean; children?: Snippet }`. It renders `<section id aria-labelledby="{id}-title">` with one `Band`, the `h2`, the lead and the children. With `bare`, the caller renders its own bands and its own `id="{id}-title"` heading.
- Produces, in `app.css`: `.tone-brand` (ground `--brand`; remaps `--text: var(--on-brand)`, `--body: var(--on-brand)`, `--muted` and `--accent: var(--on-brand-soft)`, `--on-accent: var(--brand)`, `--rule: var(--brand-rule)`), `.tone-tint` (ground `--band`), `.tone-card` (ground `--brand-card`; puts `--text`, `--body`, `--muted`, `--accent`, `--on-accent`, `--rule` back to their `--page-*` value).
- Produces: `SECTIONS = ['projects', 'about', 'experience', 'skills', 'contact']`.

- [ ] **Step 1: Write the failing tests** in `sections.spec.ts`. Change the `tops` helper to the new order (`projects: p, about: p + 2200, experience: p + 3000, skills: p + 3600, contact: p + 4200`), adapt the three `sectionInView` cases to it, and add:

```ts
it('shows projects first, then about', () => {
	expect(SECTIONS).toEqual(['projects', 'about', 'experience', 'skills', 'contact']);
});
it.each(SECTIONS)('hands %s over to the other language', (id) => {
	const s = memory();
	savePendingSection(() => s, id);
	expect(takePendingSection(() => s)).toBe(id);
});
```

- [ ] **Step 2: Run** `npx vitest run src/lib/sections.spec.ts`. Expected: FAIL on the order.

- [ ] **Step 3: Reorder** `SECTIONS` and the sections in `+page.svelte`. Run the test again. Expected: PASS.

- [ ] **Step 4: Build `Band` and the new `Section`.** The title column goes away: `h2` is `clamp(2.25rem, 4vw, 3.25rem)`, line-height 1.08, above the content. Remove `longestWordLength` and its uses.

- [ ] **Step 5: Nav.** `.tone-brand`, opaque, no blur, no bottom border, still fixed. Desktop: links on the left, theme and language on the right; the name and the CV button show on phones only where they do today (`.brand` hidden at ≥ 48rem, the CV link removed). `ThemeToggle` and `LangSwitch` lose their box on desktop and keep a 44px target. The sliding underline stays, in `--accent`. Remove the now unused `navCv` text from both dictionaries.

- [ ] **Step 6: Footer.** `.tone-brand`, one `--brand-rule` line on top, same content.

- [ ] **Step 7: Verify.** `npm test && npm run check && npm run lint`; then `npm run dev` at 1360px and 390px, both themes: bands reach both edges, nothing scrolls sideways, the nav underline follows the new order.

- [ ] **Step 8: Commit.** `feat: full-width colour bands, projects before about (#51)`

---

### Task 3: Photos, hero and fact band

**Files:**
- Create: `src/lib/photo.ts`, `src/lib/photo.spec.ts`, `src/lib/components/Photo.svelte`, `static/portrait-{280,440,560}.{avif,webp,jpg}`, `static/hackathon-{520,1040}.{avif,webp,jpg}`
- Modify: `scripts/photo-plan.ts`, `scripts/photo-plan.spec.ts`, `scripts/photo.ts`, `src/lib/data/profile.ts`, `src/lib/data/profile.spec.ts`, `src/lib/skills.ts`, `src/lib/skills.spec.ts`, `src/lib/components/sections/Hero.svelte`, `src/routes/[lang=lang]/+page.svelte`, both dictionaries

**Interfaces:**
- Consumes: `Band`, `logoColor`, `LOGO_GROUNDS`, `ShownSkillGroup` (`$lib/skills`).
- Produces: `planPhoto(srcW: number, srcH: number, opts?: { name?: string; ratio?: { w: number; h: number }; widths?: readonly number[] })`; the defaults keep today's result. `npm run photo -- <src> --name portrait --ratio 5:6 --widths 280,440,560`.
- Produces, in `photo.ts`: `type PhotoFile = { name: string; widths: readonly number[]; ratio: { w: number; h: number }; alt: Localized }` and `photoSrcset(base: string, photo: PhotoFile, ext: 'avif' | 'webp' | 'jpg'): string`.
- Produces: `Photo.svelte`, props `{ photo: PhotoFile; lang: Lang; sizes: string; eager?: boolean; desktopOnly?: boolean }`.
- Produces: `PROFILE.photo: PhotoFile`, `PROFILE.hackathonPhoto: PhotoFile & { caption: Localized }`, `PROFILE.stack: string[]` = `['Rust', 'Python', 'Node.js', 'C', 'Docker']`.
- Produces, in `skills.ts`: `findSkills(names: readonly string[], groups: readonly ShownSkillGroup[]): ShownSkillGroup['skills']`, in the order of `names`; throws `unknown skill: <name>`.

- [ ] **Step 1: Write the failing tests.**

```ts
// scripts/photo-plan.spec.ts
it('takes a name, a ratio and widths', () => {
	const plan = planPhoto(560, 672, { name: 'portrait', ratio: { w: 5, h: 6 }, widths: [280, 560, 840] });
	expect(plan.crop).toEqual({ left: 0, top: 0, width: 560, height: 672 });
	expect(plan.skipped).toEqual([840]);
	expect(plan.outputs).toContainEqual({ file: 'portrait-280.webp', width: 280, height: 336, format: 'webp' });
});
// src/lib/photo.spec.ts
it('lists every width of one format', () => {
	const photo = { name: 'portrait', widths: [280, 560], ratio: { w: 5, h: 6 }, alt: { en: 'a', fr: 'a' } };
	expect(photoSrcset('/x', photo, 'avif')).toBe('/x/portrait-280.avif 280w, /x/portrait-560.avif 560w');
});
// src/lib/skills.spec.ts (groups: two ShownSkillGroup with Rust and Python)
expect(findSkills(['Python', 'Rust'], groups).map((s) => s.name)).toEqual(['Python', 'Rust']);
expect(() => findSkills(['Cobol'], groups)).toThrow('unknown skill: Cobol');
```

  In `profile.spec.ts`, replace the photo path check: every `${name}-${width}.${ext}` of both photos exists in `static/`, contains no `Exif` marker (`readFileSync(f).includes('Exif')` is false), and both alt texts and the caption are filled in both languages; `PROFILE.stack` resolves against `SKILL_GROUPS`.

- [ ] **Step 2: Run** `npm test`. Expected: FAIL on the new cases only.

- [ ] **Step 3: Implement** `planPhoto` options and the three CLI flags, `photoSrcset`, `findSkills`.

- [ ] **Step 4: Export the photos.** Intermediates go to the session's scratch folder (`$S`), never the repo.

```bash
P="<folder of the source photos>"
ffmpeg -i "$P/Screenshot_20240205_005058_DuckDuckGo.jpg" -vf "crop=560:672:228:560,eq=gamma=1.14:saturation=1.04" -map_metadata -1 "$S/portrait.png"
ffmpeg -i "$P/20240407_191932.jpg" -vf "crop=3000:3240:0:200" -map_metadata -1 "$S/hackathon.png"
npm run photo -- "$S/portrait.png" --name portrait --ratio 5:6 --widths 280,440,560
npm run photo -- "$S/hackathon.png" --name hackathon --ratio 25:27 --widths 520,1040
git rm static/photo.jpg
```

  Open both results and check the framing against the mock-up.

- [ ] **Step 5: Add the data.** Portrait alt: "Jocelyn Renault, au bord de l'eau devant des immeubles" / "Jocelyn Renault by the water, with apartment blocks behind". Cheque alt: "Jocelyn Renault, souriant, tient un trophée et un chèque géant de 4 500 euros" / "Jocelyn Renault smiling, holding a trophy and a giant cheque for 4,500 euros". Caption: "Paris Blockchain Week, avril 2024 : première place avec KAYP." / "Paris Blockchain Week, April 2024: first place with KAYP." Remove `about.photoAlt`.

- [ ] **Step 6: Build `Photo.svelte`.** `<picture>` with AVIF, WebP and a JPEG `<img>`; width and height set; `loading="lazy"` unless `eager`, which sets `fetchpriority="high"`. With `desktopOnly`, a first `<source media={PHONE_QUERY}>` holds a 1×1 transparent data URI, so phones never download the picture.

- [ ] **Step 7: Rebuild the desktop hero** from the mock-up: brand band, name on two lines `clamp(3.5rem, 8vw, 7rem)`, role, full pitch, the three buttons, the availability text, the portrait (`eager`, `desktopOnly`, `sizes="440px"`, arch `220px 220px 0 0`) resting on the bottom edge. Remove the dot, and the full-screen minimum height: the fact band must show under the hero at 1360×860. Below the hero, a tint band: the glance rows except the `wide` one in four columns, then `PROFILE.stack` with logos. `Hero` gains props `groups: ShownSkillGroup[]` and `sprite: string`, passed from `+page.svelte` as for `Skills`. Phones keep their tiles, including the `wide` row, and no logos.

- [ ] **Step 8: Verify.** `npm test && npm run check && npm run lint`. Compare the first screen with both mock-ups at 1360px. At 390px, the network panel shows no `portrait-*` request from the hero.

- [ ] **Step 9: Commit.** `feat: new hero with portrait and fact band (#51)`

---

### Task 4: Projects

**Files:**
- Modify: `src/lib/components/sections/Projects.svelte`, every component in `src/lib/components/projects/`, `src/lib/projects.ts`
- Test: `src/lib/projects.spec.ts`

**Interfaces:**
- Consumes: `CONTEXTS`, `DOMAINS`, `mainDomain`.
- Produces, in `projects.ts`: `projectMeta(project: Project, labels: { domain: string; context: string }): string`.

- [ ] **Step 1: Write the failing test** (build the projects from the spec file's existing helper):

```ts
it('describes a project as domain, year, context', () => {
	expect(projectMeta({ ...p, date: '2026-05', company: undefined }, { domain: 'Bas niveau', context: 'Personnel' }))
		.toBe('Bas niveau, 2026, personnel');
});
it('names the company instead of the context', () => {
	expect(projectMeta({ ...p, date: '2025-07', company: 'Sogeti (Capgemini)' }, { domain: 'IA', context: 'Professionnel' }))
		.toBe('IA, 2025, Sogeti (Capgemini)');
});
```

- [ ] **Step 2: Run** `npx vitest run src/lib/projects.spec.ts`. Expected: FAIL. **Implement**, run again. Expected: PASS.

- [ ] **Step 3: Filters.** Same markup. Bar border 2px `--accent`, dividers `--rule`, pressed option on `--accent` with `--on-accent`.

- [ ] **Step 4: Large cards.** Two columns (one below 60rem of viewport), 8px picture corners with a 1px `--rule` border, title 2rem, `projectMeta` in `--accent`, `ResultChips`, `summary`, then tech as plain comma-separated text and the link on one line. Remove the fixed two-row footer height and its line. Hover zoom 1.02. Phones keep their card; `.desc` goes away in both. `ResultChips` keeps its icons and wording with a 4px radius and the `--band` ground: a deliberate difference from the mock-up, because Jocelyn likes the medal icons.

- [ ] **Step 5: Small cards.** On desktop: `ProjectMedia` on top, title 1.5625rem, meta, result, summary, links; three columns, two below 60rem. On phones: the current tile, without picture. `ProjectMedia`'s placeholder becomes the title in `--on-brand-soft` on `--brand`, no gradient and no shadow. The small cards' videos must not all start at once: add a prop `still?: boolean` to `ProjectMedia` that keeps the poster, set by the small cards.

- [ ] **Step 6: Verify the edge cases** in `npm run dev`, both themes: unfold the others (Personal College and Portfolio show their name on burgundy); École + DevOps shows the empty message and the reset button; temporarily remove the links of a project without media and check its small card shows "Privé" and no empty box, then undo.

- [ ] **Step 7:** `npm test && npm run check && npm run lint`. **Commit:** `feat: projects in the new design, shorter texts (#51)`

---

### Task 5: About

**Files:** Modify `src/lib/components/sections/About.svelte`, `src/routes/[lang=lang]/+page.svelte`, both dictionaries.

**Interfaces:** Consumes `Section` (`tone="brand"`, `bare`), `Band`, `Photo`.

- [ ] **Step 1: Rebuild.** Desktop: two equal columns, the first bio paragraph as the `h2 id="about-title"`, the others beside it at 1.25rem, the last one in `--accent` and 600. No photo. Phones: small portrait (`sizes="88px"`, lazy, hidden on desktop by CSS, so it isn't downloaded there) beside the first paragraph, "Read more" as today. Remove the unused `sections.about` text and the `title` prop.

- [ ] **Step 2: Verify.** `npm test && npm run check && npm run lint`; compare with the mock-up; with JavaScript off, every paragraph shows.

- [ ] **Step 3: Commit.** `feat: about as a full-width band (#51)`

---

### Task 6: Experience, education, hackathons

**Files:**
- Modify: `src/lib/experience.ts`, `src/lib/data/experience.ts`, `src/lib/components/sections/Experience.svelte`, `src/lib/components/experience/JobItem.svelte`, `EducationItem.svelte`, both dictionaries
- Create: `src/lib/components/experience/HackathonItem.svelte`
- Test: `src/lib/data/experience.spec.ts`

**Interfaces:**
- Consumes: `Section` with `bare`, `Band`, `Photo`, `PROFILE.hackathonPhoto`, `plural`.
- Produces: `Education.link?: { url: string; label: Localized }` (was a string).

- [ ] **Step 1: Write the failing tests** in `experience.spec.ts`:

```ts
it('gives every certificate an https address and a label in both languages', () => {
	const links = EDUCATION.flatMap((e) => (e.link ? [e.link] : []));
	expect(links).toHaveLength(2);
	for (const l of links) {
		expect(l.url).toMatch(/^https:\/\//);
		for (const lang of LANGS) expect(l.label[lang].trim()).not.toBe('');
	}
});
it.each([
	['fr', 5, 'Cinq podiums en hackathon'], ['en', 5, 'Five hackathon podiums'],
	['fr', 1, 'Un podium en hackathon'], ['en', 12, '12 hackathon podiums']
] as const)('titles the hackathons (%s, %i)', (lang, n, expected) => {
	expect(hackathonsHeading(n, lang, dicts[lang].experience)).toBe(expected);
});
```

- [ ] **Step 2: Run** `npx vitest run src/lib/data/experience.spec.ts`. Expected: FAIL.

- [ ] **Step 3: Implement.** In `experience.ts`: `hackathonsHeading(n: number, lang: Lang, t: { numbers: readonly string[]; hackathonsTitle: Plural }): string`; `t.numbers` holds the words for 1 to 9, digits are used from 10. Texts: `hackathonsTitle` `{ one: '{n} podium en hackathon', other: '{n} podiums en hackathon' }` / `{ one: '{n} hackathon podium', other: '{n} hackathon podiums' }`; `sections.experience` becomes "Parcours" / "Experience". Data: 42 Lyon gets `https://www.credly.com/badges/fb1f7490-be1c-4fd0-b208-ec2de1b024f4` with "Voir le certificat RNCP 7" / "View the RNCP 7 certificate"; Harvard keeps its address with "Voir le certificat CS50" / "View the CS50 certificate". Remove `certificate` and `work` from the dictionaries. Run the test again. Expected: PASS.

- [ ] **Step 4: Jobs** (page band). One row per job with a 2px `--rule` line on top; dates and length in a 12.5rem column on the left; title 2rem, company 1.25rem in `--accent`, points (max 46em), tags, recommendation on `--band` with an 8px radius, in Zilla Slab 500. Text in full from the data. Phones keep the folded recommendation.

- [ ] **Step 5: Education** (tint band). `h3` at section-title size; one card per school on `--surface`, 2px `--rule` border, 8px radius. The certificate is a bordered `.btn` with an outgoing arrow, at the bottom of the card, rendered only when `link` exists. Check by removing one link that the two cards keep the same height and no gap appears, then undo.

- [ ] **Step 6: Hackathons** (brand band). Photo with caption on the left (max 32.5rem, `sizes="(min-width: 48rem) 520px, 100vw"`), `h3` heading and results on the right: 3rem square icon tile (trophy on `--on-brand-soft` for a win, medal on `--brand-tile` otherwise), `fullName ?? event`, project and year, result. "Vainqueur" in 700. Phones: the photo above the list.

- [ ] **Step 7: Verify.** Headings go h2 (Parcours), h3 (jobs, Formation, hackathons), h4 (schools). `npm test && npm run check && npm run lint`; compare with the mock-up in both themes. **Commit:** `feat: experience, education and hackathons in the new design (#51)`

---

### Task 7: Skills and contact

**Files:** Modify `src/lib/components/sections/Skills.svelte`, `src/lib/components/sections/Contact.svelte`.

**Interfaces:** Consumes `Section` (`tone`), `.tone-card`, `LOGO_GROUNDS`. The tab, accordion and copy logic does not change.

- [ ] **Step 1: Skills.** Tabs 19.5rem wide, 60px high; the selected one has a 2px `--accent` border, the `--band` ground and a filled icon tile, no shadow. Panel on `--band`, 8px radius, no border; title 2.125rem; tiles on `--surface`, 76px high, 34px logos. Remove the panel's 30rem minimum: the tab list sets the height. Phones keep the accordion, without its shadow.

- [ ] **Step 2: Contact.** `tone="brand"`. The e-mail card, the Malt card and the three tiles use `.tone-card`, 8px radius, no border. The address is `clamp(1.375rem, 2.6vw, 2.1875rem)` and stays on one line from 768px. "Copier l'adresse" is the only filled button. Tiles on hover: underlined label, no jump, no shadow.

- [ ] **Step 3: Verify.** Keyboard: arrows move through the tabs, focus is visible on every band. Copy works, and its failure hint still shows (block the clipboard in the browser). `npm test && npm run check && npm run lint`. **Commit:** `feat: skills and contact in the new design (#51)`

---

### Task 8: Share images, docs, full check, PR

**Files:**
- Modify: `scripts/og.ts`, `static/favicon.svg`, `static/og-*.png`, `static/apple-touch-icon.png`, `static/favicon.ico`, `docs/content-guide.md`, `docs/superpowers/specs/2026-09-23-portfolio-design.md`, `CLAUDE.md` (only if a rule it states changed)
- Create: `docs/reviews/2026-12-17-visual-redesign-desktop.md`

- [ ] **Step 1: Share images.** `og.ts`: `THEME_BAR.light` ground, white name in Zilla Slab 600 on two lines, role in `#ffc9d3`, no dot and no line; both new fonts embedded. `favicon.svg`: fill `#6d1233`. Run `npm run og`, then look at the four images.

- [ ] **Step 2: Docs.** Content guide: the two photos and their export commands, `PROFILE.stack`, the certificate's address and label, `fullName` now displayed, `summary` shown on every card and `description` kept but not displayed. Main spec: a line at the top pointing to the new design spec.

- [ ] **Step 3: Leftovers.** `git grep -nE "999px|box-shadow|schibsted|photo\.jpg" src scripts docs/content-guide.md`: every hit is justified or removed.

- [ ] **Step 4: In-between widths.** Capture `/fr/` and `/en/` at 768, 820, 1024, 1360 and 1440px, light and dark. Expected: no cut word, no overlap, and `document.documentElement.scrollWidth === innerWidth` at each width.

- [ ] **Step 5: Compare with the mock-ups**, section by section at 1360px, light and dark. Write each deliberate difference in the review guide.

- [ ] **Step 6: Full check.** `npm run check && npm test && npm run lint && npm run audit && npm run budget`. Expected: 0 axe violations, Lighthouse 100 (Performance ≥ 95), no overflow at 360px, `build/` under 80 MB. Then `npm run screens -- --compare` and look at the phone and before-hydration captures: all readable, none broken (every page differs, by design).

- [ ] **Step 7: Review guide and commit.** What changed, what to look at, the differences from the mock-ups, phone layout still to come. `feat: share images and docs for the new design (#51)`

- [ ] **Step 8: Rebase on `origin/master`** if it moved (PR #86 may have landed), re-run the checks, push `worktree-issue-51-grenat:issue-51-grenat`, open the PR with "Part of #51" (not "Closes": phase 2 remains). Wait for the Preview comment, check its `/_review/` page, then stop: Jocelyn reviews and merges.
