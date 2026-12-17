# Review guide: visual redesign "Grenat", desktop (#51)

Spec: `docs/superpowers/specs/2026-12-17-visual-redesign-design.md`. Mock-ups: `docs/superpowers/designs/2026-12-17-grenat/`.

## What changed

- **Look:** burgundy and pale pink, Zilla Slab titles, Source Sans 3 text, 6 and 8px corners, no offset shadows, no pills.
- **Order:** hero, facts, projects, about, experience, education, hackathons, skills, contact.
- **Hero:** portrait in an arch; the name and the CV button left the desktop nav.
- **Projects:** two columns, the one-sentence text on every card, pictures on the "other projects" too.
- **Education:** one card per school, with the new 42 certificate.
- **Hackathons:** photo of the giant cheque, full event names.
- Share images, favicon and browser bar colour follow.

## What to look at

1. `/fr/` and `/en/` on a computer, light and dark.
2. Both photos: they are public as soon as the branch is pushed.
3. The 42 certificate button opens the Credly page.
4. On a phone: same layout as before, in the new look. Its redesign is phase 2.

## Differences from the mock-ups, on purpose

| Where | Site | Why |
|---|---|---|
| Wording | Role, facts, project titles and job points as in the data files | The data files win; edit them to change the texts |
| Hackathon results on cards | One tag per placement, with its trophy or medal | The icons were liked; the mock-up had text only |
| Unfold button | Above the unfolded projects, with an "Other projects" title | They open under the button instead of pushing it away |
| Harvard card | New line "Harvard's introductory computer science course" | It was in the mock-up; now in the data |
| Skills | Keeps the line "My core: backend, systems and tooling" | It was already on the site |
| Pale logos (C on pink, JavaScript on white) | Drawn in the text colour | They are too faint on a light ground |
| Nav | 72px high and fixed (84px, not fixed, in the mock-up) | It takes less of the screen while scrolling |
| Footer | Keeps the name and year | It was already on the site |

## Also worth knowing

- Dates are written in full, as in the mock-up: "July 2025 to January 2026".
- `description` stays in `projects.ts` but no longer shows.
- "Other projects" show a video's poster and never play it.
- Colours live in `src/app.css`; `theme-tokens.spec.ts` checks the contrast of every text pair.
- The portrait comes from a 560px wide screenshot: a better source would look sharper on high-density screens (#50).
