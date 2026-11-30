# OrderSounds Astro marketing redesign

Standalone Astro + React Three Fiber marketing redesign.

Standing brief: read `docs/DESK_PRODUCT_AND_HOMEPAGE_BASELINE.md` before further homepage changes. It preserves the original Manager proposition, the human service offer, capability breadth and the accumulated design requirements. The current continuation remains a draft; historical pass notes do not establish final acceptance.

## Start
Read `../WORK_START_HERE.md` and `CODEX_HANDOFF.md`.

The branch is self-contained. Required binary/reference assets are in:
`hero-assets-repo-ready.zip`

The two source-of-truth reference images inside that archive are authoritative.

Target stack:
- Astro
- React island
- React Three Fiber / Three.js
- GSAP
- Playwright visual QA

The existing OrderSounds site outside `astro-redesign/` must remain untouched while this standalone build is being proven.

## Current implementation

Run `npm ci`, then `npm run dev` or `npm run build`. The local PostCSS config isolates Astro from the parent site's Tailwind config.

The user clarified the visual implementation after the original handoff. The full-page poster was removed. The empty studio environment asset supplies the background lighting and floor, while Astro provides real HTML copy, navigation and links. Three.js provides the separate paper sleeve, vinyl, center label, material relief and shadows. The front mark and operational copy on the back are HTML attached to the turning sleeve via Drei Html. The mark uses the actual OrderSounds asset from the existing site's `Logo` component.

The sleeve turns once through 180 degrees while the vinyl remains stationary behind it. Its back has a separate diffraction shader, with the spectral highlight moving during the turn. “Desk handles the other side.” starts as the front subtitle and becomes the back headline in the same DOM element. “Make the music.” leaves through line masks; “The work that keeps your career moving.” follows the turn. Front copy has a restrained page-entry animation. The back sleeve has five live HTML rows: releases, marketing, business, opportunities, and next move. After a two-second hold, only the last row changes once to a concrete next move. Rendering idles at the final frame. The reduced-motion mode starts on the front and permits a manual state change.

For deterministic local visual QA, use development-only `?heroTime=0`, `?heroTime=3.15`, and `?heroTime=8`, or call `window.__deskHero.seek(seconds)`. Set `PUBLIC_DESK_URL` for the deployed Desk entry route; the default is `https://desk.ordersounds.com/`.

Current visual limitations: the procedural vinyl reflection and simple 3D sleeve edge still differ from the approved photographic reference. Do not claim a measured 99% or 100% match. The WebGL client bundle is about 275 kB gzip and the two sleeve textures total about 200 kB.

## Homepage continuation

The first three chapters are followed by `WorkExample`, `ServiceIndex`, `SharedWork`, and `HomepageClose`. `HomepageFooter` renders outside the main landmark. The continuation uses static Astro HTML, `src/styles/homepage.css`, and native progressive motion in `ContinuationMotion`. No dependencies were added.

The Manager demonstration shows three distinct artist situations: choosing the next release, filming a meaningful creative idea with limited resources, and preparing a professional press handoff. Each has a short artist question, a concise Manager response and immediately visible work. Three separate Astro artifact components keep release, creative and press content independent. This is authored fictional demonstration material, not client transcripts or a live app connection. Without JavaScript all three examples are available in sequence. Native one-time entrances and pointer-triggered artifact transitions respect reduced motion; keyboard selection is immediate. A shared desktop grid reserves the working surface across selections.

Desk is the original software operating manager. OrderSounds offers agreed human management through Desk. The two paths are shown together without presenting services as the replacement product. The photograph and filming frames depict fictional musicians, not customers or testimonials. The contact-sheet WebP is 1536×1024 and 97,848 bytes; the new original release-art diptych is 1774×887 and 90,360 bytes. Images load lazily with explicit dimensions.

See `docs/2026-11-30-buyer-view-change-map.md` for the current implementation and QA, and the standing baseline for research from Desk PRs25–44 and actual product code.

Set `PUBLIC_SITE_URL` to override the canonical and social URL (default `https://ordersounds.com/`). The page uses the existing sleeve image for its social preview. Contact links use the published `hello@ordersounds.com` address.

See `docs/homepage-completion.md` for design decisions and QA results. This implementation is prepared for review and has not been deployed to the live domain.
