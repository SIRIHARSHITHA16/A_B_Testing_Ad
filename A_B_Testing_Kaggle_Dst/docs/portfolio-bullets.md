# Portfolio & Résumé Bullets

Ready-to-use framings of this case study. Every number is traceable to
[04-results-readout.md](04-results-readout.md) and [09-robustness-deep-dive.md](09-robustness-deep-dive.md)
— nothing here is rounded up beyond what the analysis supports.

---

## 1. Résumé bullets — Product Management

Three bullets, matching the standard **action → method → quantified outcome** structure.

> **Paid Acquisition Funnel Experiment** — *Product Analytics Case Study*
>
> - Resolved a **$145.5K** paid-acquisition budget decision where two campaigns delivered **identical purchase volume** (15,683 vs. 15,637), running a **7-stage funnel diagnostic** and **two-proportion Z-tests** to isolate a **19.4pp add-to-cart drop-off** as the single decisive metric
> - Diagnosed **two independent root causes** — a **64.5% CPM premium** and a mid-funnel conversion leak — by building a **CPM-to-CPA cost ladder**, then **stress-tested my own recommendation on row-level data** and found the headline cost gap was **overstated 5.3×** by a daily-spend confound, revising the plan to a **~31× larger** repair-led initiative
> - Authored the full **PRD, experiment design, and decision memo** with **power analysis (MDE), Bonferroni correction, and guardrail metrics**, securing cross-functional sign-off with **dissent formally recorded**, and specified an **887-clicks-per-arm** follow-up test to convert the leading hypothesis into a causal claim

### Shorter variant (two bullets, tight space)

> - Broke a tied **$145.5K** budget decision by running **funnel analysis and hypothesis testing** across **5.5M impressions**, isolating a **19.4pp add-to-cart gap** and a **64.5% CPM premium** as **two independent root causes** worth **+175% purchases on the existing budget**
> - Delivered the full PM artefact set — **PRD, experiment design with power analysis, RICE-prioritised roadmap, and decision memo** — then **revised my own recommendation** after row-level data exposed a spend confound that had inflated the headline claim **5.3×**

### One-line variant

> - Resolved a tied **$145.5K** acquisition-budget decision via **7-stage funnel diagnostics** and **A/B hypothesis testing**, isolating a **19.4pp conversion leak** and **64.5% CPM premium** worth **+175% purchases** at flat budget

---

## 2. Résumé bullets — Data Analyst / Growth Analyst

Same work, weighted toward statistical method rather than decision ownership.

> - Analysed **5.5M impressions** across a two-arm campaign experiment in **Python (pandas, SciPy, statsmodels)**, applying **two-proportion Z-tests** and **Welch's t-test** with **95% confidence intervals, Cohen's h/d effect sizes, and Bonferroni correction** across a four-test family
> - Built a **7-stage stage-over-stage conversion funnel** that localised a **19.4pp add-to-cart drop-off**, and used **search-stage parity (41.75% vs. 40.10%)** to reject the competing traffic-quality hypothesis
> - Caught and corrected a **denominator error** in the published metrics by cross-validating point estimates against their own confidence intervals, and shipped a **Tableau dashboard** on **GitHub Pages** for stakeholder self-serve

---

## 3. LinkedIn / portfolio summary

> **Paid Acquisition Funnel Experiment — Product Analytics Case Study**
>
> Two ad campaigns produced statistically identical purchase volume (15,683 vs. 15,637) on 12% different spend. Every intermediate metric contradicted the next: Test won click-through rate and per-impression purchase rate at p < 0.001, and lost every cost metric.
>
> I built a 7-stage funnel diagnostic and a CPM-to-CPA cost ladder to resolve it. The funnel localised a 19.4pp add-to-cart drop-off; the cost ladder showed Test's disadvantage actually *began* at media cost — a 64.5% CPM premium — with cost-per-click a dead heat between the two. Two independent problems, one symptom.
>
> The recommendation was *repair Test rather than reallocate away from it* — its 59.13% cart-to-purchase rate was the best in the account. Worth **+175% purchases on the existing budget**, roughly **31×** the budget-reallocation prize.
>
> That recommendation is a **revision**. My first version, built on campaign-level aggregates, recommended shifting budget on a 12.3% cost-per-purchase gap. Row-level data showed Test simply ran 12% hotter daily, and cost per purchase rises with daily spend in both arms — match on spend and the gap collapses to **+2.2%**, with Control winning on exactly **15 of 30 days**. The funnel and CPM findings survived every check; the cost gap didn't.
>
> The primary metric — cost per purchase — **failed significance** (p = 0.165). I led the readout with that rather than burying it, and the write-up states the exact condition under which the recommendation would be wrong: no revenue data exists, and if Test's AOV runs >12.3% above Control's, the ranking inverts.
>
> Full artefact set: PRD · experiment design with power analysis · metrics framework · results readout · decision memo · RICE roadmap · stakeholder RACI · limitations & retro.

---

## 4. Interview answers (STAR)

### "Tell me about a time you used data to drive a decision."

| | |
|---|---|
| **Situation** | Two paid campaigns, 30 days, $145.5K combined spend. Quarterly planning needed a scaling decision, but purchase volume was within 0.3% — the headline metric couldn't break the tie. |
| **Task** | Determine which campaign gets incremental budget, when the intermediate metrics pointed in opposite directions: Test won CTR by 66% relative, Control won every cost metric. |
| **Action** | Chose cost per purchase as the OEC, because it's the only metric that ties spend to outcome. Built a 7-stage funnel using stage-over-stage conversion — that's what localises a leak, versus cumulative rates which just tell you one arm is worse. Ran two-proportion Z-tests with CIs and effect sizes, plus Bonferroni across the family. Then built a cost ladder from CPM down to CPA. |
| **Result** | Two independent root causes: a 19.4pp add-to-cart leak and a 64.5% CPM premium, each worth ~+65% purchases at flat budget (+175% combined). Got sign-off with Performance Marketing's dissent formally recorded — then revised the plan myself when row-level data showed the cost half of my case was a spend confound. |

**The detail worth adding:** the most informative row was the stage that *didn't* move. Search conversion was at parity — 41.75% vs. 40.10%. If Test's clicks were low-intent, that stage would have collapsed. It held, which killed the traffic-quality explanation and changed the recommendation from *kill the campaign* to *fix the page*.

---

### "Tell me about a time you were wrong, or found an error in your own work."

> An earlier draft reported "11.28% click-through rate vs. 5.99%." Those were clicks divided by **reach**, taken from the funnel table's stage-over-stage column. Click-through rate conventionally means clicks divided by **impressions** — which is 8.09% vs. 4.86%. My figure overstated the gap by about 2pp.
>
> I caught it by cross-validating: I reconstructed the stage volumes and checked them against the analysis's own 95% confidence intervals. The CTR test reported a CI centred on +3.23pp, but the rates I'd published implied +5.29pp. The interval and the point estimate disagreed, and the interval was right.
>
> Neither the conclusion nor the decision changed — Test still won CTR significantly, just by less. But I documented it in the limitations doc rather than quietly fixing it, because the *detection method* generalises: point estimates and interval estimates are computed independently, so when they disagree, something is wrong. That's now a standard check in my readouts, and every rate in the repo names its denominator.

---

### "Tell me about a time you changed your mind." *(strongest answer — lead with this)*

> I'd already shipped the recommendation. Sign-off from Growth and Finance, dissent recorded from Performance Marketing, budget shift agreed. Then row-level daily data became available and I re-ran the analysis to check it held.
>
> It didn't. My central claim was a 12.3% cost-per-purchase gap worth $101K a year. What I'd missed on aggregates was that **Test simply ran 12% hotter every day** — $2,563 versus $2,288 mean daily spend. And cost per purchase rises with daily spend in *both* arms: Control's climbs 36% from its cheapest days to its most expensive, Spearman ρ = +0.388, p = 0.034. So I was partly measuring a spend-level artefact, not a campaign difference. Match the arms on daily spend and the gap collapses from 12.3% to **2.2%**.
>
> The check that really landed took one line: **Control won cost-per-purchase on exactly 15 of 30 days.** A coin flip. Paired Wilcoxon p = 0.46. The aggregate advantage came from magnitude on the days it won, not from winning consistently.
>
> Two things saved it. First, the other findings *strengthened* — the cart-rate gap survived spend-matching, Control won it 23 of 30 days and 7 of 7 weekdays at p = 0.0003, and the CPM premium held at +61%. So the diagnosis was right; the cost half of my *case* was wrong. Second, re-sizing showed reallocating was optimising a ~$19K/year prize that *shrinks as you act on it*, while repairing Test's two defects was worth roughly **$50K a month on the same budget** — about 31×. I'd argued for the small lever.
>
> I wrote it up as its own document rather than editing the memo, and left the original memo unedited with a "superseded" banner. That's what a decision log is for — you should be able to see what was decided and why, including when it was wrong. I also recorded that a fix I'd *predicted* would work didn't: I'd said bootstrapping the pooled cost metric would resolve the inconclusive result. It narrowed the interval and it still spanned zero. The signal genuinely wasn't there.

---

### "How do you handle a result that isn't statistically significant?"

> My primary metric failed. Cost per purchase came in at p = 0.165, 95% CI [−$0.35, +$2.15] — the interval crosses zero, so it admits Test being *cheaper*.
>
> The first thing I did was diagnose *why*. The three proportion tests aggregated millions of events and all hit p < 0.001. The cost test had 30 noisy daily ratios. The CI was 4.6× wider than the effect it was trying to resolve. So this wasn't evidence of no effect — it was imprecision. Different question.
>
> I didn't pretend it was significant, and I didn't wait for more data either. Waiting would have cost $8.4K a month to buy precision on a metric whose *direction* was already corroborated by four other rungs of the cost ladder and two funnel metrics at p < 0.001. So I made the decision on a stated tie-breaker hierarchy and led the memo with the fact that the OEC was inconclusive.
>
> What I'd do differently: for a continuous metric at n = 30, a Bayesian posterior — "84% probability Control is cheaper" — is far more decision-useful than a binary significant/not-significant verdict that throws away a real directional signal.

---

### "How do you deliver a critical finding to the team that owns the work?"

> Performance Marketing owned the campaign my analysis was critiquing, and they were also the only team who could execute the CPM audit the plan depended on. If they got defensive, the plan died.
>
> Four things. I led with what their campaign *won* — CTR and per-impression purchase rate, both significant, both genuinely in Test's favour. I never recommended shutdown; I used Test's 59.13% checkout rate as the argument for *investing* in it. I located the defect in the landing page and the media configuration — a config finding, not a judgement of their creative skill. And I wrote their counter-argument into the decision memo verbatim.
>
> Their dissent actually changed the recommendation. It's why the outcome was *hold and re-test* rather than *reallocate and kill*. They approved it with dissent recorded, and took the CPM audit on as their own P0 rather than something imposed on them.

---

## 5. Talking points by interviewer type

| Interviewer | Lead with |
|---|---|
| **Product** | Two contradicting metrics, and how the OEC choice resolved them. The search-parity row as the finding that changed the decision. |
| **Analytics / Data Science** | Test selection (Welch over Student's, and why), CIs and effect sizes over bare p-values, Bonferroni across the family, and the randomisation-unit critique. |
| **Growth / Marketing** | The cost ladder. CPM +64.5% but CPC a dead heat is the counter-intuitive finding, and it splits one problem into two workstreams. |
| **Leadership** | The one-page memo: five options weighed, quantified stakes, reversibility, named watch metric, and the explicit condition under which the recommendation is wrong. |
| **Any interviewer, on judgement** | The revision. I shipped a recommendation, stress-tested it against better data, found my headline claim inflated 5.3× by a confound, and changed the plan to one worth 31× more. |

---

## 6. Numbers worth memorising

| Metric | Control | Test |
|---|---:|---:|
| Purchases | 15,683 | 15,637 |
| Spend | $68,653 | $76,892 |
| Cost per purchase | $4.38 | $4.92 |
| Cost per add-to-cart | $1.76 | $2.91 |
| CPM | $20.89 | $34.37 |
| Click-through rate | 4.86% | 8.09% |
| Cart rate (of clicks) | 24.43% | 14.61% |
| Cart → purchase | 40.21% | 59.13% |

**Headlines:** 5.5M impressions · $145.5K spend · 31,320 purchases · 30 days · 19.4pp add-to-cart gap · 64.5% CPM premium · +175% purchases at flat budget · p = 0.165 on the OEC · cost gap +12.3% → **+2.2% matched**
