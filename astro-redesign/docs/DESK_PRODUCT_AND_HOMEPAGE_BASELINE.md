# Desk: product and homepage baseline

Established 30 November 2026 after code, PR and former-site research. This is the standing brief for subsequent homepage work. Later feedback adds to it unless the user explicitly changes a decision. Earlier dated pass reports are history; they cannot silently replace this baseline.

## 1. What Desk is

Desk gives an independent artist an operating manager, supported by coordinated capabilities across the work around music. The artist talks to one manager. They should not have to direct separate AI roles, reconstruct the context, invent the plan, or repeatedly ask what happens next.

The manager understands the artist and music, judges what matters, researches and prepares work, gives people executable actions, keeps track of dependencies, reviews results and adjusts the route. Conversation is an entry point into that working relationship, not the whole product. Music, Missions, Today, materials, decisions and memory support it.

OrderSounds now also provides human managed delivery through Desk. This adds people who take responsibility for agreed work. It does not erase or replace the original software manager. The website must make both useful and understandable.

### Campaigns: a present offer, added 1 December 2026

Campaigns by OrderSounds (https://campaigns.ordersounds.com/) is a major part of the business: a direct route to purchase original TikTok creator posts, separately from software access or ongoing management. The artist route is ?view=artists; creator participation is ?view=creators. The public site provides preset/custom packages, one-time purchase, brief/sound review and approved-post tracking. These are observed marketing/intake capabilities, not certification of fulfillment or proof of growth. Preserve prominent homepage/navigation access as well as broader Desk and human-service offers. Do not imply guaranteed views/streams, shared Desk accounts, included management, universal creator eligibility or unrestricted ad usage rights. Keep package prices/terms at the campaign source to avoid stale duplicates. Existing /creators/ marketplace access remains separately labelled. See docs/2026-12-01-campaigns-integration.md for source research and checks.

Do not reduce Desk to a chatbot, a content planner, release-planning software, a task board, a file store or an agency brochure. Those describe slices, not the whole offer.

## 2. What the implementation supports

Code evidence was inspected read-only in C:/Users/USER/Desktop/ai-record-label-prototype (remote Creacove/desk, local branch codex/managed-desk). This checkout includes ongoing local managed-delivery changes; implementation evidence is not a production-deployment certification.

| Capability | Concrete work | Implementation evidence, relative to Desk repo |
|---|---|---|
| Understand the artist and music | Song meaning, positioning, constraints, preferences and current reality inform decisions; fresh facts outrank stale conversation | supabase/functions/_shared/openaiManagerConversation.ts:17–24; manager-conversation/index.ts:613 onward |
| Decide what deserves attention | Read evidence, catalogue, active Missions and memory; choose or revise the current route | _shared/manager-conversation/agentLoop.ts:299 onward; src/features/desk/todayProjection.ts:146 onward |
| Prepare a release | Read the exact song's master, artwork, metadata, identifiers, credits and rights; distinguish unreleased from already released music | _shared/manager-conversation/toolExecutor.ts:254 onward; _shared/release-success/readiness.ts:35–61 |
| Handle music-business details | Contributors, credits, split-change preview and confirmed changes | _shared/manager-conversation/songDomainCommands.ts:81,127,166,194 |
| Make professional materials | EPK, bio, one-sheet, press release/angle, editorial/playlist/press pitches, content plan, release calendar, lyrics, credits, distributor notes | _shared/manager-conversation/agentLoop.ts:244; toolExecutor.ts:688 onward |
| Research relevant opportunities | Source-backed press and playlist shortlist; linked pitches and recorded outcomes; broader career watch with fit, confidence and limits | toolExecutor.ts:524–735; manager-career-watch/index.ts |
| Prepare a useful handoff | Frozen, revocable private packages from approved materials; listen, EPK/press, delivery and custom presets | agentLoop.ts:390 onward; toolExecutor.ts:959,1551; music-share-links/index.ts:257 |
| Give executable human work | Exact purpose, setup/steps, completion, responsibility and fallback; creative work arrives with decisions made | _shared/managerHumanTaskGenerationContract.ts; PR32 and PR35 |
| Continue and adapt | Review done/blocked results, keep current-plan tasks, ask necessary missing context, replan and surface the next human need | manager-review-task-result/index.ts:138 onward; manager-runtime-runner/index.ts:123 onward; todayProjection.ts |
| Run agreed human delivery | Staff/client responsibilities, assignment, dates, blocking, handoff, review and approval in the same work system | src/services/managedDelivery.ts; features/staff; features/missions; managed-delivery function |

### Boundaries to preserve

- The Manager is AI-powered software. Human OrderSounds delivery is a separate agreed responsibility through Desk. Do not blur the actors.
- Code implements broad preparation and judgment. Do not imply automatic publishing, paid spending, outreach or booking across every domain.
- The inspected external-execution handler accepts split-confirmation email; other action kinds are rejected. Share preparation explicitly does not send, submit, publish or spend.
- Team access and features depend on the workspace/entitlement. Do not make unconditional access or pricing claims without verification.
- Available evidence is not omniscience. A public post link does not prove access to private metrics, visual critique or sentiment.
- Research is not guaranteed coverage, placement, streams, bookings or audience growth.
- Client work can inform the quality standard. Do not publish private client data, copy transcripts, or fabricate results.

## 3. What the former website contributes

Read the current live ordersounds.com homepage in a browser, including the full client-rendered text. Its positioning is an operating hub for artist teams. Its useful underlying model is:

**career context → decision → Mission → owned work → reviewed outcome → retained context**

It shows Today's Brief, connected music/catalogue context, Missions with checkpoints/deliverables/owners, and memory feeding the next move. These are product breadth we must preserve. Its long abstract explanation and unverified showcase numbers are not material to copy into the new site.

The ordersoundsw source checked out on the hero branch, and fetched main `2114d10`, contain the older beat marketplace (src/pages/Index.tsx, buyer routes, licences/payments). That is a different historical layer from the live Desk marketing homepage. Do not mistake the beat marketplace source for the current Desk proposition or redesign the marketplace outside astro-redesign.

Sources: https://ordersounds.com/ ; https://github.com/Creacove/desk/pull/26 ; /27 ; /29 ; /30 ; /32 ; /35 ; /36 ; /39 ; /40 ; /43. Full PR bodies25–44 were read;45–50 do not exist.

## 4. What this homepage must sell

An artist should recognise: “This manager understands the work around my music, can make useful decisions and professional work, and will stay with the job.” A manager/team should recognise that context, responsibilities and results stay connected. Someone who does not want to operate the software should see the human managed route.

The homepage is a selective demonstration, not the complete feature catalogue. Breadth should be evident through different useful outcomes, not through a long list of abstract nouns.

### Standing audience

Independent/upcoming artists, established independent artists with real audiences, and existing artist managers/teams. Do not optimise the entire page for only a beginner, only a 100k-listener artist, only release week, or only the latest service conversation.

## 5. Three distinct demonstrations

Three stages of the same video do NOT satisfy this requirement. Each selected example must show a different management problem and a visibly different work product. A practical filming guide is the specificity benchmark for every domain, not a new product scope.

| Example brief | What it proves | Visible work before explanation | Required supporting context |
|---|---|---|---|
| “The last single is still growing. Is releasing the next song now a mistake?” | Strategy and prioritisation; a reasoned call that respects music, attention, readiness and resources | A concise release-sequence decision with what continues, what changes and the next owned action | Known fictional/demo release state; available audience evidence and its limits; next song's role; date/readiness. No fabricated performance numbers |
| “I can film tonight. One room, my phone, and I don’t want to talk to camera. What do we make?” | Creative judgment translated into exact executable work | Contact sheet/shot plan: camera/light setup, actual performance/action, audio cue, edit, fallback and return path | Song meaning and artist intention first; real constraints; no universal phone-mode claims. One decisive creative idea rather than generic performance advice |
| “A music editor asked for the unreleased record. What do we send?” | Professional preparation, opportunity fit and controlled handoff | A tailored pitch plus a private listening/press package, showing selected materials and what needs approval | A named fictional/demo target and why it fits; verified/supplied artist facts; approved assets. Prepare/review must not be shown as already sent |

These are content briefs, not locked final copy. They were selected to cover judgment, creative execution and professional/business work. Rights/approvals, opportunities, shared ownership and follow-through can also appear in existing opening states and compact supporting evidence. If research produces a stronger set, replace a question only with another that preserves the coverage; record why.

### Example acceptance checks

1. Would a serious artist/manager find the actual decision or deliverable useful?
2. Does the response use specific artist/music context rather than giving universal advice?
3. Is the manager doing the thinking, rather than handing the planning problem back to the artist?
4. Is the work visible without opening several disclosures or reading a long answer?
5. Does the example prove a capability the other two do not?
6. Is the next responsibility clear, including what Desk handles and what requires a person/approval?
7. Is every fact/claim grounded in an authored demonstration or source, without pretending it is a live client result?

## 6. Page content map and word budgets

Budgets apply to initially visible copy, not optional inspectable work.

| Section | Job | Budget/constraint |
|---|---|---|
| First three approved sections | Establish the promise; show physical work, context becoming a decision, and action | Preserve approved exact hero copy/art direction/composition. Targeted QA allowed |
| Desk in action | Show breadth through three distinct questions and tangible useful outputs | Question ≤35 words; Manager reply ≤45; visible work ≤100 words per selected example. Deeper useful detail can expand |
| Ways to work | Clarify direct Desk Manager and human managed delivery through Desk | About35–50 words per route plus direct action. Avoid role-taxonomy essays |
| Artist/human counterpoint | Bring the attention back to making music | One relevant image, one clear thought,≤30 words |
| Practical questions | Resolve real buying uncertainty | Three/four questions; answers≤40 words each |
| Closing/footer | Make entry/contact obvious | One short invitation and useful navigation |

Show work: sequence, annotated shots, a real document excerpt, selected package materials, ownership or an approval. Do not replace evidence with giant prose, a generic screenshot, an ornamental card grid, or repeated slogans. This is a production marketing page: no public “illustrative diagnosis”, internal QA notes, draft rationale or unsupported testimonial language.

## 7. Design invariants

- Preserve bright warm ivory photographic art direction, original Inter typography, plum/grey ink, restrained purple, physical sleeve/paper/materials and soft light/shadows.
- The first three sections establish the identity. Different later compositions must still share its proportions, light, type hierarchy, spacing and interaction behaviour.
- No darkening, generic AI gradients/glass, unrelated aesthetic systems or new decorative motifs by default.
- Motion must help show how work changes or hands off. No typing simulation, endless floating, forced wait, or animation that makes reading harder. Respect reduced motion and keyboard input.
- Desktop screenshots and intentional mobile compositions are required. Build success is not design acceptance.
- The latest one-thread video demo is an incomplete experiment, not the accepted homepage baseline. Do not use it as proof that breadth is solved.

## 8. Anti-recency and change-control rules

**A new example changes the quality benchmark; it does not silently change what Desk is.**

Before changing a component, record:

1. Which standing requirement and new feedback the change serves.
2. Product/code/PR/former-site evidence supporting the claim.
3. Approved material to preserve.
4. The exact material to replace, with reason.
5. Whether the result adds distinct evidence or repeats an existing capability.

Then review the whole page against sections 1–7. A local improvement that erases breadth, makes copy longer, loses the visual language or damages approved work is a regression. Do not call each newest pass a replacement brief. Use a decision ledger with Fixed, Evidence-backed, Open and Rejected states.

### Current decision ledger

| Decision | State |
|---|---|
| Original operating-manager proposition + human managed delivery both represented | Fixed |
| Three distinct management questions, with practical useful work | Fixed |
| Filming is one capability and a specificity benchmark | Fixed |
| Approved opening/ivory photographic direction preserved | Fixed |
| Show work before explanation; enforce visible-copy budgets | Fixed |
| Source-grounded capabilities and truthful external-action boundaries | Evidence-backed |
| Exact question wording, demonstration fixture, artifact visual treatment | Open |
| One video thread replacing the three-question breadth | Rejected |
| Long consultant prose as the main product proof | Rejected |
| Arbitrary aesthetic churn in response to each new comment | Rejected |

## 9. Current work state

Research and this baseline are complete. No further page changes were made after the user's baseline-first correction. The previously authored one-thread draft remains uncommitted in the local working tree; it is not presented as the final direction. Do not discard that work blindly: reuse only assets or implementation pieces that satisfy this baseline. Next implementation must return to three distinct examples, cut copy and validate the full page, with a written change map before edits.


## 10. Meeting-led homepage implementation, 1 December 2026
The user approved implementing the deeper evidence-led homepage brief. Preserve sections1-8 and opening choreography. The raw meeting transcript identifies human involvement as the commercial selling point; it reopens exact offer boundaries. Replace the mutually exclusive Use Desk / Put us on it presentation with connected responsibilities: software Manager, OrderSounds team, artist. Do not assert every subscription includes a fixed human service. Current service pillars named in the meeting: content guidance, playlist work, Meta ads and creators. Broader royalty/payment audits and registration support remain proposals.

Homepage implementation consolidates memory into context beside the three distinct demonstrations. Human service is shown through an authored concrete creative review, not a real-client result. All existing editorial assets and new cup-action image are fictional. No publishable client case study or target-visitor testing was available. Keep that validation gap explicit in delivery reports; never manufacture it. Retain management, strategy and professional preparation alongside the creative example. Human responsibilities remain agreed before starting; campaign budgets are separate. Scope remains homepage, not pricing or new commerce flows.


## 2 December2026: explicit demo-motion refinement

The user asks for a clearer connection from the manager's conversation/attachment to the resulting work, faster6/7/7second tab intervals and removal of test-like Reset/Play labels. Preserve the three existing distinct examples and their judgment/preparation/ownership breadth. Show the work after a short2second reading beat using a single restrained reveal; no fake cursor, automatic approval or automatic task assignment. A discreet accessible pause icon remains for movement that continues. Native keyboard and reduced-motion paths skip the waiting/movement. This changes presentation, not product capabilities or the approved opening.


## Production consistency update, 2 December 2026

The latest user instruction supersedes the fixed mobile app viewport only. Mobile work grows beneath its attachment in normal page flow, with no inner scrollbar. Desktop keeps the full-width conversation and split reveal. Automatic preview visibility follows the stable scenario index and stops when readers scroll into the work. Task navigation restores local context/focus. Shared website identity belongs to Brand.astro; header, menu and footer must retain identical mark/wordmark proportions. Product excerpts and physical sleeve printing remain distinct, intentional contexts. See docs/2026-12-02-consistency-and-buyer-review.md for measured evidence and the current competitor review.
