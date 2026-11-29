# Homepage continuation · second art direction

29 November 2026 · branch codex/homepage-completion · draft PR 10

## Direction

The first pass relied on repeated eyebrows, modest split layouts, a fabricated dashboard illustration and paper cards. User feedback required a more distinctive continuation. The replacement uses typographic scale, fewer framing devices, an interactive working-session demonstration, a human photographic interlude, and a closing record-shaped action. The existing three opening chapters remain unchanged.

The conceptual lens is PORTO ROCHA's integrated brand/digital/motion approach: https://www.portorocha.com/about. This is a design principle reference, not a copied layout or an endorsement. The warm ivory, existing Inter face, actual logo and purple accent remain the OrderSounds foundation. No new font or motion dependency was introduced.

## Content and interaction

- WorkExample: three selectable working-session examples connect a creative direction to a filming brief and a later review. Buttons expose pressed state and control labelled regions. The entire example is explicitly illustrative. Without JavaScript, all panels appear in sequence.
- ServiceIndex: large native disclosures describe release, audience, campaign and broader career work. No ornamental section numbering or separate file mockup.
- SharedWork: large cut-out typography over warm studio concept imagery, with a separate mobile crop and reading order. Explains the artist, Desk and collaborator roles and offers a managed-plan conversation.
- HomepageClose and HomepageFooter: compact questions, an oversized next-chapter invitation, a record-shaped Desk action, and a large typographic brand signature.

Content is grounded in the Desk repository's November artist-service operating plan, agency-plan contract, managed delivery design and Campaigns handoff. No client identities, private records, invented outcomes, guaranteed placements or unsupported prices are published. External costs and human service scope remain explicit.

## Image provenance

`public/editorial/artist-at-work.webp` is generated fictional concept imagery, not a real client or testimonial. Generated with the built-in image tool for this design: a Black musician at an upright piano in a warm sunlit recording room, no text or logos. The page labels it Concept imagery. Original generation is retained in the task's generated_images folder; the project asset was encoded with sharp to WebP at quality 88. Dimensions: 1536×1024. File: 226,664 bytes. Lazy-loaded, asynchronous decode, explicit width/height.

## Verification of this revision

- Final npm run build: passes. Existing HeroScene warning remains at 910.88 kB / 247.55 kB gzip. The continuation adds no new client bundle chunk.
- git diff --check: passes.
- Chromium at 320, 390, 768, 1024 and 1536 CSS pixels: no page horizontal overflow or clipped continuation headlines. Desktop, phone and tablet screenshots reviewed.
- Keyboard Enter activates the working-session buttons, service disclosures and FAQs. Focus stays on the activating control. No animation delays keyboard actions.
- Production preview: HTTP 200 in standard, JavaScript-disabled and reduced-motion contexts; no page errors or broken loaded images. One session panel is visible with JavaScript; all three are visible without it. Native service disclosures work in all three contexts.
- Targeted body-text contrast check: tested paragraph, session list, summary caption and footer selectors pass their normal/large-text thresholds. This is not a full accessibility certification.
- Closing hover transforms are gated behind pointer-hover capability and no reduced-motion preference. No continuous animation or new scroll hijacking.
- Hero, SectionTwo, SectionThree, their scripts, textures and journey.css are unchanged from base 02d62be. Photographic parity of that pre-existing work is not reassessed here.

Screenshots are in the sibling homepage-review output folder. Current revision files use v2- or final- prefixes. Preview: http://127.0.0.1:4322/. No live-domain deployment. Coverage is Chromium, not Safari/Firefox or physical hardware.
