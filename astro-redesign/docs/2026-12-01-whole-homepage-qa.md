# Whole-homepage design QA — 1 December 2026

## Scope and decision
Review the complete Astro homepage as one customer journey, using the standing product baseline, actual Desk conversation/task source, current legacy-site destinations, browser viewport captures and independent design critique. Source and browser evidence take priority over stitched screenshots, which omit sticky object layers and can miss lazy photographs.

Preserve: bright ivory physical opening; scroll-driven sleeve/work/signals story; three distinct app demonstrations and connected mobile attachment; stepped musician photograph; existing service scope and approval boundaries.
Replace/refine: top navigation without a human-service route; implicit AI identity; fictional human review without visible sample context; undersized footer links; duplicate top anchor; menu dismissal/focus and generic reveal timing. No new homepage sections or feature claims.

## Proposed implementation
- Add Our team to both menus and the footer, linked to the existing service section.
- Identify the AI Manager beside the app demonstration in one sentence, preserving the compact conversations.
- Make sample context visible on the human review card. Simplify service introduction around responsibilities and approvals.
- Increase footer type and touch targets, retain the three clear link groups and verified destinations.
- Resolve duplicate IDs, cover summary/select focus, dismiss the mobile menu on outside pointer interaction, and avoid hidden menu focus after anchor navigation.
- Use a shorter shared entrance with readable initial opacity. Preserve the app interaction choreography and physical opening.

Verification and final findings follow after implementation.

## Findings resolved

| Severity | Domain | Location | Before | After | Why |
| --- | --- | --- | --- | --- | --- |
| HIGH | Accessibility / color | global.css; HeroScene.jsx; SectionTwo/Three; homepage.css | Small text under 4.5:1, including footer copy at 4.27:1 and opening support at about 3.19:1 | Darker text on the existing ivory surfaces | Makes essential supporting text readable without changing artwork |
| HIGH | Accessibility | SectionThree.astro; index.astro | No-JS signals left inert and artwork had only data-src | Semantic content available, real lazy src, intentional static scene | The story remains readable without scripting |
| MEDIUM | Writing | WorkExample.astro; ServiceIndex.astro | Software/human distinction deferred to FAQ | AI manager identified before sample; human delivery and approvals stated beside service offer | Visitors can understand both ways of working |
| MEDIUM | Layout / UI | Hero.astro; HomepageFooter.astro | Human-service section absent from navigation | Our team local link in both menus and footer | Provides a direct path to the human offer |
| MEDIUM | Typography / UI | homepage.css | Footer links 12px mobile, copyright 10px; links 40px tall | Links 14px, metadata 12px, targets 44px; 2 columns at narrow width | Easier scanning and touch use |
| MEDIUM | Writing | ServiceIndex.astro | Fictional human review appeared without visible sample context | Sample review label | Avoids implying actual client evidence |
| MEDIUM | Accessibility / UI | Hero.astro | Duplicate top ID; menu could leave focus in closed content | One top ID; local destination receives focus; Escape and outside tap close menu | Reliable keyboard and pointer navigation |
| MEDIUM | Color / UI | ContinuationMotion.astro; deskDemo.ts | Readable content faded toward transparency during entry | Transform-only entrances; readable purple-to-ink word progression | Motion supports reading instead of obscuring it |
| MEDIUM | Content | BaseLayout.astro | Social image pointed at a file absent from main domain | Asset URL uses the actual redesign host, configurable via PUBLIC_ASSET_URL | Shared link image resolves during preview hosting |

## Coverage

| Domain | Evidence inspected | Result |
| --- | --- | --- |
| Accessibility | Native menus, details, sample work/task/approval, DOM IDs, axe WCAG A/AA, no-JS and reduced motion | Fixes above; automated sampled states clear |
| Layout | Viewport captures from 320 to 1536, opening scroll/reversal, app attachment and stepped photo | No horizontal overflow in checked widths |
| Writing | Product baseline, actual Desk source research, all visible copy, legacy contact page | Product identity and fictional sample boundaries clarified |
| Typography | Headings, nav, footer, app text at mobile/desktop | Small navigation/footer type enlarged; hierarchy preserved |
| Color | Actual foreground/background ratios and axe browser results | Supporting-text corrections; art direction retained |
| UI | Menu, CTA routes, conversation selection, task owner, approval, reset | Flows retained; native focus and targets improved |

## Verification

- `npm run build`: passes; existing 911KB WebGL chunk warning remains (247.77KB gzip).
- `git diff --check`: passes.
- Browser viewport widths 320, 390, 768, 1024, 1536: no horizontal overflow at demo, service, photo or footer; no duplicate IDs.
- axe-core 4.10.3 WCAG2 A/AA and WCAG2.1 AA: no violations in inspected desktop hero/demo/service/photo/FAQ/footer states and mobile opening scroll states. This is automated evidence, not an accessibility certification.
- Mobile all three samples: open attached work, inspect task, change owner, return to work, approve/select and reset; no overflow and work stays in attachment.
- Mobile menu: local anchor closes menu and focuses destination; Escape closes and returns focus to summary.
- Reduced motion: zero running animations in inspected sample state; no overflow.
- No JavaScript: signals content is not inert, action image loads at 1448px; static composition screenshot inspected.
- Scroll reversal at y=1200/2400/3000 and back restores matching choreography progress and copy states. Browser brought to foreground to avoid background animation throttling skewing timing samples.
- Legacy contact route checked in real browser; it offers existing mailto inquiry links. Product/team/pricing and legal/company routes resolve; social artwork checked separately because main-domain asset returned an error.
- Independent design reviewer approved scoped diff and screenshots with no blockers.

## Limits

No real-device Safari test or fresh artist comprehension/conversion study was run. This pass does not establish near-photographic parity against original JPEGs, which were not present as loose files in this checkout. The hero geometry, timing and sleeve registration were preserved. Paper's weekly tool quota remains exhausted; this pass used the existing Paper direction plus actual browser QA.

## Verdict

Approve the scoped changes based on the coverage above. The existing WebGL bundle size and real-device/user validation remain follow-up work, not evidence claimed as complete here.
