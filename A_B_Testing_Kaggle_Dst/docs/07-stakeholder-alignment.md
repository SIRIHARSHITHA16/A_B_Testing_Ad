# Stakeholder Alignment & Risk Register

| Field | Value |
|---|---|
| **Document type** | Stakeholder map · RACI · comms plan · risk register |
| **Initiative** | EXP-2019-08-PAID-FUNNEL-01 and follow-on workstreams |
| **Owner** | Product Manager (Growth) |
| **Related** | [Decision Memo](05-decision-memo.md) · [Roadmap](06-roadmap-and-gtm.md) |

---

## 1. Stakeholder Map

Positioned by **influence over the decision** against **interest in the outcome** — this drives how much of each person's time the comms plan spends.

```
            HIGH INFLUENCE
                  │
  ┌───────────────┼───────────────┐
  │ KEEP SATISFIED│    MANAGE     │
  │               │    CLOSELY    │
  │ • Finance     │ • Growth Lead │
  │   Partner     │   (decision   │
  │ • Exec        │    owner)     │
  │   Sponsor     │ • Performance │
  │               │   Marketing   │
  ├───────────────┼───────────────┤  HIGH
  │    MONITOR    │  KEEP         │  INTEREST →
  │               │  INFORMED     │
  │ • Legal /     │ • Web         │
  │   Compliance  │   Engineering │
  │ • Brand       │ • Data        │
  │               │   Science     │
  │               │ • Data Eng    │
  └───────────────┼───────────────┘
                  │
             LOW INFLUENCE
```

| Stakeholder | Quadrant | Primary interest | What they need from me | Risk if mishandled |
|---|---|---|---|---|
| **Growth Lead** | Manage closely | Hitting the CAC efficiency target | A ranked recommendation with honest confidence bounds | Decision stalls, or is made on a vanity metric |
| **Performance Marketing** | Manage closely | Campaign performance is their scorecard | Stage-level diagnostics, not a verdict on their work | **Defensiveness → the CPM audit never happens** |
| **Finance Partner** | Keep satisfied | Predictable, justified spend | Annualised $ impact and the reversibility of the decision | Reallocation blocked pending "more certainty" |
| **Exec Sponsor** | Keep satisfied | Portfolio-level efficiency | One slide, one number, one decision | Loses confidence in the growth function |
| **Web Engineering** | Keep informed | Clear, scoped, non-speculative asks | A specific hypothesis, target metric, and MDE | Builds the wrong thing, or deprioritises it |
| **Data Science** | Keep informed | Methodological soundness | Full transparency on tests, denominators, corrections | Withholds sign-off; findings get re-litigated |
| **Data Engineering** | Keep informed | Clear instrumentation requirements | An event spec with named properties | Instrumentation slips; WS-3 stalls |
| **Legal / Compliance** | Monitor | Data handling, ad claims | Notification only — no PII in this dataset | Low |
| **Brand** | Monitor | Creative consistency | Awareness that Test's creative is retained, not killed | Low |

### 1.1 The stakeholder risk that actually mattered

> **Performance Marketing owns the campaign this analysis critiques.** A readout framed as "your Test campaign is 12% less efficient" invites defence of the work rather than curiosity about the cause — and Performance Marketing is the only team that can execute the CPM audit that the analysis depends on.
>
> **How the framing was built to avoid that:**
> 1. **Lead with what Test wins.** CTR +3.23pp and purchase-rate-per-impression +0.22pp are both significant and both genuinely favour Test. Stated first, in the [readout](04-results-readout.md#2-statistical-results) and the memo.
> 2. **Never recommend shutdown.** Test's 59.13% checkout rate is presented as the reason to invest in it.
> 3. **Locate the defect in the landing page and the media configuration** — the landing page is Web Engineering's surface, and the CPM premium is a *configuration* finding, not a judgement of creative skill.
> 4. **Record dissent formally.** Performance Marketing's counter-argument is written into the [memo](05-decision-memo.md#where-i-could-be-wrong) verbatim, and it changed the recommendation: *hold and re-test*, not *kill*.
>
> **Outcome:** approval with dissent recorded, and the CPM audit accepted as an owned P0 workstream rather than an imposed one.

---

## 2. RACI Matrix

**R** = Responsible (does the work) · **A** = Accountable (owns the outcome, one per row) · **C** = Consulted · **I** = Informed

| Activity | PM | Growth Lead | Perf. Mktg | Web Eng | Data Sci | Data Eng | Finance | Exec |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Define problem & OEC | **R/A** | C | C | I | C | I | I | I |
| Data-quality audit | **R/A** | I | C | — | C | C | — | — |
| Funnel & statistical analysis | **R/A** | I | C | — | **C** | I | — | — |
| Method review & sign-off | R | I | I | — | **A** | I | — | — |
| Cost-efficiency modelling | **R/A** | C | C | — | C | — | **C** | I |
| Write decision memo | **R/A** | C | C | I | C | I | C | I |
| **Approve budget reallocation** | R | **A** | C | I | I | — | **C** | I |
| Execute reallocation in platform | C | A | **R** | — | I | — | I | I |
| CPM / audience audit | C | A | **R** | — | C | I | I | — |
| Design follow-up experiment | **R/A** | C | C | **C** | **C** | C | — | — |
| Build follow-up experiment | C | I | C | **R/A** | C | C | — | — |
| Landing-fix rollout | C | I | I | **R/A** | I | I | — | I |
| Watch-metric alerting | **R** | **A** | C | — | C | **R** | — | — |
| Event instrumentation | C | I | I | C | C | **R/A** | — | I |
| Dashboard build & maintenance | **R/A** | I | C | — | I | C | I | I |
| Retrospective | **R/A** | C | C | C | C | C | I | I |

**Single-accountability check:** every row has exactly one **A**. Where PM holds R/A, the work is analytical and the PM is the doer; where another function holds A, the PM moves to R or C. Budget approval sits with the **Growth Lead**, not the PM — the analysis informs the decision, it does not own it.

---

## 3. Communication Plan

| Audience | Cadence | Channel | Content | Depth |
|---|---|---|---|---|
| Exec Sponsor | Monthly | 1 slide | North Star trend, decision status, $ impact | Headline only |
| Growth Lead | Weekly | 1:1 | CPP, watch metric, guardrails, blockers | Decision-grade |
| Performance Marketing | Weekly | Standup | Stage diagnostics, audit progress | Operational detail |
| Web Engineering | Sprint | Jira + refinement | Experiment spec, MDE, rollout gates | Implementation detail |
| Data Science | Per experiment | Review session | Full statistical treatment, caveats | Method detail |
| Finance | Monthly | Efficiency review | Spend, CPP, annualised impact | Financial detail |
| All stakeholders | Per experiment | Readout + dashboard | Full results per [04](04-results-readout.md) | Self-serve |

### 3.1 Message tailoring — same finding, four framings

| Audience | How the core finding is framed |
|---|---|
| **Exec** | "Both campaigns deliver the same volume. One has a media-cost problem and a checkout problem — fixing both is worth ~+175% purchases without spending an extra dollar. We're fixing rather than reshuffling budget." *(Original framing led on a $101K reallocation saving; revised after [09](09-robustness-deep-dive.md).)* |
| **Growth Lead** | "CPP $4.38 vs. $4.92 — directional, not significant (p = 0.165). The decisive evidence is the add-to-cart gap at p < 0.001. Watch metric is cost-per-cart, alerting at $2.00." |
| **Performance Marketing** | "Your Test creative wins CTR by 67% relative — that's real and significant. The loss is downstream of the click and upstream at CPM. Neither is a creative problem." |
| **Web Engineering** | "Users arriving from Test search at the same rate as Control but add to cart 40% less. Need a 2×2 test on the landing variant. Primary metric: cart rate per click, baseline 14.61%, MDE +5pp, 887 clicks per arm." |

> **Why this matters.** The same result read four ways is not spin — it is the difference between a readout that gets acted on and one that gets nodded at. The Exec framing omits the p-value because it would not change their decision; the Growth Lead framing leads with it because it changes how much weight they should place on the recommendation.

---

## 4. Risk Register

**Severity** = Impact × Likelihood. 🔴 High · 🟠 Medium · 🟡 Low

### 4.1 Analytical risks

| ID | Risk | Impact | Likelihood | Sev. | Mitigation | Owner |
|---|---|---|---|:---:|---|---|
| A1 | **Primary metric (CPP) is not significant** — recommendation may rest on noise | High | Occurred | 🔴 | Disclosed prominently in memo and readout; decision rests on the tie-breaker hierarchy across 5 cost metrics + 2 significant funnel metrics, not CPP alone; 30-day review date set | PM |
| A2 | **AOV differs between arms** — Test's higher-intent users may spend more, inverting the ranking | High | Medium | 🔴 | Flagged as [Q3](01-product-requirements.md#8-open-questions); revenue instrumentation is P1 in the [roadmap](06-roadmap-and-gtm.md); decision is reversible within days | PM / Data Eng |
| A3 | **No user-level randomisation** — campaign effects confounded with audience effects | High | Occurred | 🔴 | All claims stated as associational; follow-up 2×2 test uses user-level assignment | PM / Data Sci |
| A4 | Auction saturation — Control's CPP rises as spend scales | Medium | Medium-high | 🟠 | Staged reallocation capped at 65%, with explicit abort thresholds per stage | Perf. Mktg |
| A5 | Landing-page hypothesis is wrong; cause is audience composition | Medium | Medium | 🟠 | 2×2 design includes arm D specifically to distinguish the two; negative result triggers Stage 3b | PM |
| A6 | Mean imputation of 1 Control row biases the cost test | Low | Occurred | 🟡 | Direction of bias documented (against significance); conclusions unaffected | PM |
| A7 | Findings do not generalise beyond Aug 2019 | Medium | Medium | 🟠 | Both arms share the calendar window, so internal comparison is fair; external validity explicitly not claimed | PM |

### 4.2 Execution risks

| ID | Risk | Impact | Likelihood | Sev. | Mitigation | Owner |
|---|---|---|---|:---:|---|---|
| E1 | **Performance Marketing resists a critique of their campaign** | High | Medium | 🔴 | Framing strategy in [§1.1](#11-the-stakeholder-risk-that-actually-mattered); dissent formally recorded; CPM audit owned by them, not imposed | PM |
| E2 | Engineering capacity unavailable for the landing test | Medium | Medium | 🟠 | Test needs only 887 clicks/arm; scoped to ~1 sprint; framed as cheap learning | PM / Web Eng |
| E3 | Instrumentation work slips, blocking WS-3 | Medium | Medium-high | 🟠 | Sequenced so WS-1 and WS-2 deliver value without WS-3; revenue work scoped separately | Data Eng |
| E4 | Decision is deferred pending "more certainty" | Medium | Medium | 🟠 | Memo quantifies the cost of waiting and stresses reversibility. Note: [09](09-robustness-deep-dive.md) showed the reallocation cost of waiting is only ~$1.6K/month — the real cost of delay is the unrepaired ~$50K/month in Test | PM / Growth Lead |
| E5 | Watch-metric alerting never gets built; regression goes unnoticed | Medium | Low-medium | 🟡 | Lowest-effort P0 in the roadmap (0.25 person-months) | Data / Growth |
| E6 | Dashboard goes stale; stakeholders lose trust | Low | Medium | 🟡 | Refresh path documented: rerun [the notebook](../notebooks/A_B_Testing.ipynb) to regenerate [`exports/`](../exports/), which is the Tableau source | PM |

### 4.3 Business risks

| ID | Risk | Impact | Likelihood | Sev. | Mitigation | Owner |
|---|---|---|---|:---:|---|---|
| B1 | Concentrating budget creates single-campaign dependency | Medium | Medium | 🟠 | Reallocation capped at 65%; Test retained as learning vehicle | Growth Lead |
| B2 | Test's narrow audience saturates; reach rate breaches the 65% floor | Medium | Medium | 🟠 | Guardrail alerting; frequency-capping test in Phase 2 | Perf. Mktg |
| B3 | Retained creative fatigue degrades Test further during the hold | Low | Medium | 🟡 | Frequency monitored at 1.39×, ceiling 2.0× | Perf. Mktg |
| B4 | Competitor bidding shifts CPMs, invalidating the CPM premise | Medium | Low-medium | 🟡 | CPM gap tracked weekly; decision explicitly revisitable if the gap closes below 20% | Perf. Mktg |

### 4.4 Top three risks and their tells

| Risk | The tell to watch for | Response if it fires |
|---|---|---|
| **A2 — AOV inverts the ranking** | Test's revenue-per-purchase runs > 12.3% above Control's once instrumented | Reverse the reallocation; Test becomes the scale candidate |
| **A1 — CPP is noise** | Pooled-aggregate CPP with bootstrapped CIs also spans zero | Downgrade to a pure funnel-based recommendation; extend measurement to 90 days |
| **E1 — Stakeholder resistance** | CPM audit slips two consecutive sprints | Escalate to Growth Lead; reframe the audit as a shared efficiency win with a named deadline |

---

## 5. Decision Log

| # | Decision | Date | Owner | Rationale | Reversible? |
|---|---|---|---|---|---|
| D1 | Use CPP as the OEC rather than purchase volume or CTR | Pre-analysis | PM | Ties spend to outcome — the actual budget question | ✅ |
| D2 | Two-sided tests, not one-sided | Pre-analysis | PM + Data Sci | The business case for Test was plausible in both directions | ✅ |
| D3 | Apply Bonferroni across the 4-test family | Analysis | PM + Data Sci | Family-wise error would otherwise reach ~18.5% | ✅ |
| D4 | Mean-impute the null Control row rather than drop it | Analysis | PM | Preserves the 30-day window; bias direction documented | ✅ |
| D5 | Report both stage-over-stage and click-denominated cart rates | Analysis | PM | Stage view localises the leak; click view sizes it | ✅ |
| D6 | Correct "CTR 11.28%" to the true 8.09% (clicks ÷ impressions) | Review | PM | Original figure was clicks ÷ reach — a denominator error | ✅ |
| D7 | Decide on the tie-breaker hierarchy despite an inconclusive OEC | Analysis | PM + Growth Lead | Cost of waiting (~$8.4K/mo) exceeds the value of added precision | ✅ |
| D8 | Recommend hold-and-re-test rather than kill Test | Decision | PM | 59.13% checkout rate + rejected traffic-quality hypothesis | ✅ |
| D9 | Cap Stage 1 reallocation at 65%, not 100% | Decision | Growth Lead | Auction saturation, learning value, delivery-risk concentration | ✅ |
| D10 | Name cost-per-add-to-cart as the single watch metric | Decision | PM | Only metric sensitive to both root causes, and it leads CPP | ✅ |
| **D11** | **Revise the recommendation from "reallocate budget" to "repair Test"** | Post-readout, on row-level data | PM | Matched-spend analysis showed the CPP gap was +2.2%, not +12.3%; Control won CPP on 15/30 days; repair is ~31× the reallocation prize — [09](09-robustness-deep-dive.md) | ✅ |
| **D12** | **Split the watch metric into cost-per-cart AND CPM, tracked separately** | Revision | PM | One blended metric hides which of the two independent problems is moving | ✅ |
| **D13** | **Retain the superseded memo unedited with a banner rather than rewriting it** | Revision | PM | A decision log must show what was decided and why, including when it was wrong | ✅ |
