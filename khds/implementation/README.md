# KHDS research → implementation

This track applies published research to Kodawa Labs' existing website concepts and synthesis builds. It is **concept validation**, not independent hospitality research. A convincing prototype, a passing test or an improved conversion proxy does not promote any KHDS pattern or establish an operator's real results.

Start here: [initial showcase audit](audit-2026-12-21.md), [machine baseline](initial-audit.json), [current accepted source debt](baseline.json), [review-branch browser measurements](render-audit-2026-12-21.json), [prioritized implementation backlog](backlog.json), [research intake](intake.json).

## Keep the tracks separate

- Read the case manifest and history, and the published extraction; do not alter research dossiers, staging, case numbering, authorization, validation or publication journals. The existing [controlled research instructions](../AGENTS.md) continue to govern cases. Never run a research start/publish/revise command for a website improvement.
- Only published case records or already-published historical dossiers may be used for this track. Record **source, observation, transfer hypothesis, target, evidence limitations**. Research about another institution is an analogy, not proof of the restaurant's conditions.
- Every concept keeps its own brand promise, typography, photography, tone and journey. Reuse structure and proven shared primitives where appropriate; do not impose a uniform template.
- Distinguish design changes, technical fixes, demo states, live integrations and measured operational outcomes. Confirm real booking locations, current prices, times, reviews, access features and contact routes with the responsible operator before representing them as real. Do not accept real bookings, payment or sensitive data through fictional prototypes.
- Do not use an unverified venue claim, manufactured review, invented availability, or guessed integration target. Earlier research authorization is not approval to deploy new code.

## Operating cycle (repeat after every published case and weekly for the showcase)

| Stage | Output | Gate |
|---|---|---|
| Intake | `node scripts/khds-implementation.mjs status` compares the published history and legacy restaurant dossier inventory to intake | Read each published extraction before triaging; new cases are visible as unreviewed, not silently treated as applied |
| Translate | Append a mapped or deferred intake record; create or link a backlog item | State hypothesis; cite canonical source; explain relevance/counterexample and guest/business question |
| Prioritize | P0 (trust / blocked task), P1 (guest/booking value), P2 (craft/performance) | Owner/reviewer chooses scope. Rank by impact, confidence and effort; do not invent revenue |
| Implement | One bounded branch/PR per coherent batch; retain before-state report and acceptance criteria | No unrelated research or site changes, no direct main push |
| Validate | Static regression, mobile/desktop render, keyboard, route/CTA and relevant state-transition checks; document actual before/after and failures | Pass criteria or keep the item in review. Test with fictional data; no real submissions or operator actions |
| Review | PR links issue IDs, evidence, screenshots, known gaps, rollback instructions | Brian or designated reviewer explicitly approves changes before merge; research review is not website approval |
| Release | Approved merge/deployment, live route checks, release evidence | Verify deployed bytes/routes and intended action without sending real enquiries; rollback on failure |
| Learn | Outcome record and measurement plan, or reason measurement is unavailable | Only observed data may be reported as results. Do not modify pattern status; independent KHDS process remains authoritative |

## Commands (repository root)

```bash
node scripts/khds-implementation.mjs status
node scripts/khds-implementation.mjs check
node --test scripts/tests/khds-showcase-audit.test.mjs scripts/tests/khds-implementation.test.mjs
node scripts/khds-showcase-audit.mjs --compare khds/implementation/baseline.json --out showcase-audit.json
npm ci
npx playwright install chromium
node scripts/khds-showcase-audit.mjs --browser --compare khds/implementation/baseline.json --out showcase-browser-audit.json --screenshots showcase-screens
```

The static check scans every local HTML route in `previews/`, `khds-builds/`, and the root, followed local CSS references and fragment targets. It reports **new** source issues and removed inventory routes against the reviewed debt baseline (an existing issue is not a pass). Preserve `initial-audit.json` unchanged; only update `baseline.json` in a focused approved PR that explains the change. The scanner is heuristic: a placeholder can be intentionally assigned later by JS, and presence of a file or href is not an operational test. It does not validate third-party URLs, JS-generated references, PDF contents, SEO ranking or WCAG conformance.

The optional Playwright suite serves the repository locally, blocks external network requests, checks 390×844 / 1440×900, scrolls to trigger lazy loads, records overflow, local response failures, JS errors, image load and accessible-name/field-label signals, and saves screenshots for review. External fonts/images may not appear. Browser reports require review; neither a clean static run nor a successful launch is a visual/interaction pass. Run manual samples at 320, 768 and 1280 too, with zoom, keyboard, no JS, slow network and reduced motion. Never submit real forms during testing.

GitHub Actions, once the workflow is merged and enabled, runs source/ledger checks for website PRs and reports case intake on main publication pushes; it also attempts isolated desktop/mobile browser audit on PRs and manual runs. Browser artifacts support review, not autonomous acceptance. Pending intake is informational (does not block research publication). Use `--strict-intake` only for an implementation review when you require every post-baseline case to have a disposition.

## Backlog record format

One item needs stable ID, title, priority, status, target routes, evidence refs, finding, transfer hypothesis, acceptance criteria, metric and owner/reviewer; record actual validation and release evidence as the item advances. Statuses: proposed, deferred, implementation, review, approved, released, rejected. A proposed metric is not a result. Approvals must be explicit and recorded by the human, not inferred from a CI pass.

## Definition of done for each site

- The brand's distinctive promise and images remain recognizable; asset use and factual claims are authorized or clearly illustrative.
- First actionable path is discoverable, relevant and truthful; return/back behavior is clear.
- Menu, visit, reservation and event links point to the intended destination. Where unknown, say so and show only an approved contact path. No fake request success or dead booking CTA.
- A booking request is not a confirmed reservation; specific seating, accessibility/dietary needs, times and changes require operator acknowledgement. Do not collect diagnoses.
- Keyboard navigation, accessible control names, focus, contrast, readable text, reduced motion, responsive layout and helpful errors are checked.
- Test each critical path, screenshots on mobile and desktop, page errors, local assets, and basic performance. Report what was not tested.
- Document the previous and new behavior, commit, reviewer and release; record guest/operational outcome as unmeasured until real evidence exists.

## Pilot

The initial branch proposes adding the hidden 12 restaurant concepts and Avenlo guest/ops entry to the showcase, fixing the Trunk stylesheet filename and top anchor, and improving the showcase audit selector's state and reduced-motion behavior. It does not deploy changes or replace individual restaurant designs. Static evidence is in the original and updated baselines. GitHub Actions rendered the candidate at 390px and 1440px; focused below-fold visual and keyboard interaction checks and explicit human review remain required before merge.
