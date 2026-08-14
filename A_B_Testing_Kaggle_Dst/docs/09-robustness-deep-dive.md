# Robustness Deep-Dive — Stress-Testing My Own Recommendation

| Field | Value |
|---|---|
| **Document type** | Robustness analysis & recommendation revision |
| **Trigger** | Row-level daily data became available after the initial readout |
| **Status** | ✅ Complete — **the recommendation changed** |
| **Owner** | Product Manager (Growth) |
| **Supersedes** | The efficiency-gap sizing in [04](04-results-readout.md) and [05](05-decision-memo.md) |

---

## Why this document exists

The initial readout was built on **campaign-level aggregates**. When the row-level daily data became available (30 days × 2 arms), I re-ran the analysis to check whether the conclusions held.

**Two of them did not.** The headline cost claim was overstated by **5.3×**, and the primary metric turns out to be a **coin flip on a day-by-day basis**. Two other findings got substantially *stronger*.

> **The revised recommendation is materially different from the original, and better.** Reallocating budget on the cost gap is a ~$19K/year prize that shrinks as you scale. Fixing Test's two structural defects is worth ~$50K/**month** on the same budget. The original memo optimised the small lever.

---

## 1. What survived, what didn't

| Original claim | Verdict | Revised |
|---|:---:|---|
| Purchase parity: 15,683 vs. 15,637 | ✅ **Confirmed** | Exact |
| CTR +3.23pp, CI [+3.19, +3.27], p < 0.001 | ✅ **Confirmed** | Exact — reproduced to 3 decimals |
| Cart rate −9.82pp of clicks, p < 0.001 | ✅ **Confirmed** | −9.819pp, CI [−10.085, −9.553] |
| CPM premium +64.5% | ✅ **Confirmed & strengthened** | Survives spend-matching at **+61%** |
| Cart leak is real | ✅ **Confirmed & strengthened** | Survives spend-matching; Control wins **23/30 days, 7/7 weekdays** |
| **CPP gap +12.3%, worth $101K/yr** | ❌ **Overstated 5.3×** | **+2.2% at matched spend — ~$19K/yr** |
| **Control is more cost-efficient** | ⚠️ **Much weaker** | Control wins CPP on **15/30 days — exactly 50%** |
| Auction saturation is a risk (assumed) | ✅ **Now evidenced** | Control CPP **+36%** from low to high spend tercile |
| "Scale Control" | ❌ **Reversed** | Scaling Control *erodes its own advantage* |

---

## 2. The cost advantage is mostly a spend-level artefact

### 2.1 Both arms get more expensive as daily spend rises

Splitting each arm on **its own** daily-spend terciles:

| Arm | Band | Days | Spend/day | Pooled CPP | CPM | Cart rate |
|---|---|---:|---:|---:|---:|---:|
| **Control** | low | 10 | $1,886 | **$3.72** | $19.18 | 23.3% |
| | mid | 10 | $2,268 | $4.33 | $19.85 | 23.6% |
| | high | 10 | $2,711 | **$5.05** | $23.36 | 26.5% |
| **Test** | low | 10 | $2,160 | **$4.34** | $28.71 | 12.1% |
| | mid | 10 | $2,596 | $4.92 | $39.42 | 14.8% |
| | high | 10 | $2,933 | **$5.44** | $35.49 | 17.4% |

**Control's CPP rises 36% from its cheapest to its most expensive days. Test's rises 25%.**

Statistically: Control's daily spend vs. daily CPP gives **Spearman ρ = +0.388, p = 0.034** — significant. (Pearson r = +0.296, p = 0.112 — the rank correlation is the more appropriate test here given the skew.) Test shows the same direction (ρ = +0.277).

### 2.2 The arms ran at different spend levels

| | Control | Test |
|---|---:|---:|
| Mean daily spend | **$2,288** | **$2,563** (+12.0%) |
| Daily range | $1,757–$3,083 | $1,968–$3,112 |

Test ran **12% hotter every day**. Given §2.1, that alone predicts a higher CPP — independent of any campaign quality difference.

### 2.3 Matching on daily spend collapses the gap

Restricting both arms to their **overlapping daily-spend window ($1,968–$3,083)**:

| Metric | Full sample | Matched spend | Change |
|---|---:|---:|:---:|
| **CPP gap** | **+12.3%** | **+2.2%** | 🔴 collapses |
| CPM gap | +64.5% | **+61%** ($21.82 vs. $35.07) | ✅ holds |
| Cart rate | 24.43% vs. 14.61% | **25.29% vs. 14.91%** | ✅ holds |

> **This is the single most important finding in the deep-dive.** Roughly **four-fifths of Control's apparent cost advantage disappears** once you compare like-for-like daily spend. The CPM premium and the cart leak are unaffected — they are properties of the campaigns, not of the spend level.

### 2.4 Day-by-day, the cost finding is a coin flip

| Check | Result | Read |
|---|---|---|
| Days Control had lower CPP | **15 / 30 (50%)** | 🔴 Coin flip |
| Days Control had lower CPM | **27 / 30 (90%)** | ✅ Highly robust |
| Days Control had higher cart rate | **23 / 30 (77%)** | ✅ Robust |
| Paired Wilcoxon, daily CPP | **p = 0.46** | 🔴 No evidence |
| Paired Wilcoxon, daily cart rate | **p = 0.00028** | ✅ Strong evidence |
| Paired t-test, daily CPP | p = 0.160 | 🔴 No evidence |

Control's aggregate CPP advantage comes from **magnitude on the days it wins, not frequency of winning**. A metric that wins half the days is not a foundation for a budget decision.

### 2.5 Bootstrapping the pooled CPP

The fix I recommended in [08 §3](08-limitations-and-learnings.md#3-the-cost-test-was-under-powered) — resample days, recompute pooled CPP (20,000 iterations):

| Quantity | Value |
|---|---|
| Pooled CPP difference | **+$0.540** |
| Bootstrap 95% CI | **[−$0.377, +$1.559]** |
| CI width relative to effect | 3.6× |
| **P(Test more expensive than Control)** | **87.6%** |
| Excludes zero? | **No — still inconclusive** |

Bootstrapping narrowed the interval versus Welch's t-test but **did not resolve the OEC**. It does give the more useful framing: *87.6% probability Control is cheaper* — directional, not established. My prediction in doc 08 that bootstrapping would likely resolve it was **wrong**; the signal genuinely isn't there.

### 2.6 A second denominator error — the mean-of-ratios trap

| Computation | Control | Test | Difference |
|---|---:|---:|---:|
| **Mean of daily CPP ratios** | $5.0011 | $5.8996 | **+$0.899** |
| **Pooled (total spend ÷ total purchases)** | $4.3775 | $4.9173 | **+$0.540** |

These differ by **$0.36** because averaging daily ratios overweights low-purchase days. The original readout paired the **pooled** point estimate (+$0.54) with the **daily-mean** confidence interval — two different quantities.

> **Same class of error as the CTR/reach mix-up in [08 §4](08-limitations-and-learnings.md#4-denominator-discipline--a-corrected-metric):** a point estimate from one computation reported against an interval from another. Caught the same way — by checking whether they were internally consistent. The pooled figure is correct for business reporting; the CI must be bootstrapped from the same pooled quantity, as in §2.5.

---

## 3. What got stronger

### 3.1 No novelty decay or creative fatigue

Linear trend across all 30 days:

| Metric | Slope | p | Verdict |
|---|---|---:|---|
| Test CTR | +0.015pp/day | 0.92 | No trend |
| Test cart rate | −0.200pp/day | 0.23 | No trend |
| Test CPM | −$0.25/day | 0.62 | No trend |
| Test frequency | −0.024×/day | 0.56 | No trend |
| Test CTR advantage vs. Control | +0.023pp/day | 0.88 | **Stable** |

Test's CTR advantage was **+3.52pp in week 1 and +3.88pp in week 4** — no decay. Its engagement advantage is durable, not a novelty effect, which strengthens the case for fixing rather than killing it. Equally, the cart leak shows no sign of self-correcting.

### 3.2 Day-of-week variation dwarfs the campaign gap

| Day | Control CPP | Test CPP | Control cart | Test cart |
|---|---:|---:|---:|---:|
| Mon | $4.26 | $4.43 | 29.2% | 13.6% |
| Tue | $4.32 | $3.59 | 29.1% | 15.7% |
| Wed | $3.17 | $4.89 | 29.7% | 15.4% |
| Thu | $5.66 | $6.94 | 19.6% | 17.4% |
| Fri | $3.95 | $4.14 | 20.4% | 16.5% |
| Sat | $4.48 | $6.77 | 24.6% | 7.7% |
| Sun | $5.73 | $5.24 | 24.9% | 18.0% |

**Control's CPP swings $3.17–$5.73 across weekdays — a $2.56 range against a $0.54 campaign gap.** Day-of-week noise is ~5× the effect being measured. This empirically justifies the 14-day / two-full-weekly-cycle minimum duration rule in [02 §7.2](02-experiment-design.md#72-stopping-rules), and it is another reason the daily CPP test had no power.

**Control wins cart rate on 7 of 7 weekdays.** That is the finding to build on.

### 3.3 Imputation was immaterial

| Treatment | Pooled CPP | CPM | Cart rate | Welch p | Daily SD |
|---|---:|---:|---:|---:|---:|
| Mean-imputed (n=30) | $4.3775 | $20.89 | 24.4326% | 0.1655 | 2.099 |
| Row dropped (n=29) | $4.4072 | $21.03 | 24.4324% | 0.1946 | 2.117 |

No conclusion changes. As predicted in [08 §5](08-limitations-and-learnings.md#5-data-quality), imputation slightly narrowed Control's daily SD (2.099 vs. 2.117) — the bias direction was correctly anticipated, and the magnitude is negligible.

---

## 4. Re-sizing the opportunity

Holding Test's $76,892 budget fixed and its other rates constant:

| Scenario | Impressions | Clicks | Carts | Purchases | CPP |
|---|---:|---:|---:|---:|---:|
| **Baseline (observed)** | 2.24M | 180,970 | 26,446 | **15,637** | **$4.92** |
| WS-2 only: CPM → Control's $20.89 | 3.68M | 297,734 | 43,509 | **25,726** | $2.99 |
| WS-1 only: cart rate → Control's 24.43% | 2.24M | 180,970 | 44,216 | **26,144** | $2.94 |
| **Both fixed** | 3.68M | 297,734 | 72,744 | **43,012** | **$1.79** |

| Lever | Purchase uplift | Relative |
|---|---:|---:|
| **WS-2 (media cost)** | **+10,089** | +64.5% |
| **WS-1 (cart leak)** | **+10,507** | +67.2% |
| Both | +27,375 | +175.1% |

### 4.1 The two workstreams are near-identical levers

WS-1 is **0.96×** the size of WS-2 — statistically indistinguishable in impact. Neither dominates, and **neither is optional**: they are multiplicative, so doing both yields +175% rather than the +132% you would get by adding them. This is the quantified version of the "two independent problems, one symptom" framing, and it confirms the [roadmap's](06-roadmap-and-gtm.md) decision to run both in parallel.

### 4.2 Reallocation is the wrong lever

| Prize | Value | Basis |
|---|---:|---|
| ~~Budget reallocation (naive)~~ | ~~$8,440/mo~~ | ~~+12.3% CPP gap~~ |
| **Budget reallocation (matched)** | **$1,607/mo** | +2.2% CPP gap, and it erodes as you scale |
| **Fixing Test's CPM** | **~$49,612/mo** | +10,089 purchases/mo at baseline CPP, same budget |

**Fixing Test is ~31× the reallocation prize** — and it does not require a single extra dollar of budget.

> **Why the original recommendation optimised the wrong thing.** Reallocation looked attractive because the unmatched CPP gap looked large. It isn't, and it shrinks further the moment you act on it: moving budget *into* Control pushes Control up its own spend-CPP curve (+36% low to high tercile). The reallocation prize is small, self-defeating, and statistically unestablished. The repair prize is large, additive, and rests on the two findings that survived every robustness check.

---

## 5. Revised Recommendation

### Original
> Hold incremental budget on Control (staged to 65%); re-test Test with the landing page isolated. Worth $8.4K/month, $101K annualised.

### Revised
> ### 1. Hold budget allocation roughly flat. Do not reallocate on the cost gap.
> The gap is +2.2% at matched spend, not significant on any day-by-day test, and self-defeating to act on. A modest shift (to ~55/45) is defensible on risk grounds; the 65% target in the original memo is not supported.
>
> ### 2. Make Test's repair the primary initiative, not the follow-up.
> Both workstreams are worth ~+65% purchases each on the existing budget, ~+175% combined. This is where the value is.
>
> ### 3. Prioritise the CPM/targeting audit to equal footing with the landing test.
> Previously framed as a parallel side-workstream. It is a co-equal lever (0.96× ratio) and is likely cheaper to fix — a configuration change rather than an engineering build.
>
> ### 4. Change the watch metric to cost per add-to-cart **and** CPM, tracked separately.
> One blended metric hides which of the two independent problems is moving.

### What does not change

- The **cart leak diagnosis** — strengthened (survives matching, 23/30 days, 7/7 weekdays, p = 0.0003)
- The **traffic-quality rejection** — search parity holds
- The **landing-page isolation test** — still the right experiment, still ~887 clicks/arm
- **Not killing Test** — now much stronger: no fatigue, durable CTR advantage, and the largest identified upside in the account
- The **AOV risk** — still the largest unquantified threat; no revenue data exists

---

## 6. What this says about the original analysis

| # | Lesson |
|---|---|
| 1 | **Aggregates hid a confound.** Test ran 12% hotter daily, and CPP rises with daily spend in both arms. Nothing in the campaign-level view could reveal this — the confound is only visible at row level. |
| 2 | **Win-rate is a free robustness check.** "Control wins 15/30 days" took one line to compute and reframed the whole cost finding. It should be standard alongside every aggregate comparison. |
| 3 | **The metric that failed significance was failing for a real reason.** p = 0.165 wasn't just low power — the day-by-day signal is genuinely absent. Trusting the aggregate over the p-value would have been the wrong call. |
| 4 | **My proposed fix didn't work, and that's worth recording.** I predicted in [08 §3](08-limitations-and-learnings.md#3-the-cost-test-was-under-powered) that bootstrapping the pooled CPP would resolve the OEC. It narrowed the interval and left it spanning zero. |
| 5 | **The same error class recurred.** Point estimate from one computation, interval from another — first with CTR/reach, then with pooled vs. mean-of-ratios CPP. The check that catches both is asking whether the estimate and its interval come from the same quantity. |
| 6 | **Stress-testing changed the decision, not just the confidence.** The revision moved the primary initiative from *reallocate budget* to *repair Test* — a different plan, from the same data, at a 31× larger prize. |

---

## 7. Reproducing this analysis

All figures come from the row-level daily data in [`data/`](../data/) and are exported to [`exports/`](../exports/):

| Export | Contents |
|---|---|
| `daily_metrics.csv` | Per-day CPP, CPM, and cart rate for both arms — the input to every check here |
| `robustness_checks.csv` | Every check in §2–3 with its result and interpretation |
| `test_results.csv` | The four hypothesis tests with CIs, effect sizes, and Bonferroni flags |
| `cost_ladder.csv` · `funnel_conversion.csv` · `campaign_totals` | Aggregate views from [04](04-results-readout.md) |
