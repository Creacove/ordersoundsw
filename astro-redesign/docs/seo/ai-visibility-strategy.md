# OrderSounds: AI search visibility strategy

Research checked: **2 December 2026**. This is an editorial and discovery plan, not evidence of existing visibility or a prediction of rankings. Product authority: `docs/DESK_PRODUCT_AND_HOMEPAGE_BASELINE.md` and `src/config/site.ts`.

## The answer we want sources to support

OrderSounds provides Desk, an AI music operating manager, alongside separately agreed human delivery. Desk uses artist and music context to make decisions, prepare professional materials, assign useful human actions, follow up and adjust. Human services and creator campaigns have their own responsibilities and terms. Campaigns by OrderSounds provides a direct route to purchase original TikTok creator posts. It is distinct from software access, ongoing management and the `/creators/` marketplace route.

Keep this identity consistent across the homepage, product, services, team, about and pricing pages. State who does each job, what needs approval, and where customers can check current terms. Preserve the homepage's approved visual composition and short copy; develop depth on relevant destination pages instead of filling the hero with search phrases.

## Verified platform guidance

Google says standard SEO applies to AI Overviews and AI Mode. A supporting page needs indexing and snippet eligibility; neither inclusion nor citation is guaranteed. No special AI schema or AI text file is required. Keep substantive information in accessible text, use meaningful internal links and ensure structured data represents visible content. [Google AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).

**Current control update:** Google now documents a Search Console setting for Search generative AI inclusion, separate from ordinary Search inclusion and training. Check the actual property and any inherited setting before launch. Do not silently change it. [Search generative AI control](https://support.google.com/webmasters/answer/16908024?hl=en). `Google-Extended` controls specified training and non-Search grounding uses; it is not a Search ranking signal or separate crawler. [Google-Extended](https://developers.google.com/crawling/docs/google-extended).

Microsoft calls this work GEO, but its reporting measures supported citation activity, not a universal AI ranking. Bing's official AI Performance documentation covers Copilot, Bing AI summaries and selected partner integrations; that wording does not prove coverage of every assistant. [Bing AI Performance launch](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/). Current reporting details and limitations are in `measurement.md`.

### Retrieval, user fetches and training are different

| Provider | Discovery or retrieval | Training distinction and control implications |
|---|---|---|
| OpenAI | `OAI-SearchBot` supports ChatGPT search. `ChatGPT-User` supports user actions, does not determine search inclusion, and robots rules may not apply to those user actions. | `GPTBot` concerns foundation-model training. OpenAI documents independent settings; search access does not require changing the training choice. [Official crawler documentation](https://developers.openai.com/api/docs/bots). |
| Anthropic | `Claude-SearchBot` supports search indexing; `Claude-User` retrieves for user queries. Anthropic says its listed bots honor robots directives. | `ClaudeBot` collects material potentially used in training. The current document also describes rollout of an evolving shared training preference signal, with explicitly named ClaudeBot rules taking precedence. Do not add a training signal as a discovery shortcut. [Anthropic crawler controls](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler). |
| Perplexity | `PerplexityBot` supports search results; `Perplexity-User` supports user fetches and generally ignores robots rules because a user requested the fetch. | Perplexity describes both as separate from foundation-model training collection. Confirm WAF access against its current published IP lists. [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). |

The source currently uses `User-agent: *` with `Allow: /` and a sitemap reference. Preserve that existing wildcard policy in this task. It contains no explicit provider-specific training decision; do not portray it as a new affirmative training agreement, or insert named training allow/block rules. A later training policy decision requires an explicit owner choice. Public crawler access also depends on deployed headers, hosting, authentication and WAF settings. Robots rules are not access control for confidential artist work. Private listening packages, unreleased assets and client materials must remain protected by their actual application permissions.

Do not broadly disable security protections to accommodate a user-agent string: user agents can be spoofed. Use provider verification guidance and current published network information when reviewing logs or WAF exceptions. A local request with a bot user agent tests a response, not a real provider crawl or citation.

## Content and entity priorities

1. **Product clarity:** `/product/` should answer how Desk understands music, decides, prepares work and follows through, with clear external-action boundaries. Connect the three homepage examples to useful explanations or authored demonstrations.
2. **Human delivery:** `/services/` should explain the agreed work, artist responsibilities, review and approval. Content guidance, playlist work, Meta ads and creators can be described only within verified current scope. Audits and registrations remain proposals unless separately confirmed.
3. **Team context:** `/for-teams/` should explain shared responsibility and continuity without unconditional entitlement claims. Show an authored example of a handoff and subsequent review.
4. **Commercial clarity:** `/pricing/` owns verified software terms; campaign prices remain on [Campaigns](https://campaigns.ordersounds.com/?view=artists). Link to contact when scope needs agreement. Do not manufacture package prices, performance promises or universal creator eligibility.
5. **Trust and attribution:** `/about/` and contact should use consistent OrderSounds identity and verified contact information. Add named authors/reviewers, relevant sources, review dates and corrections to substantive guides only when those people and processes actually exist. Earn relevant third-party mentions through useful, accurate work; do not fabricate reviews, partnerships or coverage.
6. **Useful answers:** Start guidance with a direct answer, then explain inputs, choices, deliverables, constraints and next responsibilities. Real approved examples can replace fictional examples later; label authored demos accurately. Avoid duplicate thin pages for slight prompt variants and mass generated location pages.

Use stable entity identifiers for OrderSounds and Desk when implementing structured data. `Organization`, `WebSite`, `SoftwareApplication` and `Service` can describe different real entities; schema vocabulary availability is not a promise of a Google rich result. Add only verified visible properties. Never invent ratings, reviews, prices, addresses or `sameAs` profiles. [Organization](https://schema.org/Organization), [SoftwareApplication](https://schema.org/SoftwareApplication), [Service](https://schema.org/Service), [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

## Prospective customer prompt panel

These **36 authored hypotheses** are not measured search demand, customer quotations or supported ranking claims. IDs are stable for repeatable checks. Intent: **learn** = understand a problem; **compare** = evaluate approaches/providers; **buy** = seek help or a purchase; **navigate** = understand a named offer. Geographic variants should be added only for real service availability, not assumed from an example artist's location.

| ID | Need/category | Intent | Conversational search prompt |
|---|---|---|---|
| P01 | Management and priorities | compare | I am an independent artist doing everything myself. What can help me decide what to work on each week? |
| P02 | Management and priorities | compare | Is there an AI music manager that remembers my music and follows up on the plan? |
| P03 | Management and priorities | buy | I need someone to organise the business work around my music while I keep recording. What are my options? |
| P04 | Management and priorities | compare | What is the difference between an AI artist manager and a music release planner? |
| P05 | Management and priorities | navigate | What does OrderSounds Desk actually do for an independent artist? |
| P06 | Management and priorities | learn | How should an artist choose between promoting an existing single and starting the next release? |
| P07 | Release decisions | learn | My last single is still growing. How do I decide whether to release another song now? |
| P08 | Release decisions | buy | Who can help check my master, artwork, metadata and credits before a release? |
| P09 | Release decisions | compare | What software helps an independent artist prepare a release and adjust the plan afterwards? |
| P10 | Release decisions | learn | What should I have ready before I send a song to a distributor? |
| P11 | Release decisions | learn | How do I keep track of missing credits and approvals when several people worked on a song? |
| P12 | Release decisions | compare | Can an AI music manager prepare release materials without automatically publishing my music? |
| P13 | Creative and content work | learn | I can film tonight with a phone in one room and do not want to talk to camera. How can I plan a music video post? |
| P14 | Creative and content work | buy | Where can an independent artist get specific content ideas based on what their song is about? |
| P15 | Creative and content work | compare | What is the difference between a generic content calendar and music content guidance from a team? |
| P16 | Creative and content work | buy | I need a shot plan and feedback on my music clips, not just a list of post ideas. Who can help? |
| P17 | Creative and content work | learn | How can I turn a song's meaning into a short performance clip with limited equipment? |
| P18 | Creative and content work | navigate | Does OrderSounds provide human content guidance alongside Desk? |
| P19 | Press and professional materials | learn | A music editor asked for my unreleased song. What should I send with the private listening link? |
| P20 | Press and professional materials | buy | Who can help prepare an artist bio, EPK and one-sheet from my existing music information? |
| P21 | Press and professional materials | compare | Is there a tool that researches relevant music press and prepares a tailored pitch for review? |
| P22 | Press and professional materials | learn | How do I check whether a playlist or press opportunity is a good fit for my song? |
| P23 | Press and professional materials | learn | How can my team prepare a private music press package without sending it before approval? |
| P24 | Press and professional materials | buy | I need help with release pitches and professional materials. What should I ask a music marketing service? |
| P25 | Human delivery and teams | compare | Can I use artist management software and still have people handle agreed marketing work? |
| P26 | Human delivery and teams | buy | I already have a manager but we need help keeping campaign tasks and approvals moving. What services fit? |
| P27 | Human delivery and teams | learn | How should an artist and manager share responsibility for a release campaign? |
| P28 | Human delivery and teams | navigate | Which work does the Desk AI manager handle and which work does the OrderSounds team do? |
| P29 | Human delivery and teams | compare | How do I compare music marketing services when ad spend and management fees are separate? |
| P30 | Human delivery and teams | buy | Who can help review our music campaign results and decide what to change next? |
| P31 | Creator campaigns | buy | Where can an artist buy original TikTok creator posts for a song campaign? |
| P32 | Creator campaigns | compare | How is a one-time TikTok creator campaign different from ongoing artist management? |
| P33 | Creator campaigns | navigate | How do Campaigns by OrderSounds packages and approved-post tracking work? |
| P34 | Creator campaigns | learn | What should I confirm about creator posts, usage rights and campaign expectations before buying? |
| P35 | Creator campaigns | navigate | Can I purchase an OrderSounds creator campaign separately from Desk software? |
| P36 | Creator campaigns | navigate | How can creators apply to Campaigns by OrderSounds, and where do they check eligibility? |

Map P01–12 to product answers, P13–18 and P25–30 to service/team clarity, P19–24 to professional preparation evidence, and P31–36 to the correct artist/creator campaign destination. Page choices are editorial priorities, not instructions to create 36 pages. Measure actual unanswered questions before expanding the site.

## Order of work and proof

First confirm production crawlability, correct canonicals, sitemap URLs, indexable text and honest markup. Then review destination pages against the prompt groups and create the most useful missing explanations. Record releases and content corrections. Run the fixed citation panel and first-party reporting process in `measurement.md` before calling an improvement. Training access, schema, IndexNow, sitemap submission and an `llms.txt` file cannot guarantee retrieval, recommendation or ranking; no unverified platform dependency should become a launch requirement.
