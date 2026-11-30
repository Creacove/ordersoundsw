# Full homepage QA — 30 November 2026

## Scope and preservation
User requested a full visual and functional pass, including the first three chapters. Preserve the bright ivory sleeve direction, original Manager + managed service positioning, three distinct artist problems, and exact hero messages. Changes stay inside astro-redesign.

## Changes
- Remove the visible skip prompt; add desktop navigation and a keyboard accessible mobile disclosure menu.
- Retain useful former-site routes: product, how it works, teams, pricing, about, contact, creators, privacy, terms, refunds. No unsupported pricing copied into the redesign.
- Center mobile back headline/support without translate-based horizontal positioning.
- Remove the scroll copy mask. Shorten excess chapter distance, hold mobile headlines during the handoff, clear outgoing artwork before incoming copy, and start the mobile signals performance earlier.
- Disable browser scroll anchoring: animated papers were causing unexpected scroll position changes during QA.
- Replace flat example selectors with physical file tabs using the page paper palette.
- Add one context/continuity section: the manager remembers the artist, music and prior decisions.
- Restore the large musician photograph with stepped ivory typography. Keep the photograph above the mobile stacking background.
- Rebuild the footer with real navigation and legal destinations. Use the verified Contact page for team inquiries.

## Verification
- Build passes. Existing HeroScene chunk size warning remains (911 kB raw / 248 kB gzip).
- Browser checks at 320, 390, 768, 1024 and 1536: no horizontal page overflow, one continuity section.
- Mobile menu opens; Escape closes it. Existing tabs preserve accessible selected states and keyboard handling.
- Forward mobile scroll screenshots at 1000, 1200, 1450, 1750; desktop at 900, 1500, 1900. Scroll anchoring fix verified against requested scroll positions.
- Desktop and mobile visual checks of app examples, continuity section, stepped photo and footer.
- Evidence screenshots saved in sibling homepage-review directory; not shipped with the application.

## Limitations
This pass improves composition and reading continuity. It does not claim photographic hero parity or create replacement designs for the linked former-site pages. They remain existing destinations.

## Publication
- Source: f80b060, pushed to codex/homepage-completion.
- Existing Netlify site updated: https://ordersounds-hero-preview.netlify.app/
- Deploy 6b0d258fa42597279ab04ae7: ready, published 2026-11-30 07:28 UTC.
- Public URL checked: new context section, mobile menu, ten footer destinations, no skip prompt, no horizontal overflow, and no broken loaded images.
