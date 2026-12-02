# Campaigns integration: decision, implementation and verification

## Evidence and decision

Inspected https://campaigns.ordersounds.com/ and its ?view=artists, ?view=creators and ?view=terms routes on 1 December 2026. The current artist offer is original TikTok creator posts, with preset and custom campaign options, a separate one-time purchase, sound/brief review and an approved-post workspace. It is not evidence of guaranteed audience growth. The public campaign directory currently has no open listings; do not invent active campaigns or fulfilled results.

The original meeting, attachment Pasted text.txt, approximately lines275–340 and395–475, distinguishes campaign spending from service plans and identifies creator work as a strategic business priority. Discussion of large creator communities is ambition, not proof of available network size or past delivery.

Recommended relationship: Desk is the ongoing software Manager; OrderSounds provides agreed human management/marketing/rollout work; Campaigns by OrderSounds is a prominent, directly purchasable creator-campaign offer within that wider business. A campaign can be a visitor's starting point. Do not imply campaign purchases include a Desk subscription, ongoing management, unrestricted video advertising rights or an existing shared account/integration.

Alternatives considered: a footer-only link hides a major offer; replacing Services with Campaigns erases broader management work. Use a dedicated homepage feature after the human-service introduction, plus navigation, FAQ and footer access. Link artist traffic straight to ?view=artists and creator traffic to ?view=creators. Keep the existing marketplace route separately labelled.

## Preserve / change

Preserve the approved first three sections, Manager demonstrations, broader services, existing marketplace access, warm ivory palette, shared typography and existing motion behavior. Add a campaign feature using the campaigns site's editorial listener portrait, not fictional creator posts or fake analytics. Do not repeat volatile package prices or terms in the main homepage.

## Implementation plan

1. Add centralized campaign origin/artist/creator URLs to site.ts; include Campaigns in both navigation modes.
2. Add CampaignOffer.astro and scoped styling, imported after ServiceIndex. Use a clear heading, brief offer, actual campaign artwork, artist CTA, separate creator link and purchase boundary. Keep all content visible without interaction; inherit the established entrance behavior.
3. Link the service marketing scope, answer campaign-only purchase in FAQ, and give footer artist and creator routes while preserving marketplace access.
4. Update standing baseline, site template and remaining-page research so future work treats this as a present offer, rather than an unverified future creator programme.
5. Build; inspect desktop/mobile feature and surrounding transitions, narrow widths, mobile navigation, reduced motion and actual destination content. Do not purchase, submit an application or claim backend fulfillment was tested.

## Verification

- npm run build passed, exit0. Existing911KB WebGL chunk warning unchanged; no new runtime library or animation loop was added.
- Desktop1536, tablet768 and mobile390 screenshots inspected, including the services→campaign offer→artist photograph transition. The initial desktop screenshot preceded lazy image decoding; the final capture explicitly awaited image.decode() and contains the artwork.
- Widths320/390/768/1024/1536: no horizontal page overflow, heading overflow or desktop navigation/brand overlap.
- Mobile menu Campaigns link clicked through to the actual artist-plan destination; its expected heading rendered. Artist and creator routes stay distinct. Existing marketplace href remains https://ordersounds.com/creators/.
- No-JavaScript mobile: campaign heading and action visible and functional as native links; no overflow. Reduced-motion mode inspected; this feature adds no independent animation and inherits the site's reduced-motion-aware entrance behavior.
- No purchases, applications or account creation performed. Actual campaign fulfillment, shared account integration, creator capacity, physical-device Safari and buyer comprehension are not certified by these checks.
