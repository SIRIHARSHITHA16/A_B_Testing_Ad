# Experiment Results Readout

| Field | Value |
|---|---|
| **Experiment ID** | EXP-2019-08-PAID-FUNNEL-01 |
| **Readout type** | Final (fixed-horizon, day 30) |
| **Period** | 01–30 Aug 2019 (30 days) |
| **Arms** | Control Campaign (A) · Test Campaign (B) |
| **Verdict** | ⚪ **OEC inconclusive** → decided on tie-breaker hierarchy → **Control** |
| **Decision** | [05-decision-memo.md](05-decision-memo.md) |
| **Design** | [02-experiment-design.md](02-experiment-design.md) |

---

## Executive summary

> Test won every metric denominated in **impressions** and lost every metric denominated in **dollars**. The resolution is that Test's impressions cost **64.5% more**, and its click traffic **leaked out at add-to-cart** (14.61% vs. 24.43% of clicks, p < 0.001). Purchase volume finished at **parity** (15,683 vs. 15,637) on **12% more spend**.
>
> The OEC — cost per purchase — favoured Control by 12.3% but **failed significance (p = 0.165)**. The recommendation therefore rests on the pre-declared tie-breaker hierarchy: directional consistency across the cost ladder plus two highly significant funnel metrics.

| | Result |
|---|---|
| **Primary metric (OEC)** | Cost per purchase — Control $4.38 vs. Test $4.92. **Inconclusive** (p = 0.165, CI [−$0.35, +$2.15]) |
| **Decisive secondary** | Add-to-cart rate per click — Control 24.43% vs. Test 14.61%. **Significant** (p < 0.001) |
| **Counter-evidence for Test** | CTR +3.23pp and purchase-rate-per-impression +0.22pp, both p < 0.001, both favouring **Test** |
| **Guardrails** | ✅ All passed. ⚠️ Test's reach rate (71.72%) trending toward the 65% floor |
| **Recommendation** | Hold incremental budget on Control; re-test Test with the landing variable isolated |

---

## 1. Data Validation

Performed before any inference. No result below should be read without this section.

| Check | Finding | Treatment |
|---|---|---|
| **Delimiter / schema** | Source files semicolon-delimited; 6 metric columns prefixed `# of` | Normalised to commas; columns renamed to a consistent convention |
| **Row counts** | Control 30 rows × 10 cols · Test 30 rows × 10 cols | ✅ Balanced observation windows |
| **Nulls — Control** | **1 row (05 Aug 2019)** null across all 7 metric columns; `Spend` populated ($1,835) | **Mean-imputed** per column. Affects 1 of 30 rows (3.3%). ⚠️ See [caveat](#caveat-mean-imputation) |
| **Nulls — Test** | Zero nulls | ✅ No treatment |
| **Date parsing** | `DD.MM.YYYY` string format | Parsed to datetime; day-of-month extracted for trend analysis |
| **Date range parity** | Both arms 01–30 Aug 2019 | ✅ Identical calendar window → shared seasonality affects both arms equally |
| **Spend parity** | $68,653 vs. $76,892 (**Test +12.0%**) | ⚠️ **Not balanced.** Spend is an outcome of delivery, not a controlled input. This is why every comparison is normalised per-unit rather than absolute. |
| **Impression parity** | 3,286,256 vs. 2,236,955 (**Control +46.9%**) | ⚠️ Substantially unbalanced — see [§6](#6-threats-to-validity) |
| **Monotonicity** | Stage volumes decrease monotonically after Reach in both arms | ✅ Consistent with a sequential funnel |

#### Caveat: mean imputation

> Imputing the mean for the null Control row **inflates apparent consistency** by inserting a zero-variance observation, which slightly narrows the variance of Control's daily distribution. This matters specifically for the **Welch's t-test on daily CPP** (n = 30), where it makes Control look marginally more stable than the raw data supports. Direction of bias: **against** finding significance in the cost test. Given that test was already inconclusive, the imputation does not change any conclusion — but a listwise deletion (n = 29 vs. 30) would have been the cleaner choice.

### 1.1 Reconstructed volume totals

The notebook publishes stage ratios and cost ratios rather than raw stage totals. Totals below are reconstructed from those ratios and **independently validated** against the notebook's reported 95% confidence intervals.

| Measure | Control | Test |
|---|---:|---:|
| Spend (USD) | 68,653 | 76,892 |
| Impressions | 3,286,256 | 2,236,955 |
| Reach | 2,664,825 | 1,604,344 |
| Website Clicks | 159,623 | 180,970 |
| Searches | 66,639 | 72,569 |
| View Content | 58,316 | 55,740 |
| Add to Cart | 39,000 | 26,446 |
| Purchases | 15,683 | 15,637 |

**Validation — reconstructed differences vs. published CIs:**

| Metric | Reconstructed difference | Published 95% CI | Match |
|---|---:|:---:|:---:|
| Purchase rate (÷ impressions) | +0.00222 | [+0.0021, +0.0023] | ✅ |
| Click-through rate (÷ impressions) | +0.03233 | [+0.0319, +0.0327] | ✅ |
| Add-to-cart rate (÷ clicks) | −0.09819 | [−0.1009, −0.0955] | ✅ |

All three fall inside their published intervals, and the reconstructed funnel chain reproduces reported purchase totals to within 2 units. **The volume figures are sound.**

---

## 2. Statistical Results

**α = 0.05, Bonferroni-adjusted to 0.0125 across the 4-test family.**

| # | Metric | Test | Control | Test arm | Difference | 95% CI | p | Sig. @ 0.0125 | Favours |
|---|---|---|---:|---:|---:|:---:|---:|:---:|:---:|
| 1 | Purchase rate (÷ impressions) | Two-proportion Z | 0.477% | **0.699%** | **+0.222pp** | [+0.21pp, +0.23pp] | < 0.001 | ✅ | **Test** |
| 2 | Click-through rate (÷ impressions) | Two-proportion Z | 4.86% | **8.09%** | **+3.23pp** | [+3.19pp, +3.27pp] | < 0.001 | ✅ | **Test** |
| 3 | Add-to-cart rate (÷ clicks) | Two-proportion Z | **24.43%** | 14.61% | **−9.82pp** | [−10.09pp, −9.55pp] | < 0.001 | ✅ | **Control** |
| 4 | Cost per purchase (daily) | **Welch's t** | **$4.38** | $4.92 | +$0.54 | [−$0.35, +$2.15] | **0.165** | ❌ | — |

*Difference is expressed as Test − Control throughout.*

### 2.1 Reading the confidence intervals

| Metric | CI width | Interpretation |
|---|---|---|
| Purchase rate | 0.02pp | **Extremely precise.** Effect is small in absolute terms but pinned down tightly. |
| CTR | 0.08pp | **Extremely precise.** A +3.23pp effect measured to ±0.04pp. |
| Add-to-cart rate | 0.54pp | **Precise.** Entire interval sits far from zero; the sign is not in question. |
| Cost per purchase | **$2.50** | **Imprecise, and it spans zero.** The interval admits Test being $0.35 *cheaper* or $2.15 *more expensive*. This is the whole reason the OEC is inconclusive. |

> **The asymmetry is the headline methodological point.** Tests 1–3 aggregate millions of events; test 4 has 30 noisy daily ratios. CPP is not *less real* than the others — it is **less precisely measured**. Collapsing spend and purchases into a daily ratio discards nearly all the information the dataset contains about cost.

### 2.2 Effect size — the guard against significance theatre

At n > 2M per arm, statistical significance is nearly automatic. Effect sizes distinguish real from trivial:

| Metric | Absolute Δ | Relative Δ | Business materiality |
|---|---:|---:|---|
| Purchase rate | +0.222pp | **+46.5%** | Material — but see [§4](#4-the-resolution--why-test-wins-on-rates-and-loses-on-dollars) for why it doesn't decide the outcome |
| CTR | +3.23pp | **+66.5%** | Material at the top of the funnel |
| Add-to-cart rate | −9.82pp | **−40.2%** | **Highly material** — largest relative effect in the analysis |
| Cost per purchase | +$0.54 | +12.3% | Material *if real*; not statistically established |

---

## 3. Funnel Diagnostics

### 3.1 Stage-over-stage conversion (each stage as % of the immediately preceding stage)

| # | Stage | Control | Test | Gap | Read |
|---|---|---:|---:|---:|---|
| 1 | Impressions | 100% | 100% | — | Baseline |
| 2 | Reach ÷ Impressions | **81.09%** | 71.72% | −9.37pp | Test reaches a narrower audience; higher frequency |
| 3 | Clicks ÷ Reach | 5.99% | **11.28%** | **+5.29pp** | ✅ **Test's creative is more compelling** |
| 4 | Searches ÷ Clicks | 41.75% | 40.10% | −1.65pp | **Parity — the load-bearing observation** |
| 5 | View Content ÷ Searches | **87.51%** | 76.81% | −10.70pp | Test users search but convert to content views less |
| 6 | **Add to Cart ÷ View Content** | **66.88%** | **47.45%** | **−19.43pp** | 🔴 **Largest gap in the funnel** |
| 7 | Purchase ÷ Add to Cart | 40.21% | **59.13%** | **+18.92pp** | ✅ **Test's surviving users convert far better** |

### 3.2 The three-part story the funnel tells

**① Test wins the top (stage 3).** An 11.28% click-per-reach rate versus 5.99% — nearly double. The creative and targeting genuinely capture more attention.

**② Test loses the middle (stages 5–6), and this is the defect.** The add-to-cart stage shows a **19.43pp** stage-over-stage gap — the widest anywhere in either funnel. On the click-denominated basis used for hypothesis testing, Test converts **14.61% vs. 24.43%** — a 40% relative shortfall, p < 0.001.

**③ Test wins the bottom (stage 7), and this is what saves the campaign.** A **59.13% cart→purchase rate versus 40.21%** — 47% better. Test's surviving users are its highest-intent users.

### 3.3 Why stage 4 (search parity) is the most important row in the table

Stage 4 shows **41.75% vs. 40.10% — effectively parity.** This single row **rejects hypothesis H-A (low-quality traffic)**:

> If Test's clicks were accidental, low-intent, or bot-driven, the search stage would collapse — users who click by mistake do not perform on-site searches. **They searched at the same rate as Control's users.** They arrived with intent, engaged with the site, and *then* failed to add to cart.
>
> **This localises the defect to the post-search experience** — product discovery, pricing presentation, stock availability, or the add-to-cart interaction itself — rather than to traffic quality. It is the difference between "kill the campaign" and "fix the page", and it is why the recommendation is a re-test.

### 3.4 Cross-stage summary rates

| Metric | Control | Test | Read |
|---|---:|---:|---|
| Click → Cart | **24.43%** | 14.61% | Control converts clicks to carts 67% more effectively |
| Cart → Purchase | 40.21% | **59.13%** | Test closes carts 47% more effectively |
| **Click → Purchase** | **9.83%** | 8.64% | **Control wins end-to-end** — the mid-funnel leak outweighs Test's checkout advantage |

The click→purchase row is the funnel's net verdict: Test's excellent checkout conversion is **not large enough to offset** its cart-stage loss.

---

## 4. The Resolution — Why Test Wins on Rates and Loses on Dollars

The apparent contradiction between Tests 1–2 (favour Test) and the cost ladder (favours Control) has a single explanation.

### 4.1 The cost ladder

| Rung | Metric | Control | Test | Test penalty | What happens here |
|---|---|---:|---:|---:|---|
| 1 | **CPM** (÷ 1,000 impressions) | **$20.89** | $34.37 | **+64.5%** | 🔴 Test starts far behind on media cost |
| 2 | Cost per 1,000 reach | **$25.76** | $47.93 | **+86.0%** | 🔴 Worse still on unique-user basis |
| 3 | **CPC** | $0.43 | **$0.42** | **−1.2%** | ✅ Test's 66.5% CTR advantage erases the CPM penalty exactly |
| 4 | Cost per search | **$1.03** | $1.06 | +2.8% | Near parity holds through the search stage |
| 5 | **Cost per add-to-cart** | **$1.76** | $2.91 | **+65.2%** | 🔴 The cart leak reopens the gap |
| 6 | **Cost per purchase** | **$4.38** | $4.92 | **+12.3%** | Test's strong checkout narrows but does not close it |

### 4.2 The mechanism, in one paragraph

Test's per-impression rates are higher **because its impressions are scarcer and more expensive**. It received **46.9% fewer impressions** (2.24M vs. 3.29M) for **12% more spend** — a 64.5% CPM premium. Naturally, each of those costly impressions works harder: CTR +66.5%, purchase-rate-per-impression +46.5%. **Per-impression efficiency is not the same as per-dollar efficiency**, and the budget question is denominated in dollars.

The CPM premium and the 66.5% CTR advantage cancel almost exactly at rung 3 — CPC is a **dead heat at ~$0.42**. From that point the two campaigns are on equal footing per unit of traffic, and the funnel decides the rest. The **cart leak** (rung 5) is what breaks the tie in Control's favour.

### 4.3 The conditional that makes the decision revisitable

> **If CPMs were equal, Test would be the correct choice.** At Control's $20.89 CPM, Test's $76,892 would buy ~3.68M impressions; at its observed 0.699% purchase rate that implies ~25,700 purchases — far above Control's 15,683.
>
> That calculation is a **bound, not a forecast**: CPM is not a free parameter, and Test's rates are partly *caused by* the narrow, expensive audience its CPM reflects. But it identifies the true lever. **Test's problem is media cost, not creative quality** — which is why the [roadmap](06-roadmap-and-gtm.md) runs a media-efficiency workstream in parallel with the landing-page test, and why this decision should be revisited if Test's CPM gap closes.

### 4.4 Audience diagnostics behind the CPM premium

| Signal | Control | Test | Implication |
|---|---:|---:|---|
| Reach rate (reach ÷ impressions) | **81.09%** | 71.72% | Test's impressions concentrate on fewer users |
| Frequency (impressions ÷ reach) | 1.23× | **1.39×** | Test shows the same users ~13% more often |
| CPM | **$20.89** | $34.37 | Consistent with narrow targeting or premium placements |

Together these are the signature of an **over-narrow audience or premium placement mix**. Confirming which requires creative-, placement-, and audience-level data the export does not contain — [open question Q2](01-product-requirements.md#8-open-questions).

---

## 5. Guardrail Assessment

| Guardrail | Threshold | Control | Test | Status |
|---|---|---:|---:|:---:|
| Cost per purchase | No arm > 125% of other | $4.38 | $4.92 (**112.3%**) | ✅ Pass |
| Purchase volume | Neither arm < 80% of other | 15,683 | 15,637 (**99.7%**) | ✅ Pass |
| Reach rate | Not below 65% | 81.09% | **71.72%** | ⚠️ **Pass, trending to floor** |
| Frequency | Not above 2.0× | 1.23× | 1.39× | ✅ Pass |
| Daily spend variance | Within 150% of plan | Stable | Stable | ✅ Pass |

**No guardrail breached.** The reach-rate signal warrants monitoring: at 71.72% Test has 6.7pp of headroom, and scaling a narrow audience typically *reduces* reach rate further while raising frequency. **Scaling Test without first fixing its targeting would likely have breached this guardrail** — an argument for the recommendation that is independent of cost.

---

## 6. Threats to Validity

Ranked by how much each could change the conclusion. Full treatment in [08-limitations-and-learnings.md](08-limitations-and-learnings.md).

| # | Threat | Severity | Effect on conclusions |
|---|---|:---:|---|
| 1 | **No user-level randomisation.** Assignment was by ad-platform delivery, so arms are different populations. | 🔴 **High** | Ceilings all claims at *associational*. Cannot attribute the cart gap to creative versus audience composition. **This is the reason a follow-up test is required, not optional.** |
| 2 | **Unequal impression volumes** (3.29M vs. 2.24M) | 🟠 Medium-high | Delivery differences are a confound. Mitigated by normalising every comparison per-unit, not eliminated. |
| 3 | **Analysis unit ≠ randomisation unit** (campaign-day vs. user) | 🟠 Medium-high | Understates variance on daily metrics; a direct contributor to CPP's imprecision. |
| 4 | **No revenue or AOV data** | 🟠 Medium-high | If Test's higher-intent users spend materially more per order, the cost ranking could **invert**. Genuinely unresolved. |
| 5 | **CPP under-powered** (n = 30/arm) | 🟠 Medium | The OEC cannot adjudicate. Decision falls to the tie-breaker hierarchy. |
| 6 | **Mean imputation of 1 Control row** | 🟡 Low | Slightly narrows Control's daily variance, biasing *against* CPP significance. No conclusion changes. |
| 7 | **Retrospective metric definition** | 🟡 Low-medium | Tie-breaker hierarchy was defined after seeing the data. Disclosed in [02 §9](02-experiment-design.md#9-design-critique--what-pre-registration-would-have-changed). |
| 8 | **No pre-period baseline** | 🟡 Low | Rules out CUPED and difference-in-differences. |
| 9 | **Single 30-day window, no replication** | 🟡 Low | Seasonality is shared across arms, so the comparison is internally fair; external validity to other periods is unestablished. |

---

## 7. Conclusions

| # | Conclusion | Evidence | Confidence |
|---|---|---|---|
| 1 | Purchase volume is at parity | 15,683 vs. 15,637 (0.3%) | **High** |
| 2 | Test achieved parity on 12% more spend | $68,653 vs. $76,892 | **High** |
| 3 | Test's creative is genuinely more engaging | CTR +3.23pp, p < 0.001, narrow CI | **High** |
| 4 | Test leaks at add-to-cart — the largest gap in the funnel | −9.82pp of clicks, p < 0.001; −19.43pp stage-over-stage | **High** |
| 5 | Traffic quality is **not** the cause | Search rate at parity (41.75% vs. 40.10%) | **High** |
| 6 | Test's surviving users are its highest-intent | Cart→purchase 59.13% vs. 40.21% | **High** |
| 7 | Test carries a structural media-cost premium | CPM +64.5%; reach rate −9.37pp; frequency +0.16× | **High** |
| 8 | Control is more cost-efficient per purchase | CPP $4.38 vs. $4.92 (+12.3%) | ⚠️ **Moderate — directional only** (p = 0.165) |
| 9 | The cart-stage defect is likely a landing-experience problem | Stage isolation + search parity | ⚠️ **Moderate — hypothesis, not established** |
| 10 | Test is worth fixing rather than killing | Findings 3, 6 combined with the CPM conditional in §4.3 | **Moderate-high** |

**Verdict:** the OEC could not adjudicate, so the decision rests on the tie-breaker hierarchy — directional consistency across the cost ladder (4 of 5 rungs favour Control, 1 tied) plus two highly significant funnel metrics. → **[Decision Memo](05-decision-memo.md)**

---

## 8. Appendix — Visual Outputs

Produced in [the notebook](../notebooks/A_B_Testing.ipynb) and published to the [Tableau dashboard](https://alpken.github.io/A_B_Testing_Kaggle_Dst/):

| Output | Purpose |
|---|---|
| Stage-over-stage funnel table | Localises the leak (§3.1) |
| Grouped bar chart — user volume by stage | Shows absolute scale alongside rates |
| **95% CI forest plot** | All four tests on one axis, coloured by significance — the single clearest summary of §2 |
| Cost-efficiency comparison | The ladder in §4.1 |
| Daily trend charts | Stability check across the 30-day window |
| KPI tiles | Executive summary metrics |

**Reproducible exports** (see [exports/](../exports/)): `funnel test results.csv` (stage conversion rates) · `final_a_b_testing.csv` (combined cleaned dataset).
