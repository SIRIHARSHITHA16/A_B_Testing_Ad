# Experiment Design & Power Analysis

| Field | Value |
|---|---|
| **Experiment ID** | EXP-2019-08-PAID-FUNNEL-01 |
| **Type** | Two-arm A/B comparison, paid acquisition campaign |
| **Status** | ✅ Concluded — decision shipped |
| **Duration** | 30 days · 01–30 Aug 2019 |
| **Arms** | Control Campaign (A) · Test Campaign (B) |
| **Traffic split** | Not controlled — see [§3](#3-randomisation--assignment) |
| **Owner** | Product Manager (Growth) |
| **Statistical reviewer** | Data Science |

> **Documentation note.** This analysis was **retrospective** — the data was collected before the metric hierarchy and decision rules were written. This document records the design as it *should have been pre-registered*, and flags every place where the retrospective nature weakens a conclusion. Presenting a retrofitted design as a pre-registration would be the single most misleading thing this case study could do; instead, the gap is treated as a finding in its own right ([§9](#9-design-critique--what-pre-registration-would-have-changed)).

---

## 1. Hypotheses

### 1.1 Primary hypothesis

> **H₁:** The Test Campaign's creative and targeting produce a higher purchase rate than Control at equal or lower cost per purchase.

| | Statement |
|---|---|
| **Null (H₀)** | There is no difference in purchase rate or cost per purchase between arms. |
| **Alternative (H₁)** | Test differs from Control on purchase rate and/or cost per purchase. |
| **Tails** | **Two-sided.** Chosen deliberately: the business case for Test was plausible in both directions, and a one-sided test would have inflated the apparent significance of the outcome we hoped for. |
| **α** | 0.05, Bonferroni-adjusted to **0.0125** across the 4-test family ([§6](#6-multiple-comparison-control)) |
| **Power target** | 0.80 |

### 1.2 Secondary hypotheses

| ID | Hypothesis | Metric | Result |
|---|---|---|---|
| H₂ | Test's creative drives higher engagement | Click-through rate (clicks ÷ impressions) | ✅ Confirmed — Test +3.23pp, p < 0.001 |
| H₃ | Engagement gains persist to mid-funnel intent | Add-to-cart rate (carts ÷ clicks) | ❌ **Rejected in Test's direction** — Test −9.82pp, p < 0.001 |
| H₄ | Cost efficiency is comparable between arms | Cost per purchase (daily) | ⚪ Inconclusive — p = 0.165, CI spans zero |

### 1.3 Root-cause hypotheses (diagnostic, not inferential)

| ID | Hypothesis | Discriminating evidence | Verdict |
|---|---|---|---|
| H-A | Test's clicks are low-intent / accidental | If true, the **search** stage would collapse. It did not — 40.10% vs. 41.75%, near parity. | ❌ **Rejected** |
| H-B | Test's landing experience fails to convert good traffic | Add-to-cart is the single widest stage gap (−19.43pp stage-over-stage) while adjacent stages hold | ✅ **Supported** |
| H-C | Test's media buy is structurally costlier per unit attention | CPM +64.5%, reach rate −9.37pp, frequency 1.39× vs. 1.23× | ✅ **Supported** |

> **Why H-A mattered most.** Rejecting it is what makes the recommendation *re-test* rather than *shut down*. Had the search stage collapsed alongside add-to-cart, the diagnosis would have been traffic quality — an argument for killing the campaign. The near-parity at search is the load-bearing evidence for a fixable, localised defect.

---

## 2. Overall Evaluation Criterion (OEC)

A single metric must arbitrate, or conflicting signals produce a stalemate — exactly the situation described in the [PRD](01-product-requirements.md#2-problem-statement).

### 2.1 OEC selection

**Chosen OEC: Cost per Purchase (CPP) = Spend ÷ Purchases**

| Candidate OEC | Why considered | Why not chosen |
|---|---|---|
| Purchase volume | The ultimate business outcome | **Not normalised for spend.** With arms at 15,683 vs. 15,637 it is a tie by construction, and it rewards simply spending more. |
| Purchase rate per impression | Statistically clean, large n | **Ignores cost.** Test wins this (0.699% vs. 0.477%) yet is the worse investment — it makes exactly the wrong call. |
| Click-through rate | Fast-moving, high signal | **A means, not an end.** Test wins by 67% relative and still loses. This is the vanity-metric trap the whole analysis exists to avoid. |
| **Cost per Purchase** | **Ties spend to outcome — the actual budget-allocation question** | Chosen. Weakness: noisy at n = 30 daily observations, which is precisely what happened (p = 0.165). |
| ROAS / contribution margin | The theoretically correct OEC | **Impossible** — no revenue, AOV, or margin data exists. Documented as a non-goal. |

### 2.2 OEC decision rule (as it should have been pre-registered)

```
IF   CPP_test < CPP_control  AND  p < 0.0125  AND  no guardrail breach
THEN scale Test
ELIF CPP_control < CPP_test  AND  p < 0.0125  AND  no guardrail breach
THEN scale Control
ELSE  → INCONCLUSIVE on the OEC
      → fall back to the pre-declared tie-breaker hierarchy (§2.3)
```

**Actual path taken:** CPP direction favoured Control but **p = 0.165 → INCONCLUSIVE**. The tie-breaker hierarchy therefore decided the outcome, which is why the [Decision Memo](05-decision-memo.md) frames the recommendation as *directional* rather than *proven*.

### 2.3 Tie-breaker hierarchy

Applied in order when the OEC is inconclusive:

1. **Directional consistency across the cost ladder.** All five cost metrics must point the same way. → Control favoured on 4 of 5 (CPM, cost/search, cost/cart, CPP); CPC effectively tied at −1.2%. **Passes.**
2. **Significant mid-funnel intent metric.** → Add-to-cart rate favours Control, p < 0.001. **Passes.**
3. **Downside asymmetry.** Which error is more expensive to unwind? → Scaling a high-CPM campaign compounds monthly and is slow to reverse; under-funding a fixable campaign costs one test cycle. **Favours Control.**
4. **Reversibility.** → Budget reallocation is reversible within days; brand/creative commitments are not. **Favours the lower-risk allocation.**

---

## 3. Randomisation & Assignment

> ⚠️ **This is the design's most serious weakness, and it is structural rather than fixable in analysis.**

| Design dimension | Ideal | Actual | Consequence |
|---|---|---|---|
| **Randomisation unit** | User (stable hashed ID) | **Campaign** — assignment made by the ad platform's delivery algorithm | Users were never randomised. Arms are two *populations*, not two random samples of one population. |
| **Unit of analysis** | User | **Campaign-day** (60 rows) | Analysis unit ≠ randomisation unit → the classic mismatch that understates variance. |
| **Split ratio** | 50/50 balanced | 3.29M vs. 2.24M impressions (**59.5% / 40.5%**) | Unequal exposure; ratio itself is an outcome of platform delivery, not a design choice. |
| **Assignment mechanism** | Deterministic hash, pre-committed | Auction / delivery optimisation | **Selection effect:** the platform actively optimised *who* saw each campaign. |
| **Sample ratio mismatch (SRM) check** | Mandatory pre-analysis gate | Not applicable — imbalance is expected here, not a bug | Cannot use SRM as a validity check, removing a standard safeguard. |

### 3.1 Why this matters for interpretation

The platform's delivery algorithm chose different audiences for each arm. Test's **71.72% reach rate** and **1.39× frequency** versus Control's **81.09%** and **1.23×** are direct evidence of this: Test reached a narrower audience more often. The observed differences are therefore **campaign effects confounded with audience effects**, and no statistical adjustment available in aggregate data can separate them.

**How the conclusions are stated in light of this:** as *associational* — "the Test configuration, as delivered, was less cost-efficient" — never as *causal* — "Test's creative causes lower cart rates." The [follow-up experiment](#8-follow-up-experiment-brief) exists specifically to convert the leading hypothesis into a causal claim by controlling the landing variable directly.

---

## 4. Statistical Test Selection

| Metric | Data type | Test | Why this test |
|---|---|---|---|
| Purchase rate (purchases ÷ impressions) | Proportion | **Two-proportion Z-test** | Large n (> 2M per arm); normal approximation of the binomial is comfortably valid (np and n(1−p) ≫ 10) |
| Click-through rate (clicks ÷ impressions) | Proportion | **Two-proportion Z-test** | Same rationale |
| Add-to-cart rate (carts ÷ clicks) | Proportion | **Two-proportion Z-test** | Same rationale; n > 159K per arm |
| Cost per purchase | Continuous, daily | **Welch's t-test** | Unequal variances between arms; Welch does not assume homoscedasticity. Student's t would be anti-conservative here. |

### 4.1 Reporting standard

Every test reports **four** quantities, not one:

| Quantity | Purpose | Why it is non-negotiable |
|---|---|---|
| **p-value** | Evidence against H₀ | Necessary but insufficient — says nothing about magnitude |
| **95% confidence interval** | Plausible range of the true effect | The actual decision input. Whether the interval crosses zero *and* whether its whole range is business-relevant. |
| **Effect size** (Cohen's h / d) | Standardised magnitude | At n > 2M, trivial differences reach p < 0.001. Effect size is the guard against significance theatre. |
| **Absolute difference in pp** | Business interpretability | Stakeholders act on "+3.23pp", not on "z = 163" |

### 4.2 Justification: why effect size is load-bearing here

With **2.24M–3.29M impressions per arm**, the purchase-rate test achieves p < 0.001 on an absolute difference of **0.22pp**. Statistical significance at this sample size is nearly automatic and therefore nearly uninformative. The 95% CI of **[+0.21pp, +0.23pp]** is what makes the finding trustworthy: the interval is *narrow*, which means the estimate is precise — not merely non-zero.

---

## 5. Power Analysis & Minimum Detectable Effect

Computed retrospectively to verify the design could detect a business-relevant effect.

**Parameters:** α = 0.05 (two-sided) · power = 0.80 · z<sub>α/2</sub> = 1.960 · z<sub>β</sub> = 0.842

$$n_{\text{per arm}} = \frac{(z_{\alpha/2} + z_{\beta})^2 \cdot [p_1(1-p_1) + p_2(1-p_2)]}{(p_2 - p_1)^2}$$

### 5.1 Primary funnel metric — Add-to-Cart Rate (baseline 24.43% of clicks)

| Relative MDE | Absolute MDE | Required n / arm | Days at Control's 5,321 clicks/day | Powered? |
|---:|---:|---:|---:|:---:|
| 3% | 0.73pp | 54,494 | ~10 | ✅ |
| **5%** | **1.22pp** | **19,744** | **~4** | ✅ |
| 10% | 2.44pp | 5,012 | ~1 | ✅ |
| 15% | 3.66pp | 2,260 | < 1 | ✅ |

**Observed n:** Control 159,623 clicks · Test 180,970 clicks.
**Conclusion:** the design was powered to detect a **relative effect as small as ~3%**. The observed effect was **−40% relative (−9.82pp)** — roughly 13× the MDE at 3%. This finding is not power-limited by any margin.

### 5.2 Secondary metric — Click→Purchase Rate (baseline 9.83%)

| Relative MDE | Required n / arm | Days | Powered? |
|---:|---:|---:|:---:|
| 5% | 58,873 | ~11 | ✅ |
| 10% | 15,033 | ~3 | ✅ |
| 15% | 6,820 | ~1 | ✅ |

### 5.3 Where power actually failed — Cost per Purchase

The proportion tests are massively over-powered; the **cost test is under-powered**, and this asymmetry explains the entire inconclusive result.

| Factor | Value | Effect |
|---|---|---|
| Unit of analysis | Campaign-**day** | n = 30 per arm, not 2M |
| Observed mean difference | ~$0.54 | Small relative to daily variance |
| 95% CI | **[−$0.35, +$2.15]** | Width ≈ $2.50 — far too wide to resolve a $0.54 effect |
| Result | **p = 0.165** | Inconclusive |

> **Diagnosis.** CPP is not less real than the other findings — it is *less precisely measured*. The proportion tests aggregate millions of events; the cost test has 30 noisy daily ratios. Collapsing spend and purchases to a daily ratio discards nearly all the available information.
>
> **Fixes, in order of preference:** (1) compute CPP on the pooled aggregate with bootstrapped CIs rather than a mean-of-daily-ratios; (2) extend duration to ~60–90 days per arm; (3) adopt a Bayesian posterior on the difference, which reports "84% probability Control is cheaper" instead of a binary verdict that discards a real directional signal. See [08 §3](08-limitations-and-learnings.md).

---

## 6. Multiple-Comparison Control

Four tests on one dataset inflate family-wise error to **1 − (1 − 0.05)⁴ ≈ 18.5%**.

**Correction applied: Bonferroni.** α<sub>adjusted</sub> = 0.05 / 4 = **0.0125**

| Test | p-value | vs. α = 0.05 | vs. α = 0.0125 | Conclusion changed? |
|---|---:|:---:|:---:|:---:|
| Purchase rate | < 0.001 | ✅ | ✅ | No |
| Click-through rate | < 0.001 | ✅ | ✅ | No |
| Add-to-cart rate | < 0.001 | ✅ | ✅ | No |
| Cost per purchase | 0.165 | ❌ | ❌ | No |

**Result: no conclusion changes under correction.** The three significant results have p-values orders of magnitude below even the adjusted threshold, and the inconclusive result is nowhere near either.

> **Method note.** Bonferroni is deliberately conservative and its power cost is irrelevant here — the significant effects are enormous relative to the threshold. Had any p-value landed between 0.0125 and 0.05, **Benjamini–Hochberg** (FDR control) would have been the better choice, trading a controlled false-discovery rate for meaningfully more power.

---

## 7. Guardrail Metrics & Stopping Rules

### 7.1 Guardrails (as they should have been pre-registered)

Metrics that must not degrade, even if the OEC improves. A breach halts the experiment regardless of primary-metric performance.

| Guardrail | Threshold | Rationale | Observed |
|---|---|---|---|
| Cost per purchase | No arm > 125% of the other | Prevents scaling into runaway CAC | ✅ Test at 112.3% of Control — within threshold |
| Daily spend variance | No arm > 150% of planned daily budget | Detects runaway delivery | ✅ Stable across 30 days |
| Reach rate | Not below 65% | Below this, frequency saturates and creative fatigue sets in | ⚠️ Test at **71.72%** — passing but trending toward the floor |
| Frequency | Not above 2.0× | Over-exposure drives fatigue and wasted spend | ✅ Test 1.39×, Control 1.23× |
| Purchase volume | Neither arm < 80% of the other | Prevents optimising rate while destroying volume | ✅ 99.7% parity |

### 7.2 Stopping rules

| Rule | Specification |
|---|---|
| **Minimum duration** | 14 days — covers two full weekly cycles, preventing day-of-week bias |
| **Maximum duration** | 45 days — beyond this, creative fatigue and audience exhaustion confound results |
| **Planned duration** | 30 days ✅ actual |
| **Early stopping for success** | ❌ **Not permitted** under fixed-horizon testing. Peeking at fixed-horizon p-values inflates the false-positive rate substantially; early stopping requires a sequential method (see below). |
| **Early stopping for harm** | ✅ Permitted on any guardrail breach — asymmetric by design, since stopping a harmful arm early is never a false-positive risk worth preserving. |
| **Sequential testing** | Not used. Under a fixed horizon, the only valid readout is at day 30. Adopting **sequential / always-valid inference** (mSPRT or alpha-spending) is the recommended upgrade — it permits continuous monitoring and early stopping without inflating error rates. |

---

## 8. Follow-Up Experiment Brief

The primary output of this analysis: a **causal** test of hypothesis H-B, which the aggregate data can only support associationally.

| Field | Specification |
|---|---|
| **Experiment ID** | EXP-NEXT-LANDING-ISOLATION-01 |
| **Hypothesis** | Test's add-to-cart deficit is caused by the **landing experience**, not the ad creative or audience. Serving Test's creative to a Control-style landing page will recover the add-to-cart rate toward 24% of clicks. |
| **Design** | 2×2 factorial — isolates creative and landing effects *and* their interaction |
| **Arms** | A: Control creative → Control landing (baseline)<br>B: Test creative → Test landing (baseline)<br>**C: Test creative → Control landing (the decisive cell)**<br>D: Control creative → Test landing (confirms landing as the driver) |
| **Randomisation unit** | **User** (stable hashed user ID) — the explicit fix for [§3](#3-randomisation--assignment) |
| **Primary metric (OEC)** | Add-to-cart rate per click |
| **Baseline** | 14.61% (Test arm) |
| **Target MDE** | +5.0pp absolute (14.61% → 19.61%), i.e. recovering ~half the observed gap |
| **Required n** | **887 clicks per arm** at 80% power, α = 0.05. At current volume (~11,350 clicks/day across both campaigns, ~2,840/arm under a 4-way split) that is **under one day of traffic per arm** — the 14-day minimum is driven entirely by the weekly-cycle rule, not by power. Cheap, fast, high-information. |
| **Guardrails** | Cost per purchase, page load time, checkout error rate, bounce rate |
| **Duration** | 14 days minimum (two weekly cycles), regardless of early significance |
| **Decision rule** | If arm C's cart rate ≥ 20% → landing page confirmed as root cause → prioritise landing fix and re-scale Test.<br>If arm C ≈ arm B → creative/audience mismatch is the cause → reallocate permanently to Control. |
| **Instrumentation required** | User-level event tracking on `page_view`, `search`, `view_content`, `add_to_cart`, `purchase` — see [03-metrics-framework.md](03-metrics-framework.md) |

**Parallel workstream (independent of the above):** audit Test's audience and placement configuration against the 64.5% CPM premium, 71.72% reach rate, and 1.39× frequency. This addresses H-C, which the landing test does not touch — see [06-roadmap-and-gtm.md](06-roadmap-and-gtm.md).

---

## 9. Design Critique — What Pre-Registration Would Have Changed

The most useful section of this document for a reviewer assessing experimental judgement.

| # | Gap in the actual design | Consequence | Fix in the next cycle |
|---|---|---|---|
| 1 | **No pre-registered OEC** | With six metrics pointing three directions, any conclusion could be justified after the fact. The tie-breaker hierarchy in [§2.3](#23-tie-breaker-hierarchy) was constructed *after* seeing the data — a real weakness, disclosed rather than hidden. | Commit the OEC and decision rule to the experiment register before launch. |
| 2 | **User-level randomisation absent** | Campaign effects are inseparable from audience effects. Ceilings all causal claims. | Assign on hashed user ID; run an A/A test first to validate the assignment mechanism. |
| 3 | **Analysis unit ≠ randomisation unit** | Understates variance on daily metrics; contributes to the CPP result being simultaneously directionally clear and statistically inconclusive. | Analyse at the randomisation unit, or apply the delta method / cluster-robust standard errors. |
| 4 | **No pre-period baseline** | Rules out CUPED variance reduction, which typically cuts required sample size substantially, and rules out difference-in-differences. | Capture ≥ 14 days of pre-period covariates before launch. |
| 5 | **Guardrails defined retrospectively** | Cannot claim the experiment was safety-monitored in flight. | Encode guardrails as automated alerts at launch. |
| 6 | **Fixed-horizon test with no sequential monitoring** | Nothing valid could be learned before day 30. | Adopt always-valid inference (mSPRT) for continuous monitoring. |
| 7 | **Denominators not standardised up front** | Produced a genuine reporting error: clicks-per-reach (11.28%) was published as "CTR" when true CTR is 8.09%. Caught in review and corrected. | Define every metric as an explicit numerator/denominator pair in the metric layer. See [08 §4](08-limitations-and-learnings.md#4-denominator-discipline--a-corrected-metric). |
| 8 | **No revenue instrumentation** | The correct OEC (contribution margin per acquisition) was unavailable, forcing a cost-only proxy that cannot see AOV differences between arms. | Join order revenue to the acquisition event in the warehouse. |

---

## 10. Sign-off

| Role | Responsibility | Status |
|---|---|---|
| Product Manager | Design, OEC selection, decision rule | ✅ Owner |
| Data Science | Test selection, power analysis, method review | ✅ Reviewed |
| Performance Marketing | Campaign configuration context, guardrail thresholds | ✅ Consulted |
| Growth Lead | Decision authority on budget allocation | ✅ Approved — [05-decision-memo.md](05-decision-memo.md) |
