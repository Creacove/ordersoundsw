# Manager handoff and navigation revision

Date:2December2026. Only astro-redesign is changed.

## Intent and preserved work

The user explicitly corrected the first implementation: hiding an already-reserved right column was wrong. The conversation must occupy the available full width, then narrow when its work arrives. Preserve all three questions/deliverables, approvals/assignment behavior, software-versus-human truth, approved first three sections and existing search infrastructure.

## Motion timeline

| Element | Role | Start | Duration | Behavior |
|---|---|---|---|---|
| Manager reply | Lead | Selected example |220ms|Single small opacity/rise entrance; no per-word timers|
| Attachment | Source |2000ms|160ms|One restrained press response|
| Conversation/work tracks | Spatial relationship |2000ms|300ms|Desktop full-width track becomes46%/54%; work enters from attachment side|
| Work pane | Lead |2000ms|300ms|Opacity and short translation; mobile opens directly under attachment|
| Tab progress | State |0ms|6000/7000/7000ms|Scale-only progress, then next example|

The app window maintains its outer height. On mobile, the conversation never becomes a narrow column; attached work joins the same vertically scrolling viewport. No empty work slot is reserved. Desktop's finite grid-width transition intentionally performs local layout to satisfy the requested physical contraction; it is bounded inside a fixed-height contained window, rather than driven by per-frame JavaScript. Other entrance movement uses WAAPI transform/opacity. No dependencies or images added. Manual mobile height animation and word-level color animation were removed. Demo JS shrank from9.45KBraw to roughly8KB before final build measurement.

Keyboard/reduced motion skip delay/movement; automatic rotation is off under reduced motion. Manual interaction pauses rotation, no synthetic cursor/click event or approval occurs, no automatic focus movement or live announcement. Source Open work remains immediately usable. Pending work reveal cancels when offscreen/backgrounded or interrupted. One icon control remains to pause/resume automatic content; Reset and text Play/Pause tooling are removed.

## Navigation

One shared PrimaryNavigation supplies desktop links and a native full-viewport mobile dialog. Main routes are Desk, Work with us and Campaigns; supporting destinations stay secondary. Warm ivory, existing Inter and restrained plum preserve the site identity. No new UI framework. Sources and decisions are in2026-12-02-navigation-refinement.md.

## Verification record

-320×568,390×844,768×1024menu: no horizontal overflow; keyboard open focuses Close, Escape restores trigger/body scrolling, resize to desktop dismisses; short screen scrolls its directory.
-Desktop1536×864: initial conversation1105px, work0px; resolved conversation508px/work597px. Outer app thread remains700px. This checks actual browser geometry, not an assumed hidden column.
-Mobile390×844: app viewport remains584px before/after reveal; work joins its source attachment and scrolls inside it. No page-width overflow.
-Initial/manual tab checks at320,390,1536: work initially closed, then opens after2seconds; manual selection remains selected past7seconds with rotation paused. No reset control remains.
-Automatic desktop sequence observed: release closed → release open → creative closed at6seconds → creative open. More timing/interaction/accessibility checks follow on built output below.

No physical Safari/device or universally smooth-frame claim is made. Initial diagnostic rAF observations ran while a build occupied the same host and included long gaps; they are not a valid isolated animation benchmark. The source uses a bounded local width transition and no per-frame JS layout loop; performance must still be judged on representative devices.


## Final built-output verification

`npm run build` passed with zero search-gate failures;20search/workflow tests passed. The built demo module is7.33KBraw/2.43KBgzip, reduced from9.45KBraw/2.99KBgzip before this pass; no animation dependency was added. Mobile creative-work state and the open navigation dialog each passed axe WCAG2A/AA/2.1AA with zero violations under both normal and reduced motion. Keyboard selection opens work immediately; no page exceptions were observed. A highlighted-attachment contrast regression was found and corrected before this pass.

After the build finished, a production-output desktop rAF sample spanning the reveal recorded60frames, median16.7ms,p9517.2ms,max18.1ms, with the outer window bottom unchanged. This is one local unthrottled observation, not proof of performance on every phone or an improvement to whole-homepage Core Web Vitals. The approved WebGL opening's existing bundle warning remains.


## Preview deployment

Netlify deploy6b0fb626ffb0466eb66fd8b2reached ready at https://ordersounds-hero-preview.netlify.app/. The public browser confirms the conversation starts1105pxwide/work0px, then becomes508px/597px while the700pxwindow height remains stable. Mobile navigation opens its new directory; no page exceptions; Reset count0. No-JS320px fallback navigation and work remain visible without overflow. The task inspector/back action and explicit sample approval were exercised; the receipt correctly states nothing was sent.
