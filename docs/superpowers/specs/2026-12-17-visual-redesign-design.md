# Visual redesign "Grenat" - Design Spec

Issue: #51. Mock-ups: `docs/superpowers/designs/2026-12-17-grenat/`. Replaces the look of Milestone 9 (and, in the second phase, of Milestone 10); the content model, routes, hosting and accessibility targets stay.

## Why

Testers keep saying the site looks AI-made. The cream and terracotta palette (warm black and coral in dark) is nearly claude.ai's, the heavy tight grotesque and the coloured dot after the name are landing-page habits, and nothing on the first screen is personal.

**Success:** someone who said "this looks like AI" no longer says it unprompted, and a recruiter or client still understands who Jocelyn is without scrolling.

## Goals

- A new identity: burgundy and pale pink, slab-serif titles, Jocelyn's portrait on the first screen.
- Use the full width: the narrow title column on the left goes away.
- A calmer page: short project texts on the cards.
- Same quality bar: 0 axe violations, Lighthouse 100 (Performance ≥ 95), no sideways scroll at 360px.

## Non-goals

- No change to filtering logic, i18n, routes, SEO, deployment or the list of projects.
- The phone layout is not redesigned in the first phase (see Phases).

## Must not happen (from Jocelyn's feedback)

- Fully rounded "pill" buttons, chips or tags: they look AI-made. Radius is 6px for controls, 8px for cards and pictures, 4px for tags. Only the portrait arch is round.
- Jobs side by side in two columns: one job per row.
- A certificate link that doesn't look clickable.
- Developer in-jokes, SaaS look, sideways-scrolling rows, cream or orange.

## Approaches

| | What | Trade-off |
|---|---|---|
| **A. Re-theme, then rework section by section (chosen)** | Change the tokens and fonts first, then each section's markup and CSS, in the existing components | Logic, tests and accessibility work are kept; the site is half old, half new between steps, so it all stays on one branch |
| B. New components next to the old ones, swapped at the end | Clean slate | Duplicates filters, tabs, media and their tests; more to get wrong for the same result |
| C. Colours and font only | Half a day, very low risk | Leaves the layout, hero and lack of personality testers also pointed at |

A is Claude's call: Jocelyn chose the design and left the method open.

## Phases

1. **Desktop (≥ 48rem)**, matching the mock-ups. Phones get the new colours, fonts, radii, order and content in their current layout, so the site is coherent if this phase ships alone.
2. **Phone (< 48rem)**: its own mock-ups, validated by Jocelyn, then code.

One PR per phase. Merging deploys, so Jocelyn decides whether to merge phase 1 alone or hold it until phase 2 is ready.

## Identity

### Colours

| Role | Light | Dark |
|---|---|---|
| Brand band (nav, hero, about, hackathons, contact) | `#6d1233` | `#4a0d24` |
| Text on the band | `#ffffff` | `#ffe4e8` |
| Soft text on the band | `#ffc9d3` | `#f3b9c4` |
| Page | `#ffffff` | `#1d0a11` |
| Tinted band and panels | `#ffdfe5` | `#2b101a` |
| Card | `#ffffff` | `#3a1623` |
| Card on the brand band (contact) | `#ffffff` | `#1d0a11` |
| Text | `#2a0a15` | `#fbeef0` |
| Muted text | `#6f4552` | `#d3acb5` |
| Accent | `#8f1743` | `#ff9db0` |
| Text on the accent | `#ffffff` | `#2b101a` |
| Decorative line | `#dba3b1` | `#6b3648` |

Text pairs were computed at 6:1 or better. The decorative line is 2.1:1 on white, so it never carries meaning alone: controls use the accent for their border.

All of them are tokens in `src/app.css`, with the two light palettes kept identical. `THEME_BG` stays equal to `--bg`, as `logoColor` needs the real page ground; the browser bar colour becomes the brand band through its own constant, checked by a test like `THEME_BG`. Logos sit on the card and tinted colours too, so `logoColor` must be checked against those grounds. The domain colours and the phone card tokens are re-tuned until their existing contrast tests pass.

### Type

- Titles, the names in the fact band and the recommendations: **Zilla Slab**, 600 (500 for the recommendations).
- Everything else: **Source Sans 3**, body 18px / 1.55.
- Self-hosted through Fontsource, replacing Schibsted Grotesk. Preload only the two files the first screen needs; a close fallback keeps the layout shift within the Lighthouse target.

### Shape and motion

- No offset shadows and no 2px black frames. Separation comes from colour bands.
- The sliding nav underline, the scroll reveal, the card animation when filtering and the video playing on hover stay. The zoom on hover goes from 1.05 to 1.02, because a tester found it too much.

## Page, top to bottom

Order: hero, projects, about, experience (with education and hackathons), skills, contact. `SECTIONS` changes from about-first to projects-first.

- **Nav:** on the brand band, fixed as today. Section links on the left, theme and language on the right. The name and the CV button leave the desktop nav: both are in the hero, and the CV is also in Contact.
- **Hero:** name on two lines, role, full pitch (both sentences on desktop, the first only on phones, as today), buttons "Voir les projets", "Voir le CV", "Profil Malt", then the availability line. The portrait is in an arch on the right, resting on the bottom of the band. No dot after the name.
- **Fact band** (tinted), same rows as the current "At a glance": education, latest role, hackathons, languages in four columns; main stack below, with logos and names.
- **Projects:** filters as joined bars with counts, as on the current site, in the new colours. Six large cards in two columns: picture, title, "domain, year, context or company" line, hackathon result, summary, tech, link. Below, the button that unfolds the others, in three columns, now with their picture. A project without media shows its name on the brand colour.
- **About:** full-width brand band, first bio paragraph as the title, the others beside it. The photo leaves this section on desktop; phones keep it here until phase 2.
- **Experience:** one job per row, dates and length on the left; role, company, points, tech tags and recommendation on the right.
- **Education:** its own tinted band, one card per school, certificate as a bordered button with an arrow.
- **Hackathons:** brand band. Photo of the giant cheque with its caption on the left, the five results on the right with a trophy (win) or medal, and the event's full name when it has one.
- **Skills:** the current vertical tabs with icons and counts, and a panel of logo tiles.
- **Contact:** brand band with the e-mail card, the Malt card and three tiles (LinkedIn, GitHub, CV).
- **Footer:** name, year and back to top, on the same brand colour so it continues the contact band.

Education and hackathons stay inside the Experience section for the nav and the section tracking.

## Content

The data files win over the mock-ups' wording, with these decisions:

- Both card sizes show `summary`. `description` is no longer displayed; it stays in the data, because bringing it back is a one-line change.
- Job points and recommendations keep the full current text, including the title of the IEEE paper and the first sentence of Vincent Tamme's recommendation.
- The 42 Lyon education entry gains its certificate link: "RNCP Niveau 7 - Expert en Architecture Informatique", https://www.credly.com/badges/fb1f7490-be1c-4fd0-b208-ec2de1b024f4. Jocelyn approved publishing it on 2026-12-17.
- Certificate buttons name their certificate ("Voir le certificat RNCP 7", "Voir le certificat CS50"), so each entry needs a label in both languages.
- Hackathon heading: "Cinq podiums en hackathon" / "Five hackathon podiums", with the count computed from the data. Not "five hackathons": Love Takedown was a sixth, without a podium.
- The CND's full name is already in the data ("Commissariat au Numérique de Défense").
- Every new UI text exists in `en.ts` and `fr.ts`.

## Pictures

Sources are on Jocelyn's computer and are never committed as they are.

- **Portrait:** `Screenshot_20240205_005058_DuckDuckGo.jpg`, cropped to 560×672 at (228, 560), slightly brightened (gamma 1.14, saturation 1.04). It is a screenshot: if Jocelyn finds the original, redo the crop from it. This also closes #50 in that case.
- **Cheque:** `20240407_191932.jpg`, cropped to 3000×3240 at (0, 200), resized to 1200 wide, loaded lazily.
- `npm run photo` exports 4:5 crops at 240, 480 and 720px. The portrait is 5:6 and the cheque nearly square, so the script needs a ratio option; it never upscales, so the portrait stops at 560px until there is a better source.
- Remove all metadata (location included), give width and height, and write alt text in both languages. The portrait is the largest element of the first screen, so it loads eagerly with high priority.
- Both photos become public with the first push, because the repository is public.

## Also to update

Share images and icons (`npm run og`, whose script hardcodes the old colours and font), `favicon.svg`, `docs/content-guide.md` (photos, certificate label, summary versus description), and the main spec's pointer to the current design.

## Checks

- Unit tests first for new logic: section order, hackathon heading count, certificate labels, browser bar colour token, contrast of the new tokens.
- `npm run screens` baseline before starting. Every screen will change, so it serves to catch broken states, not differences.
- Each section compared side by side with the mock-up at 1360px, light and dark; also checked at 768, 1024 and 1440px, in French and English. Any deliberate difference is listed in the PR.
- `npm run check`, `npm test`, `npm run lint`, `npm run audit`, and the state before JavaScript loads.

## Left to the builder

Token names, how `Section.svelte` supports coloured bands, how the small cards reuse `ProjectMedia`, exact sizes between 768 and 1360px, and the fallback font metrics.

## Related

- PR #86 adds a project (VOD to Clips) to `projects.ts`: no conflict expected, but counts shown in the mock-ups (25 projects, 19 folded) will change.
- Once phase 2 ships, close #51.
