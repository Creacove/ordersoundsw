# Homepage continuation · 29 November 2026

## Design and content decisions

Preserve the approved three-chapter opening. Continue from its next-move promise into evidence of the work, breadth of support, human responsibility, and a clear start. The audience is independent artists and the people helping them run their careers.

Use the existing ivory, peach, mauve and Inter foundation. Change composition after the cinematic opening: a wide product demonstration, an editorial service index, a shared-responsibility section, then FAQs and a closing invitation. Keep text legible without motion and avoid adding another full-screen sticky chapter.

Content is grounded in the Desk repository's November artist-service operating plan, agency-plan contract, managed delivery design, and Campaigns product handoff. Show release planning, content direction, qualified playlist/press research, creator coordination, rights organisation and delivery tracking. Do not promise placements, streams, viral outcomes, unlimited human work, or bundled external spending. Keep client identities, budgets, results and private documents off the public page. Product illustrations are explicitly labelled examples.

The recommended direction combines product proof and a concrete service offer. A pure feature catalogue would repeat the opening's breadth without proving the working experience. A case-study-led page would require approved public results and client consent that are not available here.

## Implementation plan

- [x] Establish production build and capture the existing opening.
- [x] Replace the temporary next-act ending with focused Astro components: WorkExample, ServiceIndex, SharedWork, and HomepageClose.
- [x] Add scoped shared styles and a small progressively enhanced service selector. All service content remains readable without JavaScript.
- [x] Connect CTAs to the existing configurable Desk URL and the published contact email. Avoid introducing unsupported pricing or turnaround promises.
- [x] Verify desktop, tablet, phone, keyboard interaction, reduced motion, no-JavaScript content, asset loading and overflow. Run the production build and record outcomes.

Only astro-redesign files are in scope. Worktree branch: codex/homepage-completion, based on 02d62be. User delegated design decisions and execution; no additional design approval gate is needed.

## Verification

- `npm run build`: passes. The existing HeroScene chunk remains 910.88 kB / 247.55 kB gzip and emits Vite's size warning. The continuation adds no client bundle chunk.
- `npm ci --dry-run --ignore-scripts --no-audit --no-fund`: passes after repairing missing peer packages in the lockfile. No dependency versions in package.json were changed.
- `git diff --check`: passes.
- Chromium layouts checked at 320, 390, 768, 1024 and 1536 CSS pixels: no page horizontal overflow. Full desktop section screenshots and phone/tablet captures were visually reviewed. The rotated disclosure plus extends a few pixels within its section; text itself is not clipped.
- Production preview: HTTP 200, no page errors, no broken loaded images, one main landmark, one H1, footer outside main, expected canonical URL.
- Keyboard: Enter opens a service and synchronises its file illustration; Enter opens a FAQ. Native details controls retain keyboard and screen-reader semantics.
- No-JavaScript and reduced-motion contexts at 390×844: services open, service copy is readable, all five FAQs exist, no horizontal overflow. No-JavaScript presentation hides the unsynchronised file illustration.
- Body/caption contrast spot check against inherited solid surfaces: initial failures were corrected; tested paragraph, service summary, role heading, kicker and footer-link selectors now meet 4.5:1. This is a targeted check, not a claim of full WCAG certification.
- Hero, SectionTwo, SectionThree, their scripts, textures and journey styles are byte-for-byte unchanged from the base branch. No photographic parity reassessment is claimed for that pre-existing work.

Review screenshots are in the sibling `homepage-review/` output folder, outside the repository. The production preview runs on port 4322. This work is not a live deployment. Browser coverage is Chromium; physical-device and Safari/Firefox checks were not performed.
