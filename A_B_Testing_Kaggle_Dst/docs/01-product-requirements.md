# Product Requirements Document — Paid Acquisition Funnel Diagnostic

| Field | Value |
|---|---|
| **Document type** | PRD (Product Requirements Document) |
| **Status** | ✅ Complete — shipped decision, see [05-decision-memo.md](05-decision-memo.md) |
| **Version** | 1.2 |
| **Product area** | Growth / Paid Acquisition / Conversion Funnel |
| **Author** | Product Manager (analytics-led) |
| **Reviewers** | Growth Lead · Performance Marketing · Data Science · Web Engineering · Finance |
| **Related docs** | [02-experiment-design.md](02-experiment-design.md) · [03-metrics-framework.md](03-metrics-framework.md) · [04-results-readout.md](04-results-readout.md) |

---

## 1. Overview

### 1.1 Summary

Two paid social acquisition campaigns — **Control** and **Test** — ran concurrently for 30 days across a combined **$145.5K** of media spend and **5.5M impressions**. They produced **statistically indistinguishable purchase volume** (15,683 vs. 15,637) while diverging sharply on every intermediate metric.

This document specifies the requirements for a **decision-grade diagnostic**: an analysis whose output is not a dashboard but an owned, dated, defensible budget-allocation decision, plus a root-cause hypothesis specific enough to be tested in the following sprint.

### 1.2 Why now

Quarterly budget planning required a scaling decision. Deferring it meant either (a) splitting budget evenly and knowingly funding the less efficient campaign, or (b) deciding on the headline metric alone — which was tied. Both options carried a compounding cost: at the observed **12.3% cost-per-purchase gap**, allocating incrementally to the wrong campaign burns roughly **$8.4K per month** in avoidable acquisition cost.

### 1.3 Strategic alignment

| Company objective | How this work contributes |
|---|---|
| Improve blended CAC efficiency | Directly identifies the lower-CAC channel and quantifies the gap |
| Build an experimentation culture | Establishes a reusable experiment-design and readout template |
| Reduce funnel friction | Localises the single largest conversion leak to a specific stage |

---

## 2. Problem Statement

> **The headline metric cannot break the tie, and the intermediate metrics contradict each other.**

| Signal | Says | Direction |
|---|---|---|
| Purchase volume | 15,683 vs. 15,637 | **Tie** |
| Click-through rate | 4.86% vs. 8.09% (p < 0.001) | **Scale Test** |
| Purchase rate per impression | 0.477% vs. 0.699% (p < 0.001) | **Scale Test** |
| Cost per purchase | $4.38 vs. $4.92 | **Scale Control** |
| Cost per add-to-cart | $1.76 vs. $2.91 | **Scale Control** |
| Add-to-cart rate per click | 24.43% vs. 14.61% (p < 0.001) | **Scale Control** |

A decision made on any single row above is defensible in isolation and wrong in aggregate. The problem this PRD addresses is therefore **not "which campaign performs better"** — it is **"what framework resolves genuinely conflicting evidence into a single decision, and what does that framework say?"**

### 2.1 Root-cause hypotheses entering the work

| ID | Hypothesis | Testable via |
|---|---|---|
| H-A | Test's traffic is lower quality (clicks are accidental / low-intent) | Search-stage conversion — if traffic were junk, search rate would collapse |
| H-B | Test's landing experience fails to convert otherwise-good traffic | Stage-over-stage funnel isolation |
| H-C | Test's media buy is structurally more expensive per unit of attention | CPM, reach rate, frequency comparison |

*Outcome: H-A rejected, H-B and H-C both confirmed. See [04-results-readout.md](04-results-readout.md).*

---

## 3. Users & Stakeholders

### 3.1 End users of the analysis (internal)

| Persona | Role | Need | Jobs-to-be-done |
|---|---|---|---|
| **Growth Lead** | Decision owner | A single ranked recommendation with quantified downside | "When I set next quarter's budget split, I need to know which campaign compounds efficiency so I don't lock in avoidable CAC." |
| **Performance Marketer** | Executor | Stage-level diagnostics, not a single score | "When a campaign underperforms, I need to know whether to change creative, targeting, or the landing page." |
| **Web Engineer** | Implementer | A specific, scoped hypothesis | "When asked to fix a funnel leak, I need the exact stage and the target rate so I can scope the work." |
| **Finance Partner** | Approver | Annualised $ impact and confidence level | "When I approve a reallocation, I need the expected saving and the risk that it doesn't materialise." |
| **Data Scientist** | Reviewer | Method transparency — tests, denominators, corrections | "When I sign off on a readout, I need to verify the statistics are appropriate and honestly reported." |

### 3.2 Affected end customers (external)

Prospective purchasers arriving from paid social. The add-to-cart leak represents a **degraded experience for the Test cohort** — users who clicked with intent and did not find a path to purchase. This is framed as a customer-experience defect, not only a spend inefficiency.

---

## 4. Goals & Success Criteria

### 4.1 Goals

| ID | Goal | Success metric | Result |
|---|---|---|---|
| G1 | Determine which campaign is more capital-efficient | A recommendation with stated confidence and quantified gap | ✅ Control; $8.4K/mo, directional (CPP p = 0.165) |
| G2 | Localise the primary conversion leak to one funnel stage | One stage identified with statistical support | ✅ Add-to-cart; −9.82pp of clicks, p < 0.001 |
| G3 | Produce a testable root-cause hypothesis | A follow-up experiment specified end-to-end | ✅ Landing-page isolation test, [02](02-experiment-design.md) |
| G4 | Establish a leading indicator for ongoing monitoring | One watch metric with an alert threshold | ✅ Cost per add-to-cart, alert > $2.00 |
| G5 | Make the analysis reproducible and auditable | Notebook + documented method + published dashboard | ✅ See repo root |

### 4.2 Non-goals

Explicitly **out of scope**, to prevent scope creep and to be honest about what this analysis cannot support:

- ❌ **Causal attribution of revenue.** No revenue, AOV, margin, or LTV data exists in the dataset. Any $ figure in the case study is an efficiency calculation on spend, not a profit claim.
- ❌ **Creative-level analysis.** The export has no ad-, placement-, or audience-level breakdown; the CPM finding can name the symptom but not the specific misconfiguration.
- ❌ **User-level or cohort analysis.** The data is daily aggregate. No retention, repeat-purchase, or segment reads are possible.
- ❌ **Multi-touch attribution.** Single-channel, last-touch data only. No claim is made about incrementality versus organic baseline.
- ❌ **Recommending a permanent shutdown of Test.** Deliberately excluded — Finding 3 (59.13% cart→purchase) makes shutdown the wrong call.
- ❌ **Rebuilding the landing page in this cycle.** The diagnostic scopes the fix; implementation is a separate, sized initiative.

---

## 5. Requirements

Prioritised with **MoSCoW**. All Must-haves shipped.

### 5.1 Must have

| ID | Requirement | Acceptance criteria | Status |
|---|---|---|---|
| R1 | Data-quality audit before any inference | Nulls, schema anomalies, and date-range parity documented; treatment of every anomaly stated | ✅ |
| R2 | Stage-over-stage funnel for both arms | 7 stages, each expressed as % of the immediately preceding stage, per campaign | ✅ |
| R3 | Hypothesis tests on all primary rate metrics | Test choice justified; p-value, 95% CI, and effect size reported for each | ✅ |
| R4 | Multiple-comparison control | Family-wise correction applied and its effect on conclusions stated | ✅ Bonferroni, α = 0.0125 |
| R5 | Explicit denominator on every rate metric | No rate published without its denominator named | ✅ |
| R6 | Full cost-efficiency ladder | CPM → CPC → cost/search → cost/cart → CPP for both arms | ✅ |
| R7 | One-page decision memo | Recommendation, options considered, trade-offs, owner, date | ✅ [05](05-decision-memo.md) |
| R8 | Documented limitations | Every threat to validity that could change the conclusion, stated plainly | ✅ [08](08-limitations-and-learnings.md) |

### 5.2 Should have

| ID | Requirement | Status |
|---|---|---|
| R9 | Stakeholder-facing BI dashboard for self-serve exploration | ✅ Tableau, embedded via GitHub Pages |
| R10 | Retrospective power analysis / MDE confirmation | ✅ [02](02-experiment-design.md) |
| R11 | 95% CI forest plot visualising all tests at once | ✅ Notebook |
| R12 | RICE-prioritised follow-up backlog | ✅ [06](06-roadmap-and-gtm.md) |
| R13 | Reproducible environment specification | ✅ `requirements.txt` |

### 5.3 Could have

| ID | Requirement | Status |
|---|---|---|
| R14 | Sequential / always-valid testing to enable early stopping | ⬜ Deferred — retrospective analysis, no live assignment to stop |
| R15 | CUPED variance reduction using pre-period covariates | ⬜ Deferred — no pre-period data in export |
| R16 | Bayesian posterior on the CPP difference | ⬜ Deferred — proposed in [08](08-limitations-and-learnings.md) as the better tool given n = 30/arm |
| R17 | Automated daily refresh of the metric layer | ⬜ Requires the production instrumentation in [03](03-metrics-framework.md) |

### 5.4 Won't have (this cycle)

R18 Landing-page redesign · R19 Creative production · R20 Budget execution in the ad platform · R21 Attribution-model rework.

---

## 6. Constraints & Assumptions

### 6.1 Constraints

| Constraint | Impact on the work |
|---|---|
| **Daily-aggregate data only** | Cannot compute user-level conversion, cannot verify independence of observations. Drives the primary caveat in [08](08-limitations-and-learnings.md). |
| **No revenue or margin data** | All efficiency claims are cost-side. No ROAS or contribution-margin conclusion is offered. |
| **n = 30 daily observations per arm** | Limits power for the daily-level t-test on cost per purchase — the likely reason CPP fails significance despite a consistent direction. |
| **Unequal impression volumes** (3.29M vs. 2.24M) | Arms were not impression-balanced; delivery differences are a confound, not a controlled variable. |
| **No pre-period baseline** | Rules out CUPED and difference-in-differences. |
| **Retrospective analysis** | Metrics and stopping rules were defined after data collection; [02](02-experiment-design.md) documents them as they *should* have been pre-registered. |

### 6.2 Assumptions

| ID | Assumption | Risk if wrong | Validation |
|---|---|---|---|
| A1 | The two campaigns targeted comparable audiences | High — a targeting difference confounds everything | Partially falsified: reach-rate and frequency gaps indicate the audiences were **not** equivalent. Reported as Finding 4 rather than assumed away. |
| A2 | Funnel stages are strictly sequential | Medium — non-sequential events distort stage-over-stage rates | Directionally supported: stage volumes decrease monotonically after Reach in both arms |
| A3 | Mean-imputing 1 null Control row does not shift conclusions | Low — 1 of 30 rows, ~3.3% | Effect is within rounding on 30-day aggregates; flagged in [08](08-limitations-and-learnings.md) |
| A4 | The 30-day window is free of major seasonality/promo distortion | Medium — a promo spike in one arm would bias results | Both arms ran the same calendar window, so shared seasonality affects both equally |
| A5 | Platform-reported metrics are accurate and consistently defined across arms | Medium | Unverifiable from the export; accepted as a standing caveat |

---

## 7. Release & Rollout

| Phase | Deliverable | Audience | Status |
|---|---|---|---|
| 0 | Data-quality memo | Data Science | ✅ |
| 1 | Funnel diagnostic + statistical readout | Growth, Performance Marketing | ✅ [04](04-results-readout.md) |
| 2 | Decision memo + sign-off | Growth Lead, Finance | ✅ [05](05-decision-memo.md) |
| 3 | Self-serve dashboard | All stakeholders | ✅ [Live](https://alpken.github.io/A_B_Testing_Kaggle_Dst/) |
| 4 | Follow-up experiment brief | Web Engineering, Performance Marketing | ✅ [02 §7](02-experiment-design.md) |
| 5 | Monitoring + alerting on watch metric | Growth | ⬜ Pending instrumentation |

---

## 8. Open Questions

| # | Question | Owner | Blocks |
|---|---|---|---|
| Q1 | Do the two campaigns share a landing page, or does Test use a variant? | Performance Marketing | Root-cause confirmation — this is the single highest-value unknown |
| Q2 | What drives Test's 64.5% CPM premium — audience narrowness, placement mix, or bid strategy? | Performance Marketing | Media-efficiency workstream |
| Q3 | Is AOV comparable across arms? | Finance / Data | Whether cost-efficiency conclusions survive a revenue view — Test's higher-intent users could carry higher AOV |
| Q4 | Can user-level event data be recovered for this window? | Data Engineering | Upgrading from aggregate to user-level inference |
| Q5 | Was there any mid-flight change to either campaign's configuration? | Performance Marketing | Validity of treating the 30 days as one stable regime |

---

## 9. Appendix — Glossary

| Term | Definition |
|---|---|
| **CPM** | Cost per mille — cost per 1,000 impressions. Media-cost efficiency. |
| **CPC** | Cost per click. |
| **CPP / CPA** | Cost per purchase / cost per acquisition. |
| **CTR** | Click-through rate — clicks ÷ **impressions**. |
| **Reach rate** | Unique users reached ÷ impressions. Inverse of frequency. |
| **Frequency** | Impressions ÷ reach — average exposures per user. |
| **OEC** | Overall Evaluation Criterion — the single metric an experiment is judged on. |
| **MDE** | Minimum Detectable Effect — smallest effect a design can reliably detect. |
| **Guardrail metric** | A metric that must not degrade, even if the primary metric improves. |
| **MoSCoW** | Must / Should / Could / Won't-have prioritisation. |
| **RICE** | Reach × Impact × Confidence ÷ Effort prioritisation score. |
| **pp** | Percentage point — absolute difference between two percentages. |
