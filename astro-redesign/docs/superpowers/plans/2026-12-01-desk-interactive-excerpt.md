# Desk interactive excerpt implementation

## Problem and decision
The current editorial demonstration is indistinguishable from the marketing page. User requests an actual software excerpt, concise copy, attached work and meaningful controls. Preserve first three chapters, human delivery composition and stepped musician photograph. Replace only the Manager demo. User authorizes autonomous design and implementation; no design-approval pause is needed.

## Raw product evidence
Read-only Desk repo: src/features/manager/ManagerConversationV2.tsx (right-aligned artist bubble; Manager reply; WorkGroup attached results with Open draft), ManagerComposer.tsx (rounded composer and Send to Manager), ReleaseSuccessArtifact.tsx (review and approval; receipt); src/design-system/components.tsx (Manager office and recent conversations); src/index.css (warm40deg background, purple263deg accent).
Primary presentation references: https://www.granola.ai/ (bounded app artifact, distinct marketing type) and https://www.intercom.com/view-demos (selectable conversations inside demo). These inform structure, not a new brand palette.

## Chosen composition
A bounded light Desk window with persistent Sample session label. Three conversations in a quiet rail. Short artist bubble, Manager reply, directly attached Open work card. The preview remains visually connected and shows a useful deliverable plus action. Desktop displays chat and preview together; mobile initially shows chat and artifact card, then expands work inline. One section heading, one external Desk link. No ownership text list, long marketing reply, fake loading, typing loop or external execution.

Alternatives considered: screenshot (recognisable but cannot demonstrate decisions), standalone chat (does not show work strongly), contained interactive conversation with attached artifact (chosen).

## Files and steps
1. WorkExample.astro: replace demo markup with shell/rail/thread/card/preview. Keep three distinct strategy, creative and professional handoff cases; <=25-word questions and <=30-word replies where possible.
2. ManagerReleaseExample.astro, ManagerCreativeExample.astro, ManagerPressExample.astro: compact actual work, no duplicate explanatory copy; optional detail only for useful setup or full pitch.
3. New styles/desk-demo.css: self-contained software scale and surfaces; desktop rail+conversation+preview; intentional tablet and mobile. Retain brand type/light. Delete obsolete Manager styles from homepage.css only where safe.
4. New scripts/deskDemo.ts: independently persisted local state per scenario, open/close, sample approval and reset. Controls immediate; one short180ms view entrance, no child stagger. Keyboard/reduced motion instant. All external links go to actual Desk. No backend calls or stored user information.
5. Mobile Open work expands inline and Back to conversation returns focus. Persistent Sample session; approval receipt explicitly says sample. Use shot plan never means filmed; package approval never means sent. Reset restores all state and first scenario.
6. Test before release: scenario switch matches attached artifact; opening and closing; all three actions and receipts; revisit retained state; reset; keyboard; rapid interruption; noJS all content; reduced motion; 320/390/768/1536 overflow and screenshots; build; public deployment verification.

## Acceptance and limits
App frame visibly encloses question, reply, attached work and action. Initial mobile conversation and artifact fit approximately one viewport after window header. Each action changes the corresponding local state and announces a concise status. No contradictory actor or execution claims. Independent design critique evaluates recognition and hierarchy; no real-user comprehension/conversion certification is claimed.


## Deeper professional task — implemented brief
A senior product-marketing designer first establishes whether a visitor can distinguish marketing, conversation, created work, assignment and approval. They trace one complete unit of work instead of adding sections. The rawest material is the actual task and conversation implementation, handoff states, assignment permissions, real task briefs and artist questions. Private client data is not public copy.

Specific method: inspect ManagerConversationV2, MissionTaskSheet, DeliveryTaskEditor, TaskAssigneeControl and ReleaseSuccessArtifact; map state transitions and responsibility; reduce the excerpt to one question, one short response, attached work and an actionable review; design desktop/mobile and a task inspector in Paper; export JSX; implement semantic controls and local reversible state; browser screenshots at320/390/768/1536; keyboard, noJS, rapid interruption and reduced-motion checks. Independent designer reviews actual output. A fresh-user comprehension test and real conversion data would validate recognition and sales impact; these have not been run and must not be claimed.

Rewritten task: Build one compact interactive excerpt of Desk that visibly connects an artist’s conversation to useful prepared work and an assigned next task. Use actual conversation/task/handoff code as the source of truth. Design the interaction and responsive composition in Paper before implementation. Give three distinct management problems useful, concise outputs. Make Open work, sample approval, task inspection and reassignment work, retain state per sample and provide reset. Clearly label fictional sample state; do not imply sending, spending or completion. Preserve approved opening, product breadth and human delivery. Accept only after visual review, responsive/keyboard/motion/state tests and a passing build. Use independent critique and disclose the absence of customer testing.

Paper: https://app.paper.design/file/01M8S1H1C8EN9W8X418ZKXKMYZ . New artboards: Desk excerpt desktop, mobile conversation, task inspector. Desktop JSX exported. Paper weekly MCP limit prevented mobile/inspector exports and the final computed-style call; all three were authored and screenshot-reviewed before reaching the limit. Implementation uses authored values and browser QA; no screenshot-inferred styling.

Taskownership adaptation: completed/read-only inspection of MissionTaskSheet.tsx (task title, timing, assignee, next action, steps, deliverables/result and finished state), DeliveryTaskEditor.tsx (responsibility separate from assignee, completion expectation, review) and TaskAssigneeControl.tsx (eligible assignment, named person, no permission inference). Marketing sample shows only a named fictional assignee, actual brief, waiting state and finished criterion, with local reassignment. It does not expose a pretend task completion button for work not done.
