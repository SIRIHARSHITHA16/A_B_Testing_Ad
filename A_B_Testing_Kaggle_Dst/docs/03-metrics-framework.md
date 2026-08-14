# Metrics Framework

| Field | Value |
|---|---|
| **Document type** | Metrics framework & instrumentation specification |
| **Scope** | Paid acquisition funnel, purchase conversion |
| **Status** | ✅ Definitions applied in this analysis · ⬜ Production instrumentation proposed |
| **Owner** | Product Manager (Growth) |
| **Related** | [02-experiment-design.md](02-experiment-design.md) · [04-results-readout.md](04-results-readout.md) |

---

## 1. North Star Metric

> ## Purchases per Dollar of Acquisition Spend
> **( = 1 ÷ Cost per Purchase )**

| Property | Assessment |
|---|---|
| **Reflects customer value delivered** | ✅ Every unit is a real completed purchase |
| **Reflects business value captured** | ✅ Normalised by the cost of obtaining it |
| **Actionable by the team** | ✅ Movable through creative, targeting, bid strategy, and landing experience |
| **Resistant to gaming** | ⚠️ Partially — can be inflated by narrowing to already-converting audiences, which is why **volume is a guardrail** |
| **Sensitive enough to move within a cycle** | ⚠️ Noisy at daily grain; the reason CPP returned p = 0.165 |

**Observed:** Control **0.228 purchases/$** (CPP $4.38) · Test **0.203 purchases/$** (CPP $4.92) — a **12.3% efficiency gap**.

### 1.1 Why not one of the obvious alternatives

| Rejected candidate | Why it fails as a North Star |
|---|---|
| Total purchases | Rewards spending more. At 15,683 vs. 15,637 it is a tie by construction and gives no allocation signal. |
| Click-through rate | Pure vanity risk. Test wins by 67% relative and is still the wrong campaign to scale. This metric would have produced the wrong decision. |
| Conversion rate per impression | Ignores the cost of the impression — the entire mechanism by which Test loses (CPM +64.5%). |
| ROAS / contribution margin per acquisition | **Theoretically correct and unavailable.** No revenue, AOV, or margin data. Named here as the target-state North Star once revenue is instrumented ([§6](#6-production-instrumentation-target-state)). |

> **Honest limitation.** A cost-side North Star is blind to value-side differences. If Test's higher-intent users carry a materially higher AOV, the ranking could invert. This is [open question Q3](01-product-requirements.md#8-open-questions) and the single most important gap in the framework.

---

## 2. Metric Driver Tree

Decomposing the North Star into levers a team can actually pull. Each node is a place where an intervention could work.

```
                       PURCHASES PER DOLLAR  (1 / CPP)
                         C: 0.228   T: 0.203   (−12.3%)
                                    │
              ┌─────────────────────┴─────────────────────┐
              ▼                                           ▼
    MEDIA EFFICIENCY                            FUNNEL EFFICIENCY
    "cost to get attention"                     "converting attention to revenue"
    CPM  C $20.89 │ T $34.37  (+64.5%) ◀── PROBLEM 1     │
              │                                           │
      ┌───────┴────────┐                     ┌────────────┼────────────┐
      ▼                ▼                     ▼            ▼            ▼
  Reach rate      Frequency            TOP FUNNEL    MID FUNNEL   BOTTOM FUNNEL
  C 81.09%        C 1.23×              CTR           Cart rate    Cart→Purchase
  T 71.72% ◀──    T 1.39× ◀──          C 4.86%       C 24.43%     C 40.21%
  narrower        over-exposed         T 8.09% ✅    T 14.61% ◀── T 59.13% ✅
  audience        audience             Test wins     PROBLEM 2    Test wins
                                                     (largest gap)
```

**What the tree makes visible:** Test's deficit is **not** a single failure. It loses on **media efficiency** (CPM, reach rate, frequency) and on **mid-funnel conversion** (cart rate), while *winning* top-funnel and bottom-funnel. Two independent problems → two independent workstreams in the [roadmap](06-roadmap-and-gtm.md). An intervention on creative alone addresses at most half the gap.

---

## 3. Metric Definitions — Explicit Denominators

> **Standing rule for this project: no rate is ever published without naming its denominator.** Violating this produced a real error in an earlier draft — clicks-per-reach (11.28%) was labelled "CTR" when true CTR is 8.09%, overstating the gap by ~2pp. See [08 §4](08-limitations-and-learnings.md#4-denominator-discipline--a-corrected-metric).

### 3.1 Volume measures (Aug 2019, 30 days)

| Measure | Control | Test | Definition |
|---|---:|---:|---|
| Spend | $68,653 | $76,892 | Total media cost, USD |
| Impressions | 3,286,256 | 2,236,955 | Ad renders served |
| Reach | 2,664,825 | 1,604,344 | Unique users reached |
| Website Clicks | 159,623 | 180,970 | Clicks through to site |
| Searches | 66,639 | 72,569 | On-site search events |
| View Content | 58,316 | 55,740 | Product/content detail views |
| Add to Cart | 39,000 | 26,446 | Cart-addition events |
| Purchases | 15,683 | 15,637 | Completed orders |

*Volume figures are reconstructed from the notebook's published ratios and validated against its reported 95% confidence intervals — all three reproduce to within rounding. See [04 §1](04-results-readout.md).*

### 3.2 Rate metrics — two denominator conventions, both reported

| Metric | Numerator ÷ Denominator | Control | Test | Δ |
|---|---|---:|---:|---:|
| **Impression-denominated** | | | | |
| Reach rate | Reach ÷ Impressions | 81.09% | 71.72% | −9.37pp |
| Click-through rate (CTR) | Clicks ÷ **Impressions** | 4.86% | 8.09% | **+3.23pp** |
| Purchase rate | Purchases ÷ **Impressions** | 0.477% | 0.699% | **+0.22pp** |
| **Stage-over-stage** (each ÷ immediately preceding stage) | | | | |
| Click rate of reach | Clicks ÷ **Reach** | 5.99% | 11.28% | +5.29pp |
| Search rate | Searches ÷ Clicks | 41.75% | 40.10% | −1.65pp |
| Content-view rate | View Content ÷ Searches | 87.51% | 76.81% | −10.70pp |
| **Cart rate (stage)** | Add to Cart ÷ View Content | **66.88%** | **47.45%** | **−19.43pp** |
| Checkout rate | Purchases ÷ Add to Cart | 40.21% | **59.13%** | **+18.92pp** |
| **Click-denominated** (used for hypothesis testing) | | | | |
| **Cart rate (of clicks)** | Add to Cart ÷ **Clicks** | **24.43%** | **14.61%** | **−9.82pp** |
| Click→purchase rate | Purchases ÷ Clicks | 9.83% | 8.64% | −1.19pp |
| **Derived** | | | | |
| Frequency | Impressions ÷ Reach | 1.23× | 1.39× | +0.16× |

> **Reading the two cart-rate figures.** −19.43pp (of view-content) and −9.82pp (of clicks) describe the same leak against different bases. The **click-denominated figure is the one hypothesis-tested**, because clicks are the cleanest available proxy for "a user who arrived with intent." Both are reported because the stage-over-stage view is what *localises* the leak, while the click-denominated view is what *sizes* it.

### 3.3 Cost metrics

| Metric | Formula | Control | Test | Test penalty |
|---|---|---:|---:|---:|
| CPM | Spend ÷ Impressions × 1,000 | **$20.89** | $34.37 | +64.5% |
| Cost per 1,000 reach | Spend ÷ Reach × 1,000 | **$25.76** | $47.93 | +86.0% |
| CPC | Spend ÷ Clicks | $0.43 | **$0.42** | −1.2% |
| Cost per search | Spend ÷ Searches | **$1.03** | $1.06 | +2.8% |
| Cost per add-to-cart | Spend ÷ Add to Cart | **$1.76** | $2.91 | +65.2% |
| **CPP** (North Star inverse) | Spend ÷ Purchases | **$4.38** | $4.92 | +12.3% |

**The cost ladder read top to bottom is the story:** Test starts **64.5% behind** on media cost → its 67% CTR advantage claws that back to a **dead heat at CPC** → the cart leak reopens the gap to **+65.2%** → strong checkout conversion narrows it to **+12.3% at CPP**. Test is losing and winning at different stages, and only the full ladder shows where.

---

## 4. Metric Tiering

| Tier | Purpose | Metrics | Review cadence |
|---|---|---|---|
| **Tier 1 — North Star** | Single measure of success | Purchases per dollar (1 ÷ CPP) | Weekly |
| **Tier 2 — Primary drivers** | Decision-grade inputs; move these to move Tier 1 | CPM · CTR · Cart rate (of clicks) · Checkout rate | Weekly |
| **Tier 3 — Diagnostics** | Localise a Tier 2 regression | Reach rate · Frequency · Search rate · Content-view rate · CPC · cost per search · cost per cart | On investigation |
| **Tier 4 — Guardrails** | Must not degrade regardless of Tier 1 | Purchase volume · daily spend variance · reach rate floor (65%) · frequency ceiling (2.0×) · CPP ceiling (125% of best arm) | Automated alerting |
| **Tier 5 — Counter-metrics** | Detect gaming of Tier 1 | Audience size · new-user share · repeat-purchase rate · organic-traffic cannibalisation | Monthly |

### 4.1 The watch metric

**Primary watch metric: Cost per Add-to-Cart** — alert threshold **> $2.00**.

| Selection criterion | Why cost-per-cart wins |
|---|---|
| **Leading, not lagging** | Moves before CPP does — cart events precede purchases |
| **Sensitive to both root causes** | Rises if CPM inflates (media problem) *or* if cart rate falls (funnel problem). One metric, both failure modes. |
| **Large observed signal** | +65.2% gap — far above measurement noise |
| **Sufficient daily volume** | 39,000 / 26,446 events per arm per month → reliable daily readings |
| **Directly actionable** | Maps to a named owner and a specific intervention |

### 4.2 Counter-metric rationale

The North Star can be gamed by narrowing targeting to audiences that were going to convert anyway — CPP improves while incremental growth stops. **New-user share** and **audience size** are tracked specifically to catch this. Test's **71.72% reach rate and 1.39× frequency** are early signs of exactly this pattern, which is why the [roadmap](06-roadmap-and-gtm.md) treats audience breadth as a workstream rather than an afterthought.

---

## 5. Framework Mappings

### 5.1 AARRR (Pirate Metrics) — where this work sits

| Stage | Metric in this analysis | Control | Test | Focus |
|---|---|---:|---:|:---:|
| **Acquisition** | CTR, CPM, CPC | 4.86% / $20.89 / $0.43 | 8.09% / $34.37 / $0.42 | ✅ In scope |
| **Activation** | Search rate, content-view rate | 41.75% / 87.51% | 40.10% / 76.81% | ✅ In scope |
| **Revenue** | Cart rate, checkout rate, CPP | 24.43% / 40.21% / $4.38 | 14.61% / 59.13% / $4.92 | ✅ **Primary focus** |
| **Retention** | Repeat purchase, cohort retention | — | — | ❌ Not measurable (aggregate data) |
| **Referral** | Share rate, viral coefficient | — | — | ❌ Out of scope |

This is an **Acquisition → Revenue** analysis. Retention and Referral are unmeasurable in daily-aggregate data — stated plainly rather than glossed, because a paid-acquisition decision made without retention data is genuinely incomplete: a campaign with worse CPP but better retention could be the correct investment.

### 5.2 HEART — adapted to a conversion funnel

Google's HEART framework, adapted for a transactional acquisition context:

| HEART dimension | Adapted metric | Signal | Observation |
|---|---|---|---|
| **Happiness** | Checkout completion rate (proxy for satisfaction with the offer) | Test **59.13%** vs. Control 40.21% | Test's surviving users are *more* satisfied — the campaign is not the problem |
| **Engagement** | Search rate per click | 41.75% vs. 40.10% | Near parity — **rules out low-quality traffic** |
| **Adoption** | Add-to-cart rate per click | 24.43% vs. **14.61%** | **The defect.** Users engage but do not adopt the purchase intent. |
| **Retention** | Repeat purchase rate | Not measurable | Instrumentation gap |
| **Task Success** | Click → purchase rate | 9.83% vs. 8.64% | Test's end-to-end task success is lower *despite* better checkout — the mid-funnel leak dominates |

> **Why HEART earns its place here.** Splitting *Engagement* (parity) from *Adoption* (large deficit) is what discriminates "bad traffic" from "good traffic, broken experience." A funnel-only view shows a drop; HEART explains what kind of drop it is — and that distinction is the difference between killing the campaign and fixing it.

---

## 6. Production Instrumentation (Target State)

> **Not used in this analysis.** This work ran on a daily-aggregate ad-platform export. This section specifies what would be required to answer the questions the current data cannot — and is the honest answer to "what would you need to do this properly?"

### 6.1 Event specification

| Event | Trigger | Required properties |
|---|---|---|
| `ad_impression` | Ad rendered | `user_id`, `campaign_id`, `creative_id`, `placement`, `audience_segment`, `bid_amount`, `timestamp` |
| `ad_click` | Ad clicked | `user_id`, `campaign_id`, `creative_id`, `landing_page_variant`, `timestamp` |
| `page_view` | Landing page loaded | `user_id`, `page_variant`, `load_time_ms`, `device`, `timestamp` |
| `search` | On-site search | `user_id`, `query`, `results_count`, `timestamp` |
| `view_content` | Product detail viewed | `user_id`, `product_id`, `price`, `in_stock`, `timestamp` |
| `add_to_cart` | Item added | `user_id`, `product_id`, `price`, `quantity`, `cart_value`, `timestamp` |
| `begin_checkout` | Checkout started | `user_id`, `cart_value`, `item_count`, `timestamp` |
| `purchase` | **Order completed** | `user_id`, `order_id`, **`revenue`**, `margin`, `items`, `discount_applied`, `is_first_purchase`, `timestamp` |

**Two additions carry the most value:**
- **`revenue` and `margin` on `purchase`** — unlocks the correct North Star (contribution margin per acquisition) and resolves [Q3](01-product-requirements.md#8-open-questions), the AOV question that could invert the entire ranking.
- **`landing_page_variant` on `ad_click`** — makes the landing-page hypothesis directly testable instead of inferred, and is the enabling requirement for [EXP-NEXT-LANDING-ISOLATION-01](02-experiment-design.md#8-follow-up-experiment-brief).

### 6.2 Proposed stack

| Layer | Tooling | Purpose |
|---|---|---|
| Client instrumentation | **Segment** / GTM | Single event schema across web and app |
| Product analytics | **Amplitude** / Mixpanel / GA4 | Self-serve funnel and cohort analysis at user grain |
| Warehouse | **BigQuery** / Snowflake | Immutable event store; joins ad spend to order revenue |
| Transformation | **dbt** | Version-controlled metric definitions — one canonical denominator per metric |
| Experimentation | **GrowthBook** / Optimizely | User-level assignment, SRM checks, sequential testing, CUPED |
| BI & reporting | **Tableau** *(used here)* / Looker | Stakeholder dashboards |
| Experiment register | **Confluence** + **Jira** | Pre-registration of hypotheses, OEC, and decision rules |

### 6.3 What each upgrade unlocks

| Upgrade | Unlocks | Fixes |
|---|---|---|
| User-level events | User-level randomisation → **causal** claims | [02 §3](02-experiment-design.md#3-randomisation--assignment) |
| Revenue on `purchase` | ROAS, contribution margin, LTV:CAC | The North Star's blind spot |
| Pre-period covariates | **CUPED** variance reduction → materially smaller samples | [02 §9](02-experiment-design.md#9-design-critique--what-pre-registration-would-have-changed) |
| dbt metric layer | One canonical definition per metric | The denominator error in [08 §4](08-limitations-and-learnings.md) |
| Sequential testing | Valid continuous monitoring and early stopping | [02 §7.2](02-experiment-design.md#72-stopping-rules) |
| Creative/placement dimensions | Attributes the CPM premium to a specific misconfiguration | [Q2](01-product-requirements.md#8-open-questions) |

---

## 7. Reporting Cadence

| Artefact | Frequency | Audience | Contents |
|---|---|---|---|
| Guardrail alerts | Real-time | Growth, Performance Marketing | Tier 4 breaches only |
| Watch-metric check | Weekly | Growth | Cost per add-to-cart vs. $2.00 threshold |
| Funnel scorecard | Weekly | Growth, Marketing, Web Eng | Tier 1–2, with stage-over-stage deltas |
| Experiment readout | Per experiment | All stakeholders | Full statistical treatment — format per [04](04-results-readout.md) |
| Efficiency review | Monthly | Growth Lead, Finance | North Star trend, budget allocation, annualised impact |
| Framework review | Quarterly | PM, Data Science | Metric definitions, tiering, thresholds |
