# Production consistency and buyer review

Date: 2 December 2026. Scope: 11 public marketing pages, the 404 page, navigation directory, shared footer and all three manager demonstrations. No new pages, checkout behavior or service promises.

## Professional approach

The underlying jobs are reliable recognition, clear buying decisions and an inspectable product experience. A professional pass starts by measuring repeated surfaces and walking the whole interaction before changing styling. It distinguishes a repeated brand defect from a deliberate difference between an app excerpt, a physical sleeve and website navigation. It also checks whether copy tells a buyer what they can do, receive and expect next.

Raw inputs used:

- Live rendered pages and computed geometry, not just screenshots from an earlier pass. Mobile full-page captures were taken for every public page, followed by separate top/footer comparisons.
- Actual Astro shared layouts, navigation, footer, demo CSS and tour scripts. Four independently styled website wordmarks caused the identity drift.
- Desk's actual managed-task tests and MissionTaskSheet source: assigned responsibility, evidence/materials, review, next action and completion. These ground the demonstration; they do not establish that every service is included in every plan.
- Current competitors' official home/product/help pages linked below. Their claims are observations of marketing, not independently verified delivery or results.
- Standing Desk baseline, original approved artwork and accumulated user requirements. Existing research supplied orientation; fresh source inspection determined this pass's findings.

Methods/tools: DOM and computed-style inventory; bounding-box assertions; screenshots and contact sheets; a task-based mobile/desktop browser walkthrough; axe WCAG A/AA checks; keyboard/reduced-motion/no-JS checks; actual route/canonical audits; production build and search-policy tests. No dependency, framework or new animation library was introduced.

## Confirmed findings and changes

| Priority | Source | Evidence / change |
| --- | --- | --- |
| Medium | Hero, SiteNavigation, PrimaryNavigation, HomepageFooter | Mobile website lettering was 14/24/22/36px respectively; marks were 30-37px. All now use Brand.astro: 32px mark, 17px Inter at weight550, 10px gap and a 44px link target. Product UI and sleeve printing keep their intentional physical scale. |
| Medium | global.css, marketing-pages.css, navigation.css | Homepage and secondary headers had different gutters/top offsets/heights. Shared 96px desktop and 84px mobile header alignment; the menu uses the same mobile brand/gutter. Original sleeve/camera art remains intact. |
| Medium | desk-demo.css | Mobile stage had a clamped 510-610px height with overflow-y:auto and containment. It now grows in normal document flow; no internal scroll viewport or blank reserved work area. The reply and its attached work stay connected. |
| Medium | deskDemo.ts, exampleTour.ts | Visibility depended on the whole changing sample. Both reveal and automatic tour now observe the stable scenario index. Automatic switching stops while the reader scrolls into expanded work; interactions still pause the tour. |
| Medium | deskDemo.ts | Fixed-viewport focus assumptions no longer fit the expanding mobile page. Task opening brings the local task/back controls into view; returning/closing restores the originating control. Desktop full-width-to-split reveal remains. |
| Low | homepage.css | Three narrow footer columns forced long destinations to wrap repeatedly on phones. Two primary columns and a separate legal row give the same links enough room, consistently across pages. |
| Low | global.css, navigation/header styles | Obsolete copies of previous navigation/wordmark CSS could reintroduce drift. Removed those conflicting rules and normalized shared keyboard focus feedback. |
| High | PrimaryNavigation.astro, navigation.css | The no-JavaScript mobile navigation expanded by default and covered the hero. Replaced it with a native details/summary fallback, with the same compact trigger, keyboard operation and reachable links. JavaScript navigation is unchanged. |
| Medium | HomepageClose, pricing.astro | Introductory wording could blur direct software access and separately agreed human work. FAQ and pricing introduction now state the distinction plainly. No invented prices or bundled service promises. |
| Low | product.astro, services.astro | Replaced abstract phrasing with an actionable starting point and visible work/review/responsibility. Services no longer describes tasks as 'owned actions'. |
| Low | contact.astro, creators.astro | Shortened redundant navigation/intake language. Email handoff still explicitly requires review/send; nothing falsely claims submission. Contact uses the shared support-address configuration. Marketplace was verified in a real browser (200, working storefront) and retained; an earlier nonbrowser403 was insufficient evidence to remove access. |

## Current competitor evidence

Six related/adjacent offers were inspected. This is a focused comparison of the closest buying alternatives, not an exhaustive census of every music business. Venice and Comanager are related offers.

| Primary material | Observed pattern | Decision for OrderSounds |
| --- | --- | --- |
| [Comanager homepage and plans](https://comanager.com/) | Names concrete prepared outputs and offers an inspectable example. Its public page also uses founder/industry endorsements and outreach claims. | Keep the three distinct real-looking work examples. Explain what happens to the work after the answer. Do not borrow its credentials or imply Desk has identical outreach behavior. |
| [un:hurd platform](https://www.unhurdmusic.com/platform), [campaign documentation](https://intercom.help/unhurd/en/articles/16307825-what-is-the-campaigns-tab) | Organizes capabilities around artist jobs and shows the record of active/completed work, with specific reporting fields. | Make direction, materials, next responsibility and review easy to see. This supports clearer existing process copy, not a claim that Desk has every competitor's reporting integration. |
| [Venice homepage](https://www.venicemusic.co/) | Makes distribution, development resources, plan commitment and responsible leadership visible. | Preserve clear entry routes and accurate founder identity. Distribution is not a new Desk promise. Public proof and verifiable buying details matter more than additional slogans. |
| [Groover homepage and FAQ](https://groover.co/en/) | Gives a concrete first action, process, response conditions and artist stories. | Tell visitors how to begin and what they'll receive. Audience response and coverage remain uncertain; no competing guarantee was imported. |
| [SubmitHub homepage](https://www.submithub.com/) | Separates managed packages, self-directed submissions and creator hiring; links point to the relevant mode of work. | Clarify the existing distinction between Desk, human services and Campaigns at existing decision points. No new offer grid or duplicate campaign pricing. |
| [Horus Artist & Label Services](https://www.horusmusic.global/artist-and-label-services/) | Shows who the service suits, engagement steps and the person responsible. Distribution/royalty terms belong to its own offer. | Retain agreed scope, fees and artist approvals; make the actual work/review handoff concrete. Do not import its rights/royalty/contract terms. |

### What is still missing, and why it was not fabricated

The strongest remaining commercial proof would be an approved real engagement: original brief, selected work, responsible person, review and a substantiated outcome. The current fictional examples cannot be relabeled as clients or testimonials. Private client material needs approved publishable excerpts before becoming marketing proof. The same applies to team portraits, credentials and quantitative results.

Prices, plan limits and service availability need a maintained operational source. This pass keeps the current prices at the actual Desk/Campaigns destinations and explains that separation. It does not invent a local plan table, response-time guarantee or trial offer to match a competitor.

## External evidence and limits

Acceptance comes from repeatable browser assertions and actual HTTP/build results, not our taste alone. All page headers/footers must share measured brand properties; mobile work must be reachable through document scrolling with zero nested auto/scroll containers; the desktop initial state must use the full conversation width; examples must remain stable when their index leaves view. Focus, reduced motion and no-JS remain separate checks.

Before changes, axe reported zero automated WCAG A/AA violations across the 11 public pages. This does not establish comprehensive accessibility or conversion effectiveness. Final verification and release IDs are recorded below after executing the changed build. Physical Safari, assistive-technology sessions, real buyer comprehension tests and conversion measurements are not claimed.

The previously recorded dependency audit and WebGL performance limits remain open. This visual/content pass is not a security clearance or a new performance benchmark.

## Final verification and release: 3 December 2026

- Production build passed: 12 HTML pages, 11 sitemap URLs, zero SEO gate failures. Search tests: 20 passed, zero failed.
- 48 page/viewport checks: all 12 routes at widths320,390,768,1536. Every visible website brand measured140.828px wide with a32px mark,17px lettering, weight550 and10px gap. Header heights were84/96px. Zero horizontal overflow or page exceptions. Top/footer screenshots were inspected together.
- Final axe WCAG A/AA scan: zero automated violations on all12 routes and the open navigation directory. This is automated coverage, not certification.
- Mobile release example expanded from467px to1138px in the local browser with overflow:visible and no nested scroll region. All three examples, task opening/return, assignment, approval receipt and closing passed. A7.3-second reading check below the scenario index did not change examples. Keyboard/reduced-motion paths and320px expansion passed. Desktop conversation narrowed from1117px to514px after reveal, with no reserved hidden work column initially.
- No-JavaScript at320px: header84px, no horizontal overflow, native fallback opened/closed and the hero remained legible. An interrupted scan produced ERR_NETWORK_IO_SUSPENDED after the host suspended; the complete scan was rerun successfully. A native summary locator was corrected in the test; no fake button role was added to the component.
- Draft release `6b110738a835bb7e88d592a3`: all207 deployed URL checks passed, including exact HTML hashes and noindex on the draft. Mobile browser check: revealed work, no inner scrollbars, no script exceptions/failed resources. The prior release stayed published until the explicit switch.
- Published at `2026-12-03T06:11:08.885Z` on the existing ordersounds Netlify project. Release is locked. Previous release `6b0fb9f01a84183cfdb16a13` is retained for rollback. Previous hashed/static assets are retained for cached HTML compatibility.
- Live `npm run seo:http -- https://ordersounds.com/`: zero failures. All11 public routes returned200 with correct canonicals and no indexing block; sitemap, redirects,404, HTTPS and crawler-string checks passed.
- All207 public deployment URLs returned200 after retrying one transient CSS request timeout. The published Netlify file manifest matches every supplied digest after case normalization (Netlify normalizes file paths). Native no-JavaScript menu keyboard Enter opened and closed the fallback on the live site.
- Fresh live desktop/mobile browser checks: shared17px/32px brand, normal mobile document growth, correct desktop split, no overflow, no script exceptions or failed requests. Open menu and work screenshots were inspected. The live mobile sample had no nested scroll containers.

Rollback: authenticated `POST https://api.netlify.com/api/v1/deploys/6b0fb9f01a84183cfdb16a13/lock`, then verify published deploy ID and public responses. The original pre-Astro deployment is also retained; see the historical primary-domain migration record. Do not unlock the obsolete Git integration.

Evidence: ignored `astro-redesign/output/playwright/` and sibling `homepage-review/consistency-release-2026-12-03/`. The latter includes private Netlify settings backups and must not be published.

Verdict: the defined consistency and mobile-flow changes pass their release checks. External buyer testing, publishable client proof, physical Safari, dependency hardening and the previously recorded performance target remain distinct outstanding work.
