# OrderSounds Astro marketing redesign

Standalone Astro + React Three Fiber hero for the new OrderSounds marketing site.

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

The first three chapters are followed by `WorkExample`, `ServiceIndex`, `SharedWork`, and `HomepageClose`. `HomepageFooter` renders outside the main landmark through a layout slot. The continuation uses static Astro HTML and `src/styles/homepage.css`. The only new JavaScript selects one of three example working-session panels. Without JavaScript, all three panels are readable in sequence. Services and FAQs use native details disclosures. The closing record button has pointer hover feedback and respects reduced motion. There are no new dependencies, render loops, or animation libraries.

The app preview demonstrates three contextual conversations: a release decision, creative direction within filming constraints, and developing interest around a chorus. Each artist question receives a Desk response and an expandable piece of work. These are authored demonstrations, not client transcripts or a live product connection. Services reflect the November Desk operating plans; human work and outside purchases are subject to an agreed scope. Pricing and outcomes are not invented. The musician image is generated fictional editorial imagery, not a customer testimonial. The optimized 1536×1024 WebP is 226,664 bytes and loads lazily with explicit dimensions.

Set `PUBLIC_SITE_URL` to override the canonical and social URL (default `https://ordersounds.com/`). The page uses the existing sleeve image for its social preview. Contact links use the published `hello@ordersounds.com` address.

See `docs/homepage-completion.md` for design decisions and QA results. This implementation is prepared for review and has not been deployed to the live domain.
