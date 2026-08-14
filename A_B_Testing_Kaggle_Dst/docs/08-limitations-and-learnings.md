# Limitations, Threats to Validity & Retrospective

| Field | Value |
|---|---|
| **Document type** | Validity assessment & retrospective |
| **Experiment** | EXP-2019-08-PAID-FUNNEL-01 |
| **Owner** | Product Manager (Growth) |
| **Purpose** | State every constraint that could change the conclusion, and what would be done differently |

> **Why this document exists and sits in the artefact set rather than an appendix.** A readout that presents only supporting evidence is a sales pitch. The limitations below are the ones a competent reviewer would find, and two of them (§1 and §2) are serious enough to bound what the analysis can legitimately claim. Naming them is what makes the rest of the case study usable.

---

## 1. The Randomisation Unit Problem

**Severity: 🔴 High — this is the analysis's binding constraint.**

### What happened

| Dimension | Ideal | Actual |
|---|---|---|
| Randomisation unit | User (stable hashed ID) | **Campaign** — assignment made by the ad platform's delivery algorithm |
| Analysis unit | User | **Campaign-day** (60 rows) |
| Assignment mechanism | Deterministic pre-committed hash | Auction / delivery optimisation |
| Split | 50/50 | 59.5% / 40.5% by impressions |

### Why it bounds every conclusion

Users were **never randomised**. The platform's delivery algorithm actively chose *who* saw each campaign, optimising against its own objective. The two arms are therefore **two different populations**, not two random samples of one.

The evidence that this actually happened is in the data:

| Signal | Control | Test | What it shows |
|---|---:|---:|---|
| Reach rate | 81.09% | 71.72% | Test's impressions concentrated on fewer people |
| Frequency | 1.23× | 1.39× | Test showed the same users ~13% more often |
| CPM | $20.89 | $34.37 | Test competed for a more expensive audience |

These are not incidental — they are direct evidence that **the audiences differed**. Every observed difference is therefore a **campaign effect confounded with an audience effect**, and no statistical adjustment available in aggregate data can separate them.

### What this means in practice

| Can claim | Cannot claim |
|---|---|
| "The Test configuration, as delivered, was less cost-efficient" | "Test's creative causes lower add-to-cart rates" |
| "Add-to-cart is where the gap is largest" | "Fixing the landing page will close the gap" |
| "Traffic quality is not the explanation" (search parity) | "Test's users are equivalent to Control's users" |

Every conclusion in [04](04-results-readout.md) is stated **associationally** for this reason. The [follow-up 2×2 experiment](02-experiment-design.md#8-follow-up-experiment-brief) exists specifically to convert the leading hypothesis into a causal claim — which is why it is P0 rather than nice-to-have.

### A second, subtler consequence

**The analysis unit (campaign-day) differs from the randomisation unit.** This mismatch systematically **understates variance** on daily metrics, because it treats 30 correlated daily aggregates as independent observations. It is a direct contributor to the cost test's behaviour discussed in §3. The correct treatments — cluster-robust standard errors or the delta method — require the underlying user-level data.

---

## 2. Missing Revenue Data

**Severity: 🔴 High — this one could invert the recommendation.**

The dataset contains **no revenue, AOV, margin, or LTV field**. Every efficiency claim is therefore cost-side only.

### The specific danger

Test's **cart→purchase rate is 59.13% vs. Control's 40.21%** — its surviving users are demonstrably higher-intent. Higher-intent users frequently carry **higher average order values**.

> **The arithmetic that matters:** Control's cost advantage is **12.3%**. If Test's AOV runs more than ~12.3% above Control's, **Test becomes the more profitable campaign and the recommendation is wrong.**

This is not a remote possibility — a ~12% AOV difference between two audiences is entirely ordinary. It is the single largest unquantified risk in the case study.

### How it is handled

| Action | Where |
|---|---|
| Declared a non-goal up front rather than glossed | [PRD §4.2](01-product-requirements.md#42-non-goals) |
| Raised as an explicit open question | [PRD Q3](01-product-requirements.md#8-open-questions) |
| Logged as risk A2 with a named tell and response | [07 §4.4](07-stakeholder-alignment.md#44-top-three-risks-and-their-tells) |
| Revenue instrumentation prioritised P1 | [Roadmap item 4](06-roadmap-and-gtm.md#2-rice-prioritised-backlog) |
| Recommendation made explicitly reversible | [Decision memo](05-decision-memo.md) |

**The North Star should be contribution margin per acquisition, not purchases per dollar.** Purchases-per-dollar was chosen because it was the best metric *available*, not the best metric. That distinction is stated in [03 §1.1](03-metrics-framework.md#11-why-not-one-of-the-obvious-alternatives).

---

## 3. The Cost Test Was Under-Powered

**Severity: 🟠 Medium-high — it left the primary metric unable to adjudicate.**

### The asymmetry

| Test | Effective n per arm | 95% CI width | Result |
|---|---:|---|---|
| Purchase rate | 2.24M–3.29M impressions | 0.02pp | p < 0.001 ✅ |
| Click-through rate | 2.24M–3.29M impressions | 0.08pp | p < 0.001 ✅ |
| Add-to-cart rate | 160K–181K clicks | 0.54pp | p < 0.001 ✅ |
| **Cost per purchase** | **30 days** | **$2.50** | **p = 0.165** ❌ |

The proportion tests are **massively over-powered** — they detect effects far smaller than anything that matters. The cost test is **under-powered**, and it is the one the decision needed.

### Root cause

Collapsing spend and purchases into a **daily ratio** discards nearly all the information the dataset holds about cost. The proportion tests aggregate millions of events; the cost test averages 30 noisy ratios. The 95% CI of **[−$0.35, +$2.15]** is ~4.6× wider than the $0.54 effect it is trying to resolve.

### Fixes, in order of preference

| # | Fix | Why it helps | Cost |
|---|---|---|---|
| 1 | **Pooled-aggregate CPP with bootstrapped CIs** | Uses total spend ÷ total purchases with resampled intervals instead of a mean-of-daily-ratios — recovers most of the discarded information | Trivial — reanalysis only |
| 2 | **Bayesian posterior on the difference** | Reports "*X*% probability Control is cheaper" instead of a binary verdict that throws away a real directional signal. **The right tool for n = 30.** | Low |
| 3 | Extend duration to 60–90 days per arm | Narrows the interval by ~√2 to √3 | 1–2 months of calendar time |
| 4 | CUPED with pre-period covariates | Typically cuts required sample substantially | Needs pre-period data |

> **The honest framing.** CPP is not *less real* than the funnel findings — it is **less precisely measured**. A fixed-horizon frequentist test on 30 observations converts a consistent directional signal into "inconclusive," which is a limitation of the method, not evidence of no effect. Fix #2 would have produced a materially more useful readout for the same data.

---

## 4. Denominator Discipline — A Corrected Metric

**Severity: 🟡 Low impact, high instructional value — caught in review.**

### The error

An earlier draft of this analysis reported:

> ~~"The Test Campaign achieved an **11.28% click-through rate** vs. 5.99% for Control"~~

Those figures are **clicks ÷ reach**, taken from the funnel table's stage-over-stage column. Click-through rate is conventionally **clicks ÷ impressions**.

| Metric | Denominator | Control | Test | Difference |
|---|---|---:|---:|---:|
| ~~"CTR"~~ *(as originally published)* | Reach | 5.99% | 11.28% | +5.29pp |
| **CTR** *(correct)* | **Impressions** | **4.86%** | **8.09%** | **+3.23pp** |

**The original figure overstated the gap by ~2pp — roughly 64% too large.**

### How it was caught

Reconstructing stage volumes from the published ratios and checking them against the **notebook's own 95% confidence intervals**. The CTR test reported a CI of **[+0.0319, +0.0327]** — centred on **+3.23pp**, not the +5.29pp implied by the 11.28% / 5.99% pair. The published interval and the published rates were mutually inconsistent, and the interval was correct.

| Metric | Reconstructed difference | Published 95% CI | Verdict |
|---|---:|:---:|:---:|
| Purchase rate ÷ impressions | +0.00222 | [+0.0021, +0.0023] | ✅ |
| CTR ÷ impressions | +0.03233 | [+0.0319, +0.0327] | ✅ |
| Cart rate ÷ clicks | −0.09819 | [−0.1009, −0.0955] | ✅ |

### Why it happened, and the fix

Both figures are legitimate metrics; the funnel table and the hypothesis tests simply used **different denominators for the same conceptual stage**, and the label travelled with the wrong number.

**Process fixes now in place:**
1. **Every rate in this repository names its denominator** — see [03 §3](03-metrics-framework.md#3-metric-definitions--explicit-denominators).
2. **Both cart-rate conventions are reported side by side** (−19.43pp of view-content; −9.82pp of clicks) so neither can be mistaken for the other.
3. **A canonical dbt metric layer** is on the roadmap so each metric has exactly one version-controlled definition.
4. **Cross-validation of point estimates against interval estimates** is now a standard readout check — it is what caught this.

> **Neither the conclusion nor the decision changes.** Test still wins CTR significantly; the magnitude is smaller. The reason this is documented rather than quietly fixed is that the *detection method* — checking point estimates against their own confidence intervals — generalises to every future readout.

---

## 5. Data Quality

**Severity: 🟡 Low.**

| Issue | Detail | Treatment | Bias direction |
|---|---|---|---|
| Null row | Control, 05 Aug 2019 — all 7 metric columns null; `Spend` populated ($1,835) | Mean-imputed per column | **Narrows Control's daily variance** → biases *against* CPP significance. Since CPP was already inconclusive, no conclusion changes. Listwise deletion (n = 29 vs. 30) would have been cleaner. |
| Semicolon delimiters | Both source files | Normalised to commas | None |
| Column naming | `# of` prefix on 6 columns | Renamed to a consistent convention | None |
| Date format | `DD.MM.YYYY` strings | Parsed to datetime | None |
| Spend imbalance | $68,653 vs. $76,892 (+12.0%) | All comparisons normalised per-unit | Not a defect — spend is an outcome of delivery |
| Impression imbalance | 3.29M vs. 2.24M (+46.9%) | Reported as Finding 4 rather than adjusted away | See §1 |

**Additionally unverifiable:** whether the platform defines each metric identically across campaigns; whether either campaign's configuration changed mid-flight ([Q5](01-product-requirements.md#8-open-questions)); whether reported figures are deduplicated consistently. These are accepted standing caveats of platform-reported data.

---

## 6. Scope Limitations

Things this analysis **cannot** speak to, stated so no reader over-extends it:

| Limitation | Consequence |
|---|---|
| **No retention or repeat-purchase data** | A campaign with worse CPP but better retention could be the correct investment. A paid-acquisition decision made without retention data is genuinely incomplete. |
| **No incrementality measurement** | Cannot say whether either campaign drove purchases that would not have happened organically. Both CPPs may be overstated as *incremental* CPPs. |
| **Single channel, last-touch** | No view of assisted conversions or cross-channel effects. |
| **No creative, placement, or audience breakdown** | The CPM premium can be named but not attributed to a specific misconfiguration ([Q2](01-product-requirements.md#8-open-questions)). |
| **No segment analysis** | Aggregate data hides heterogeneous effects — Test may win decisively in some segments. Simpson's paradox is unexcluded. |
| **Single 30-day window, no replication** | Internal comparison is fair (shared seasonality); external validity to other periods is unestablished. |
| **No statistical-significance test on the funnel *stage* rates** | Only three rate metrics were formally tested. The stage-over-stage gaps are descriptive. |

---

## 7. Retrospective

### 7.1 What worked

| # | Practice | Why it mattered |
|---|---|---|
| 1 | **Stage-over-stage funnel rather than cumulative conversion** | Cumulative rates would have shown "Test is worse overall." Stage-over-stage localised the leak to **one stage**, turning a vague finding into a testable hypothesis. Highest-leverage analytical choice made. |
| 2 | **Reporting CIs and effect sizes, not just p-values** | At n > 2M, p < 0.001 is nearly automatic. The CIs are what showed the purchase-rate effect was *precise*, and what showed CPP was not. |
| 3 | **Building the full cost ladder instead of jumping to CPP** | Revealed that CPC is a dead heat and that Test's problem *starts* at CPM — the finding that split one problem into two workstreams. |
| 4 | **Checking whether the search stage held** | Rejecting the traffic-quality hypothesis is what changed the recommendation from *kill* to *re-test*. One row in one table, worth more than any other single check. |
| 5 | **Leading the readout with what Test wins** | Kept Performance Marketing engaged, which mattered because they own the CPM audit the plan depends on. |
| 6 | **Cross-validating point estimates against their own CIs** | Caught the denominator error in §4. Now a standard check. |

### 7.2 What I would do differently

| # | Would change | Why | Concrete next action |
|---|---|---|---|
| 1 | **Pre-register the OEC, decision rule, and guardrails before launch** | With six metrics pointing three directions, any conclusion was post-hoc justifiable. The tie-breaker hierarchy was built *after* seeing the data — a real weakness, disclosed rather than hidden. | Experiment register with a pre-registration template ([Roadmap Phase 3](06-roadmap-and-gtm.md#phase-3--scale--institutionalise-days-6190)) |
| 2 | **Randomise on user ID, and run an A/A test first** | The single change that would lift every conclusion from associational to causal | Standard for all future experiments |
| 3 | **Analyse cost on pooled aggregates with bootstrapped CIs, not a mean of daily ratios** | Would likely have resolved the OEC instead of leaving it inconclusive | Reanalysis — trivial cost, high value |
| 4 | **Use a Bayesian posterior for the cost metric** | "84% probability Control is cheaper" is more decision-useful than "not significant" at n = 30 | Adopt for low-n continuous metrics |
| 5 | **Instrument revenue before running the experiment** | The correct OEC was unavailable, leaving the largest risk (§2) unresolvable | P1 in the roadmap |
| 6 | **Define every metric as an explicit numerator/denominator pair up front** | Would have prevented the §4 error entirely | dbt metric layer |
| 7 | **Capture ≥ 14 days of pre-period covariates** | Enables CUPED variance reduction and difference-in-differences | Standard pre-launch step |
| 8 | **Drop the null row instead of mean-imputing it** | Imputation introduced a documented bias for no real benefit at 1/30 rows | Prefer listwise deletion at this scale |
| 9 | **Formally test the funnel stage rates, not just three summary rates** | Stage gaps are currently descriptive; the −19.43pp cart gap deserves an interval | Add stage-level tests to the pipeline |
| 10 | **Add sequential testing** | Nothing valid could be learned before day 30 | mSPRT / alpha-spending capability |

### 7.3 Transferable lessons

| Lesson | Detail |
|---|---|
| **Per-unit efficiency ≠ per-dollar efficiency** | Test won every impression-denominated metric and lost the budget decision. The winning denominator is the one you are constrained by — here, dollars. |
| **A metric that wins by 67% can still be the wrong metric** | CTR favoured Test decisively and would have produced the wrong call. Vanity metrics are not weak signals; they are strong signals about the wrong thing. |
| **Stage-over-stage localises; cumulative obscures** | The same data shows either "Test is worse" or "Test leaks at exactly one stage." Only the second is actionable. |
| **The stage that *doesn't* move is often the most informative** | Search-rate parity carried more decision weight than any gap, because it eliminated an entire class of explanation. |
| **Check your point estimates against your own confidence intervals** | They are computed independently. When they disagree, one of them is wrong — and it is usually not the interval. |
| **Significance and precision are different questions** | Three tests were significant because n was enormous. One was inconclusive because n was 30. Neither fact is about effect size. |
| **State the condition under which you'd be wrong** | "If CPMs were equal, Test wins" and "if Test's AOV is >12.3% higher, the ranking inverts" make a recommendation auditable instead of merely assertive. |

---

## 8. Summary — Confidence in Each Conclusion

| Conclusion | Confidence | Binding limitation |
|---|---|---|
| Purchase volume is at parity | **High** | — |
| Test spent 12% more for that parity | **High** | — |
| Test's creative is more engaging (CTR) | **High** | Magnitude corrected — §4 |
| Test leaks at add-to-cart | **High** | Associational only — §1 |
| Traffic quality is not the cause | **High** | Search rate is a proxy for intent |
| Test's surviving users are highest-intent | **High** | — |
| Test carries a structural media-cost premium | **High** | Cause unattributed — §6 |
| Control is more cost-efficient per purchase | ⚠️ **Moderate** | Not significant — §3 |
| The defect is the landing experience | ⚠️ **Moderate** | Hypothesis pending the 2×2 test — §1 |
| Control is the better *investment* | ⚠️ **Moderate** | **No revenue data — §2** |
