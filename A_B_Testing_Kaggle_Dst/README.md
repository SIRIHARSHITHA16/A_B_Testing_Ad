<div align="center">

# Paid Acquisition Funnel Experiment — Control vs. Test Campaign

**A product management case study on experiment design, funnel diagnostics, and budget allocation.**

[![Case Study](https://img.shields.io/badge/Case_Study-Product_Analytics-1f4e79?style=flat-square)](docs/04-results-readout.md)
[![Method](https://img.shields.io/badge/Method-A%2FB_Test_%7C_Z--Test_%7C_Welch's_t-2c7fb8?style=flat-square)](docs/02-experiment-design.md)
[![Decision](https://img.shields.io/badge/Decision-Repair_Test_(revised)-2e7d32?style=flat-square)](docs/09-robustness-deep-dive.md)
[![Dashboard](https://img.shields.io/badge/Tableau-Live_Dashboard-e97627?style=flat-square)](https://alpken.github.io/A_B_Testing_Kaggle_Dst/)

**[Live Dashboard](https://alpken.github.io/A_B_Testing_Kaggle_Dst/)** · **[Decision Memo](docs/05-decision-memo.md)** · **[Experiment Design](docs/02-experiment-design.md)** · **[Results Readout](docs/04-results-readout.md)** · **[Notebook](notebooks/A_B_Testing.ipynb)**

</div>

---

## TL;DR for the busy reader

> Two paid-acquisition campaigns produced **statistically identical purchase volume** (15,683 vs. 15,637 — a 0.3% gap) but **Test spent 12% more budget** to get there. The instinct was to scale Test, which won *both* impression-denominated metrics decisively. The funnel and the cost ladder together said otherwise: Test's traffic **collapsed at the add-to-cart stage** (24.43% → 14.61% of clicks) and its **media cost carried a 64.5% CPM premium** that erased its conversion advantage.
>
> **Decision: repair Test's two structural defects rather than reallocate budget away from it.** Worth **~+175% purchases on the existing budget** — roughly **31× the reallocation prize**. Test's best-in-class **59.13% cart→purchase rate** is why it gets fixed, not killed.
>
> ⚠️ **This recommendation is a revision.** The first version of this analysis, built on campaign-level aggregates, recommended shifting budget to Control on a **12.3% cost-per-purchase gap worth $101K annualised**. When row-level daily data became available I stress-tested that claim and it **did not survive**: the gap is **+2.2% once you match on daily spend**, Control wins cost-per-purchase on **exactly 15 of 30 days**, and acting on it is self-defeating because cost-per-purchase rises **36%** with spend in Control's own data. The funnel and media-cost findings survived every check. Full working: **[09 — Robustness Deep-Dive](docs/09-robustness-deep-dive.md)**.

| | Control | Test | Verdict |
|---|---:|---:|:---|
| Purchases | **15,683** | 15,637 | Parity (−0.3%) |
| Spend | **$68,653** | $76,892 | Test +12.0% |
| Cost per Purchase | **$4.38** | $4.92 | Control (+12.3%) — *not significant* |
| Cost per Add-to-Cart | **$1.76** | $2.91 | Control (+65.2%) |
| Effective CPM | **$20.89** | $34.37 | Control (+64.5%) |
| Click-Through Rate | 4.86% | **8.09%** | Test (+3.23pp) ✅ |
| Purchase Rate / impression | 0.477% | **0.699%** | Test (+0.22pp) ✅ |
| Cart Rate / click | **24.43%** | 14.61% | Control (+9.82pp) ✅ |
| Cart → Purchase | 40.21% | **59.13%** | Test (+18.92pp) |

✅ = statistically significant at α = 0.05 (Bonferroni-adjusted α = 0.0125)

---

## 1. Context & Business Problem

**Situation.** A direct-to-consumer e-commerce team ran two paid social campaigns concurrently for 30 days (01–30 Aug 2019), spending **$145.5K combined** across **5.5M impressions** to drive **31,320 purchases**. Budget planning for the next quarter required a single answer: *which campaign gets the incremental budget?*

**Complication.** The headline metric refused to break the tie — purchase counts landed within 0.3% of each other. Worse, the intermediate metrics **actively contradicted each other**. Test won click-through rate and per-impression purchase rate, both at p < 0.001. Control won every cost metric. Scaling the wrong campaign would have compounded a **12% cost-per-acquisition penalty** across the entire next-quarter budget.

**Question.** *Is Test's superior engagement evidence of a better campaign, or is it buying more expensive attention that leaks before checkout?*

**Why this is a product problem, not a media-buying problem.** The decisive gap did not sit in the ad auction — it sat in the **post-click experience**. Diagnosing that required treating the campaign as a product funnel rather than a spend line item, which is what this case study does.

---

## 2. Approach

A four-stage analytical framework, executed in Python and published to a Tableau dashboard for stakeholder self-serve.

```
┌─ 1. VALIDATE ──────┐   ┌─ 2. DIAGNOSE ──────┐   ┌─ 3. TEST ──────────┐   ┌─ 4. DECIDE ────────┐
│ Data-quality audit │   │ 7-stage funnel     │   │ Two-proportion     │   │ Cost-efficiency    │
│ Schema normalise   │──▶│ Stage-over-stage   │──▶│   Z-tests          │──▶│   ladder           │
│ Null treatment     │   │   conversion       │   │ Welch's t-test     │   │ Decision memo      │
│ Spend-parity check │   │ Drop-off isolation │   │ 95% CIs + Cohen's  │   │ RICE-ranked        │
│                    │   │                    │   │ Bonferroni control │   │   next actions     │
└────────────────────┘   └────────────────────┘   └────────────────────┘   └────────────────────┘
```

| Stage | What I did | Why it mattered |
|---|---|---|
| **1. Validate** | Normalised a semicolon-delimited ad-platform export, standardised 7 metric columns, audited nulls (1 of 30 Control rows fully null — mean-imputed), confirmed comparable 30-day windows. | Prevented a schema artefact from being read as a performance signal. Logged as a **known limitation** rather than hidden — see [Limitations](docs/08-limitations-and-learnings.md). |
| **2. Diagnose** | Built a 7-stage funnel (`Impressions → Reach → Clicks → Searches → View Content → Add to Cart → Purchase`) and computed **stage-over-stage** conversion, not cumulative — this is what localises a leak. | Isolated the drop-off to a **single stage**, converting a vague "Test underperforms" into a testable root-cause hypothesis. |
| **3. Test** | Two-proportion Z-tests on rate metrics + Welch's t-test on daily cost-per-purchase. Reported **p-values, 95% confidence intervals, and effect sizes** (Cohen's h / d), with Bonferroni-adjusted significance across the metric family. | Separated *real* differences from noise, and — critically — established that the **cost difference was NOT statistically significant**, which changed how the recommendation was framed. |
| **4. Decide** | Built a cost-efficiency ladder (CPM → CPC → cost-per-search → cost-per-cart → CPP), quantified the annualised efficiency gap, and wrote a one-page decision memo with a RICE-ranked follow-up roadmap. | Turned analysis into an owned, dated, measurable decision with a named watch metric. |

---

## 3. Key Findings

### Finding 1 — Test genuinely wins the top of the funnel, and it wins significantly

This is the case *for* Test, and it is strong:

| Metric (impression-denominated) | Control | Test | Difference | 95% CI | p |
|---|---:|---:|---:|:---:|:---:|
| Click-Through Rate | 4.86% | **8.09%** | **+3.23pp** | [+3.19pp, +3.27pp] | < 0.001 |
| Purchase Rate | 0.477% | **0.699%** | **+0.22pp** | [+0.21pp, +0.23pp] | < 0.001 |

**Test converts impressions into both clicks and purchases at a significantly higher rate** — a 67% relative CTR advantage and a 47% relative purchase-rate advantage, with confidence intervals nowhere near zero. Read on its own, this table says scale Test immediately.

> **Note on a commonly misreported figure.** The funnel table's stage-over-stage rates of **11.28% vs. 5.99%** are clicks as a share of **reach**, *not* click-through rate. True CTR (clicks ÷ impressions) is **8.09% vs. 4.86%**. Both are valid metrics with different denominators, and conflating them overstates the gap by ~2pp. This analysis reports the denominator explicitly on every rate — the correction is documented in [Limitations](docs/08-limitations-and-learnings.md#4-denominator-discipline--a-corrected-metric).

### Finding 2 — But the funnel leaks at add-to-cart, and it is the largest gap in the funnel

Tracking Test's superior traffic downstream inverts the conclusion:

| Funnel stage (% of previous stage) | Control | Test | Gap |
|---|---:|---:|---:|
| Reach / Impressions | 81.09% | 71.72% | −9.37pp |
| Clicks / Reach | 5.99% | **11.28%** | **+5.29pp** |
| Searches / Clicks | 41.75% | 40.10% | −1.65pp |
| View Content / Searches | 87.51% | 76.81% | −10.70pp |
| **Add to Cart / View Content** | **66.88%** | **47.45%** | **−19.43pp** |
| Purchase / Add to Cart | 40.21% | **59.13%** | **+18.92pp** |

The **add-to-cart stage is where Test bleeds out** — a 19.43pp stage-over-stage gap, the widest in the funnel. Measured against clicks, the denominator used for hypothesis testing, Test converts **14.61% vs. Control's 24.43%**: a 9.82pp deficit (40% relative), highly significant at p < 0.001, 95% CI [−10.09pp, −9.55pp].

> **Interpretation.** Test's ad promises something the landing experience does not deliver. Users arrive at nearly double the rate, look around (searches hold at ~40% of clicks, effectively at parity), and then **fail to add to cart at anywhere near Control's rate**. The parity at the search stage is what rules out low-quality traffic as the explanation — these users engage, then stall at a specific, identifiable step.

### Finding 3 — The traffic Test *does* convert is its highest-intent traffic

Test's **cart → purchase rate is 59.13% vs. Control's 40.21%** — an 18.92pp advantage (47% relative). The users who survive Test's funnel buy at a dramatically higher rate.

> **This is the finding that saved the campaign.** A cost-only analysis would have recommended killing Test. The funnel view says Test is **acquiring better-intent users and then losing them to a fixable experience gap**. That reframes Test from "underperformer" to "highest-upside optimisation target" — and it is why the recommendation is *re-test*, not *shut down*.

### Finding 4 — Test's inefficiency starts upstream, at media cost — not at the click

The cost ladder shows *where* the money goes wrong, and the answer is genuinely surprising:

| Cost metric | Control | Test | Test penalty |
|---|---:|---:|---:|
| **CPM** (per 1,000 impressions) | **$20.89** | $34.37 | **+64.5%** |
| Cost per 1,000 Reach | **$25.76** | $47.93 | **+86.0%** |
| Cost per Click | $0.43 | **$0.42** | **−1.2%** |
| Cost per Search | **$1.03** | $1.06 | +2.8% |
| Cost per Add-to-Cart | **$1.76** | $2.91 | **+65.2%** |
| Cost per Purchase | **$4.38** | $4.92 | **+12.3%** |

Test pays **64.5% more per thousand impressions** and reaches a **narrower audience** (71.72% reach rate vs. 81.09%) at **higher frequency** (1.39× vs. 1.23×) — the signature of over-narrow targeting or premium placements. It buys that disadvantage back with its 67% CTR advantage, which is why **cost per click is a dead heat at ~$0.42**. The penalty only reappears at add-to-cart, where the funnel leak compounds the media premium into a **65% cost-per-cart gap**.

> **Two independent problems, one symptom.** Test has (a) a **media-efficiency problem** upstream (CPM, reach rate, frequency) and (b) a **landing-experience problem** downstream (add-to-cart). Optimising only the creative would leave roughly half the gap on the table — which is why the roadmap in [06](docs/06-roadmap-and-gtm.md) runs two parallel workstreams, not one.

### Finding 5 — The headline cost difference is NOT statistically significant

Welch's t-test on daily cost-per-purchase returned **p = 0.165, 95% CI [−$0.35, +$2.15]**. The interval crosses zero.

> **Why I led with this rather than burying it.** The most decision-relevant number in the analysis (CPP) is the one that failed significance — and any reviewer who checks will find it. The honest read: **the recommendation rests on a directionally consistent pattern across five independent cost metrics plus two highly significant funnel metrics — not on the CPP point estimate alone.**
>
> There is also a genuine counter-argument that deserves airing: on a **per-impression** basis Test is significantly *more* efficient at producing purchases (Finding 1). Control's advantage is not conversion quality at the top — it is that its impressions cost 64.5% less. Had CPMs been equal, **Test would have been the correct choice.** That conditional is stated explicitly in the [Decision Memo](docs/05-decision-memo.md#options-considered) so the decision can be revisited if media costs shift.

---

## 4. Finding 6 — Stress-testing reversed the recommendation

The findings above are built on campaign-level aggregates. When **row-level daily data** became available, I re-ran everything. Two conclusions did not survive.

| Original claim | Verdict on row-level data |
|---|---|
| CTR, cart rate, purchase rate, CPM findings | ✅ **All confirmed** — reproduced to 3 decimals |
| Cart leak is real | ✅ **Strengthened** — survives spend-matching; Control wins **23/30 days, 7/7 weekdays** (Wilcoxon p = 0.0003) |
| CPM premium is real | ✅ **Strengthened** — survives spend-matching at **+61%**; Control wins **27/30 days** |
| **CPP gap +12.3%, worth $101K/yr** | ❌ **Overstated 5.3×** → **+2.2%** at matched daily spend, ~$19K/yr |
| **Control is more cost-efficient** | ⚠️ **Coin flip** — Control wins CPP on **exactly 15 of 30 days**; paired Wilcoxon **p = 0.46** |
| Auction saturation is a risk *(assumed)* | ✅ **Now evidenced** — Control's CPP rises **+36%** from its low to high spend tercile (Spearman ρ = +0.388, p = 0.034) |

**The mechanism.** Test ran **12% hotter every day** ($2,563 vs. $2,288 mean daily spend), and cost per purchase rises with daily spend *in both arms*. Match the arms on daily spend and **four-fifths of Control's apparent cost advantage disappears** — while the CPM premium and the cart leak are untouched, because those are properties of the campaigns rather than of the spend level.

### The revised recommendation

**Repair Test's two defects. Do not reallocate budget on the cost gap.**

| Priority | Action | Rationale | Success measure |
|---|---|---|---|
| **P0** | **Landing-page isolation test** (2×2 factorial, Test creative → Control landing) | Worth **+10,507 purchases/mo (+67%)** on the same budget | Cart rate recovers toward 24% of clicks |
| **P0** | **Audience & placement audit** for the CPM premium | Worth **+10,089 purchases/mo (+65%)** — a co-equal lever, and likely a config change rather than an engineering build | CPM gap closes to < 20% |
| **P1** | Hold allocation roughly flat (~55/45, not 65/35) | The +2.2% matched gap doesn't justify a large shift, and shifting budget *into* Control pushes it up its own spend-CPP curve | Blended CPP does not rise |
| **Ongoing** | Track **cost-per-cart and CPM separately** | One blended metric hides which of the two independent problems is moving | Weekly; alert at cost-per-cart > $2.00 |

**Quantified stakes, corrected.**

| Prize | Value | Basis |
|---|---:|---|
| ~~Budget reallocation (unmatched)~~ | ~~$8,440/mo~~ | ~~+12.3% CPP gap~~ |
| Budget reallocation (matched) | **$1,607/mo** | +2.2% gap, and it erodes as you act on it |
| **Fixing Test's CPM** | **~$49,600/mo** | +10,089 purchases/mo at baseline CPP, **no extra budget** |

**Fixing Test is ~31× the reallocation prize.** The two workstreams are near-identical levers (0.96× ratio) and *multiplicative* — doing both yields **+175%**, not the +132% of adding them. Neither is optional.

> **Why the original recommendation optimised the wrong thing.** Reallocation looked attractive because the unmatched CPP gap looked large. It isn't, it isn't statistically established, and it shrinks the moment you act on it. The repair prize is large, additive, and rests on the two findings that survived every robustness check. Full working, including a bootstrap that **failed** to resolve the primary metric and a second denominator error I caught, in **[09 — Robustness Deep-Dive](docs/09-robustness-deep-dive.md)**.

---

## 5. Case Study Documentation

This repository is structured as a complete product-management artefact set — the documents a PM would actually produce and circulate around an experiment of this kind.

| # | Document | What it demonstrates |
|---|---|---|
| 01 | **[Product Requirements Document](docs/01-product-requirements.md)** | Problem framing, user segments, goals/non-goals, MoSCoW-prioritised requirements, acceptance criteria |
| 02 | **[Experiment Design & Power Analysis](docs/02-experiment-design.md)** | Hypotheses, OEC selection, MDE and sample-size math, randomisation-unit reasoning, guardrails, stopping rules, multiple-comparison control |
| 03 | **[Metrics Framework](docs/03-metrics-framework.md)** | North Star metric, driver tree, AARRR funnel mapping, HEART adaptation, metric tiering, instrumentation spec |
| 04 | **[Results Readout](docs/04-results-readout.md)** | Full statistical results, funnel diagnostics, cost ladder, interpretation |
| 05 | **[Decision Memo](docs/05-decision-memo.md)** | One-page executive memo: recommendation, options considered, trade-offs, dissent, sign-off |
| 06 | **[Roadmap & GTM Plan](docs/06-roadmap-and-gtm.md)** | RICE-prioritised backlog, 90-day roadmap, rollout plan, budget-reallocation sequencing |
| 07 | **[Stakeholder Alignment](docs/07-stakeholder-alignment.md)** | RACI matrix, stakeholder map, comms plan, risk register with mitigations |
| 08 | **[Limitations & Learnings](docs/08-limitations-and-learnings.md)** | Threats to validity, statistical caveats, what I would do differently, retro |
| 09 | **[Robustness Deep-Dive](docs/09-robustness-deep-dive.md)** | Re-running the analysis on row-level data, the confound it exposed, and the recommendation revision it forced |
| — | **[Portfolio Bullets](docs/portfolio-bullets.md)** | Résumé- and interview-ready framings of this work |

---

## 6. Repository Structure

```
A_B_Testing_Kaggle_Dst/
├── README.md                          # This case study (start here)
├── index.html                         # GitHub Pages case-study landing page
├── assets/
│   └── app.js                         # Tableau JS API embed + PDF/image export
├── docs/                              # PM artefact set (01–08 + portfolio bullets)
├── notebooks/
│   └── A_B_Testing.ipynb              # Full analysis: cleaning → funnel → stats → export
├── data/
│   ├── README.md                      # Dataset provenance, schema, known issues
│   ├── control_group.csv              # Raw arm A export (30 days)
│   └── test_group.csv                 # Raw arm B export (30 days)
├── exports/                           # Generated analysis outputs
│   ├── daily_metrics.csv              # Per-day CPP/CPM/cart rate, both arms
│   ├── robustness_checks.csv          # Every check behind docs/09
│   ├── test_results.csv               # 4 hypothesis tests w/ CIs + effect sizes
│   ├── cost_ladder.csv                # CPM → CPA ladder
│   ├── funnel_conversion.csv          # Stage-over-stage rates
│   └── final_a_b_testing.csv          # Combined cleaned dataset (Tableau source)
├── requirements.txt                   # Reproducible Python environment
└── LICENSE
```

---

## 7. Method & Tooling

**Used in this analysis**

| Layer | Tooling |
|---|---|
| Analysis | **Python** — `pandas` (wrangling), `numpy`, `scipy.stats` (Welch's t-test), `statsmodels` (two-proportion Z-test) |
| Visualisation | `matplotlib`, `seaborn` (funnel volume charts, 95% CI forest plot) |
| BI & reporting | **Tableau Public** — funnel dashboard, KPI tiles, daily trend, cost-efficiency views |
| Publishing | **GitHub Pages** + Tableau JavaScript API (embedded viz with PDF/PNG export) |
| Version control | **Git / GitHub** |

**Statistical methods**

- **Two-proportion Z-test** — rate metrics (purchase rate, CTR, add-to-cart rate)
- **Welch's t-test** — daily cost-per-purchase; unequal-variance form, correctly preferred over Student's t
- **95% confidence intervals** on every rate difference, reported alongside every p-value
- **Effect sizes** — Cohen's h for proportions, Cohen's d for means; significance without magnitude is not a decision input
- **Bonferroni correction** — family-wise error control across the metric family (α = 0.0125 for 4 tests); **conclusions unchanged**
- **Power analysis** — retrospective MDE computation confirming the design was adequately powered (see [02](docs/02-experiment-design.md))

**Proposed production instrumentation** *(not used here — this analysis ran on a daily-aggregate ad-platform export; documented in [03-metrics-framework.md](docs/03-metrics-framework.md) as the operational target state)*

Product analytics (Amplitude / Mixpanel / GA4) for user-level funnel events · warehouse (BigQuery / Snowflake) + dbt for the metric layer · experimentation platform (Optimizely / GrowthBook) for assignment and sequential testing · Jira + Confluence for the experiment register.

---

## 8. Data

**Source.** Public A/B testing dataset (Kaggle), structured as a two-campaign paid-social performance export.
**Grain.** One row per campaign per day — **30 days × 2 campaigns = 60 rows**, 01–30 Aug 2019.
**Measures.** Spend (USD), Impressions, Reach, Website Clicks, Searches, View Content, Add to Cart, Purchase.

The dataset is **daily aggregate, not user-level**. This is the single most important constraint on the analysis and it shapes several conclusions — see [Limitations](docs/08-limitations-and-learnings.md#1-the-randomisation-unit-problem) for why, and [data/README.md](data/README.md) for schema and setup.

---

## 9. Reproducing the Analysis

```bash
git clone https://github.com/alpken/A_B_Testing_Kaggle_Dst.git
cd A_B_Testing_Kaggle_Dst

python -m venv .venv && source .venv/bin/activate    # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Place control_group.csv and test_group.csv in data/ — see data/README.md
jupyter notebook notebooks/A_B_Testing.ipynb
```

Serving the dashboard page locally:

```bash
python -m http.server 8000     # then open http://localhost:8000
```

---

<div align="center">

**Product analytics & experimentation case study**
**[Live Dashboard](https://alpken.github.io/A_B_Testing_Kaggle_Dst/)** · **[Decision Memo](docs/05-decision-memo.md)** · **[Portfolio Bullets](docs/portfolio-bullets.md)**

</div>
