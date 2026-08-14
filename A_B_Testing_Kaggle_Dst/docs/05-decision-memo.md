# Decision Memo — Paid Acquisition Budget Allocation

| | |
|---|---|
| **To** | Growth Lead · Finance Partner |
| **From** | Product Manager (Growth) |
| **CC** | Performance Marketing · Web Engineering · Data Science |
| **Date** | 30 Aug 2019 |
| **Re** | Next-quarter budget allocation between Control and Test campaigns |
| **Decision required by** | Start of next budget cycle |
| **Type** | ⚠️ Reversible — budget allocation can be unwound within days |
| **Supporting analysis** | [Results Readout](04-results-readout.md) · [Experiment Design](02-experiment-design.md) |

---

> ## ⚠️ SUPERSEDED — see [09 — Robustness Deep-Dive](09-robustness-deep-dive.md)
>
> This memo was written on **campaign-level aggregates**. Re-running the analysis on **row-level daily data** invalidated its central claim: the cost-per-purchase gap is **+2.2% at matched daily spend, not +12.3%**, Control wins CPP on **exactly 15 of 30 days** (paired Wilcoxon p = 0.46), and reallocating is self-defeating because CPP rises **+36%** with spend in Control's own data.
>
> **The revised recommendation is to repair Test rather than reallocate away from it** — worth ~31× the reallocation prize on the same budget. The funnel and CPM findings below are unaffected and were strengthened.
>
> This memo is retained unedited as a record of the decision as it was actually made. That is the point of a decision log.

---

## Recommendation

> ### 1. Hold incremental budget on **Control**.
> ### 2. Do **not** shut down Test. Re-test it with the landing page isolated.
> ### 3. Open a parallel workstream on Test's media cost.

**Confidence: Moderate-high on the allocation. Moderate on the root cause.** The primary metric did not reach significance; this recommendation rests on a directionally consistent pattern across the cost ladder plus two highly significant funnel metrics. The stated confidence is deliberate — see [Where I could be wrong](#where-i-could-be-wrong).

---

## The situation in five numbers

| | Control | Test | |
|---|---:|---:|---|
| Purchases | 15,683 | 15,637 | **Parity** (−0.3%) |
| Spend | $68,653 | $76,892 | Test **+12.0%** |
| Cost per purchase | **$4.38** | $4.92 | Test **+12.3%** |
| Effective CPM | **$20.89** | $34.37 | Test **+64.5%** |
| Add-to-cart rate (of clicks) | **24.43%** | 14.61% | Test **−40% relative** |

**Same output. 12% more input. The reason is a 64.5% media-cost premium plus a mid-funnel leak.**

---

## Why

**1. Test buys the same result for more money.** Identical purchase volume on 12% more spend. At observed levels the gap is **~$8.4K/month — ~$101K annualised**. Reallocating Test's $76,892 at Control's CPP would have produced **~17,565 purchases instead of 15,637 (+1,928, +12.3%)**.

**2. The cost ladder points one way at every rung that matters.** CPM +64.5%, cost per search +2.8%, cost per add-to-cart +65.2%, cost per purchase +12.3%. Only CPC is tied (−1.2%). Four of five rungs favour Control; none favours Test.

**3. The funnel identifies a specific, fixable defect.** Test loses **9.82pp of clicks at add-to-cart** (p < 0.001) — the largest gap in the funnel. Critically, **search-stage conversion is at parity** (41.75% vs. 40.10%), which rules out low-quality traffic. These users arrived with intent and stalled at an identifiable step.

**4. Scaling Test would likely have breached a guardrail.** Test's reach rate is **71.72%**, with only 6.7pp of headroom above the 65% floor, at an elevated 1.39× frequency. Scaling a narrow audience typically drives reach rate down and frequency up. **This argument is independent of cost** and holds even if the cost finding is wrong.

**5. Test is worth keeping because of its best-in-class checkout.** Test's **cart→purchase rate is 59.13% vs. Control's 40.21%** — 47% better. Test acquires higher-intent users and loses them mid-funnel. That is an optimisation target, not a failure.

---

## Options considered

| Option | Case for | Case against | Verdict |
|---|---|---|---|
| **A — Scale Test** | Wins CTR (+3.23pp) and purchase-rate-per-impression (+0.22pp), both p < 0.001. Best checkout conversion in the account. | Per-impression efficiency ≠ per-dollar efficiency. 64.5% CPM premium; would likely breach the reach-rate guardrail. Compounds a 12.3% CPP penalty monthly. | ❌ Rejected |
| **B — Scale Control, kill Test** | Cleanest allocation; removes the CPM premium entirely. | Discards a campaign with a 59.13% checkout rate and a diagnosed, likely-fixable defect. Destroys the option value. | ❌ Rejected |
| **C — Hold Control, re-test Test** ✅ | Captures the efficiency gain now; preserves Test's upside; the follow-up test costs **887 clicks/arm (< 1 day of traffic)**. | Requires engineering capacity for the landing test. Defers a permanent answer by one cycle. | ✅ **Recommended** |
| **D — Split budget evenly, gather more data** | Maximally cautious; more data would resolve the CPP significance question. | Knowingly funds the less efficient campaign at ~$8.4K/month while the funnel evidence is already conclusive at p < 0.001. Pays for information already in hand. | ❌ Rejected |
| **E — Scale Control aggressively, pause Test** | Fastest efficiency capture. | Auction saturation risk is unquantified; pausing loses the learning vehicle and the creative that wins on engagement. | ❌ Rejected |

**Why C over D specifically.** Option D is the tempting "wait for significance" choice. But the *funnel* evidence is already decisive at p < 0.001 with narrow intervals — only the *cost* metric is imprecise. Waiting buys precision on a metric whose direction is corroborated by four other rungs of the ladder, at a cost of ~$8.4K/month. **Option C acts on what is known and tests what is not.**

---

## What we are asking for

| # | Ask | Owner | Timeline | Cost |
|---|---|---|---|---|
| 1 | Consolidate incremental budget into Control | Performance Marketing | Next sprint | None — reallocation |
| 2 | Build the 2×2 landing-isolation test ([EXP-NEXT-LANDING-ISOLATION-01](02-experiment-design.md#8-follow-up-experiment-brief)) | Web Engineering | 30 days | ~1 sprint of eng capacity |
| 3 | Audit Test's audience/placement configuration | Performance Marketing | 30 days | Analyst time |
| 4 | Instrument cost-per-add-to-cart alerting at $2.00 | Growth / Data | 2 weeks | Minor |
| 5 | Add user-level event tracking and order revenue | Data Engineering | Next quarter | Scoped separately — [03 §6](03-metrics-framework.md#6-production-instrumentation-target-state) |

---

## Success criteria & review

| Metric | Target | Review |
|---|---|---|
| Blended cost per purchase | ≤ $4.38 at increased spend | Weekly |
| Cost per add-to-cart (watch metric) | < $2.00 | Weekly, alerted |
| Control reach rate | ≥ 75% as spend scales | Weekly |
| Landing-test result | Arm C cart rate ≥ 20% of clicks | Day 14 of test |
| Test CPM gap | < 20% vs. Control | 30 days |

**Decision review date: 30 days.** Revisit immediately if (a) Control's CPP rises above $4.38 as spend scales — the auction-saturation risk, (b) the landing test confirms the root cause, or (c) Test's CPM gap closes materially.

---

## Where I could be wrong

Stated plainly, because the recommendation should be judged with these in view.

| # | Risk to this recommendation | Why it matters | How we would know |
|---|---|---|---|
| 1 | **The primary metric is not significant.** CPP p = 0.165, 95% CI [−$0.35, +$2.15] — the interval admits Test being *cheaper*. | This is the single biggest weakness. The cost case is directional, corroborated, and **not proven**. | Pooled-aggregate CPP with bootstrapped CIs; extend to 60–90 days |
| 2 | **No revenue or AOV data.** Test's higher-intent users (59.13% checkout) may spend more per order. | If Test's AOV is >12.3% higher, **Control's cost advantage disappears entirely and the ranking inverts.** Genuinely unresolved. | Join order revenue to acquisition events — [Q3](01-product-requirements.md#8-open-questions) |
| 3 | **No user-level randomisation.** Arms are different populations chosen by the platform's delivery algorithm. | Cannot separate creative effects from audience composition. All claims are associational. | The 2×2 test with user-level assignment |
| 4 | **If CPMs were equal, Test would win.** At Control's CPM, Test's spend implies ~25,700 purchases. | The decision is contingent on the CPM gap persisting. **It is a media-cost decision more than a creative-quality decision.** | Monitor Test's CPM gap; revisit if < 20% |
| 5 | **Auction saturation is unquantified.** Control's $4.38 CPP was achieved at $68,653 of spend. | Marginal CPP typically rises with spend. The efficiency gain may not scale linearly. | Weekly CPP tracking as budget increases |

**Recorded dissent (Performance Marketing):** Test's per-impression metrics are significantly better and its creative is the stronger asset; the CPM premium may be a fixable configuration issue rather than a structural property. → **Acknowledged and accommodated:** this is precisely why the recommendation is *hold and re-test* rather than *kill*, and why ask #3 exists as an independent workstream.

---

## Sign-off

| Role | Name | Decision | Date |
|---|---|---|---|
| Product Manager | — | Recommended | 30 Aug 2019 |
| Growth Lead | — | ✅ Approved | — |
| Finance Partner | — | ✅ Approved (reversible, no incremental spend) | — |
| Performance Marketing | — | ✅ Approved with dissent recorded | — |
| Data Science | — | ✅ Method reviewed; concurs that CPP is inconclusive and the tie-breaker is appropriately applied | — |
