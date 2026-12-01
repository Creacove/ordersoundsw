# Continuous opening choreography

Preserve: exact hero copy and autonomous front/back sleeve turn, bright ivory photographic assets, existing work papers and band, signals and next action. Replace: independently playing timers, sticky headings stacked in page flow, dynamic artwork offsets and opacity patches.

## Scroll score
Scroll distances are viewport heights, relative to the top of each chapter. Motion scrubs directly: stopping stops the state; reversing retraces it.

| Lead/support | Starts | Finishes | Relationship |
|---|---|---|---|
| Sleeve return to front | Hero scroll 18% | Hero scroll 52% | Before papers expand |
| Sleeve → expanded work → gathered stack | Work top 55% below viewport top | Work top 55% above viewport top | One continuous physical lead |
| Work heading mask enters | Work top 55% below top | Work top 35% below top | Reads during expansion |
| Work heading mask exits | Signals top 65% below top | Signals top 45% below top | Clears before next headline |
| Signals heading mask enters | Signals top 40% below top | Signals top 20% below top | Bound stack carries handoff |
| Stack unbinds → signals → recommendation → action | Signals top 30% below top | Signals top 85% above top | Decision follows evidence |

Headline containers share one viewport reading position. They never stack in the document during the performance. Individual lines remain still; the containing mask controls the handoff. Backgrounds dissolve rather than form a hard line through typography. Lower homepage navigation/content remain unchanged.

## QA targets
Inspect in both directions, including interrupted scrolls, 320/390/768/1536 widths, deep entry and reduced motion. Compare physical node transforms and opacity at identical scroll positions reached from opposite directions. Inspect band/stack alignment at the handoff and completed action before leaving the rail.

## Verification results
- npm run build passed; existing HeroScene bundle warning remains (912 kB raw / 248 kB gzip).
- Screen captures reviewed at 320, 390, 768, 1536 widths; no horizontal overflow. Mobile paper spread adjusted to retain its outer assets.
- At scroll positions 300, 700, 1400, 2200, 2750 in the 390 by 844 viewport, forward and reverse samples have identical sleeve angle, normalized transform matrices, opacity and masks. This includes the partial sleeve return at 300.
- Reduced motion: one active headline and static work/signals composition, without text mask or scrub movement. Verified built output on port 4322.
- Hero initial front/back timing remains unchanged. Its return for the work handoff follows scroll progress and restores the captured hero state on reversal.
- The shared reading plane replaces adjacent scrolling headings; their visibility intervals do not overlap.

## Publication
Source 658dfb8 published to the existing ordersounds-hero-preview Netlify site, deploy 6b0ece5b7cdb64d713563963 (1 December 2026). Public URL verified to serve final SectionTwo DYTe5JAC and HeroScene DNnbS-o3 assets. At the partial action reveal, the title is already part of the card; the outgoing heading is fully masked and the incoming heading is visible. No horizontal overflow. A public forward/reverse scroll sweep reported no browser runtime errors.
