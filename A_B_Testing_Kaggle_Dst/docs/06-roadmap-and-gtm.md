# Roadmap & Rollout Plan

| Field | Value |
|---|---|
| **Document type** | Prioritised roadmap & rollout plan |
| **Horizon** | 90 days |
| **Owner** | Product Manager (Growth) |
| **Inputs** | [Decision Memo](05-decision-memo.md) · [Results Readout](04-results-readout.md) |
| **Prioritisation method** | RICE, with a documented tie-breaker |

---

## 1. Strategic Framing — Two Problems, Two Workstreams

The diagnostic found **two independent defects** in the Test campaign that happen to share a symptom. Treating them as one problem is the most likely way to under-deliver on this roadmap.

| Workstream | Root cause | Evidence | Owner | Fix type |
|---|---|---|---|---|
| **WS-1 — Funnel Conversion** | Landing/post-click experience fails to convert engaged traffic | Add-to-cart −9.82pp of clicks (p < 0.001); −19.43pp stage-over-stage; search rate at parity | Web Engineering + PM | Product change |
| **WS-2 — Media Efficiency** | Over-narrow audience or premium placement mix | CPM +64.5%; reach rate 71.72% vs. 81.09%; frequency 1.39× vs. 1.23× | Performance Marketing | Configuration change |
| **WS-3 — Measurement Foundation** | Aggregate-only data ceilings all causal claims and hides revenue | No user-level events; no order revenue; analysis unit ≠ randomisation unit | Data Engineering | Platform investment |

> **Why WS-2 cannot be skipped.** WS-1 addresses the cart leak. But Test's disadvantage *begins* at CPM — a 64.5% premium before a single user reaches the page. Fixing only the landing page leaves the media premium fully intact; fixing only targeting leaves the leak. **The gap closes only if both are worked.**

---

## 2. RICE-Prioritised Backlog

**RICE = (Reach × Impact × Confidence) ÷ Effort**

- **Reach** — users or events affected per month (thousands)
- **Impact** — 3 = massive, 2 = high, 1 = medium, 0.5 = low, 0.25 = minimal
- **Confidence** — 100% = strong evidence, 80% = moderate, 50% = low
- **Effort** — person-months

| # | Initiative | WS | Reach | Impact | Conf. | Effort | **RICE** | Priority |
|---|---|:---:|---:|:---:|:---:|---:|---:|:---:|
| 1 | **Landing-page isolation test** (2×2 factorial) | WS-1 | 181 | 3 | 90% | 1.0 | **489** | 🔴 P0 |
| 2 | **Cost-per-cart alerting** ($2.00 threshold) | WS-1 | 181 | 1 | 100% | 0.25 | **724** | 🔴 P0 |
| 3 | **Audience & placement audit** for the CPM premium | WS-2 | 2,237 | 2 | 70% | 0.5 | **6,264** | 🔴 P0 |
| 4 | **Order-revenue instrumentation** (unlocks AOV / ROAS) | WS-3 | 31 | 3 | 95% | 1.5 | **59** | 🟠 P1 |
| 5 | **User-level event tracking** | WS-3 | 181 | 3 | 90% | 2.5 | **196** | 🟠 P1 |
| 6 | Add-to-cart UX teardown (page speed, stock, pricing clarity) | WS-1 | 56 | 2 | 60% | 1.0 | **67** | 🟠 P1 |
| 7 | Frequency-capping test on Test's audience | WS-2 | 1,604 | 1 | 60% | 0.5 | **1,925** | 🟠 P1 |
| 8 | dbt metric layer (canonical denominators) | WS-3 | 181 | 1 | 95% | 1.0 | **172** | 🟡 P2 |
| 9 | Creative-level performance breakdown | WS-2 | 2,237 | 1 | 50% | 1.0 | **1,119** | 🟡 P2 |
| 10 | Sequential-testing capability (mSPRT) | WS-3 | 181 | 1 | 80% | 2.0 | **72** | 🟡 P2 |
| 11 | Pre-period capture for CUPED | WS-3 | 181 | 0.5 | 80% | 1.0 | **72** | 🟡 P2 |
| 12 | Retention / repeat-purchase cohort analysis | WS-3 | 31 | 2 | 70% | 2.0 | **22** | 🔵 P3 |

### 2.1 Reading the RICE scores honestly

> **RICE ranks by score; it does not sequence by score.** Items 3, 7, and 9 carry enormous scores purely because their Reach denominators are impression-scale (millions) while product changes are click- or purchase-scale (thousands). Comparing a targeting change (2.2M impressions) against a revenue-instrumentation project (31K purchases) on the same Reach axis is close to meaningless.
>
> **Applied tie-breaker, in order:**
> 1. **Does it unblock other work?** Items 4 and 5 unblock nearly everything — sequenced up despite mid-range scores.
> 2. **Does it resolve a decision-changing unknown?** Item 4 resolves [Q3 (AOV)](01-product-requirements.md#8-open-questions), which **could invert the entire recommendation**. That earns P1 regardless of RICE.
> 3. **Cost-to-learn.** Item 1 needs 887 clicks/arm — under a day of traffic. Cheap learning ships first.
>
> This is why the sequenced roadmap in §3 does **not** simply read down the RICE column. Treating RICE as a mechanical sort would be the wrong lesson to draw from it.

---

## 3. 90-Day Sequenced Roadmap

### Phase 1 — Capture & Diagnose (Days 1–30)

| Day | Deliverable | Owner | Dependency | Success criteria |
|---|---|---|---|---|
| 1–3 | Reallocate incremental budget to Control | Performance Marketing | Memo sign-off | Budget live; CPP baseline recorded |
| 1–7 | Cost-per-cart alerting at $2.00 | Growth / Data | — | Alert fires on threshold breach |
| 3–14 | **Audience & placement audit** (WS-2) | Performance Marketing | Platform access | CPM premium attributed to a named cause |
| 7–21 | Build 2×2 landing-isolation test | Web Engineering | User-level assignment | 4 arms live, SRM check passing |
| 14–28 | Run landing test (14-day minimum) | PM + Web Eng | Test live | ≥ 887 clicks/arm |
| 21–30 | Scope order-revenue instrumentation | Data Engineering | — | Spec approved |

**Phase 1 gate:** Is the cart leak caused by the landing page? Has the CPM premium been attributed to a cause?

### Phase 2 — Fix & Validate (Days 31–60)

| Day | Deliverable | Owner | Trigger | Success criteria |
|---|---|---|---|---|
| 31–35 | Landing-test readout + decision | PM | Phase 1 gate | Arm C cart rate measured vs. 20% target |
| 31–45 | Apply targeting fixes from the audit | Performance Marketing | Audit complete | Test CPM gap < 20% |
| 35–50 | Ship landing fix **if** arm C ≥ 20% | Web Engineering | Positive readout | Cart rate ≥ 20% of clicks in production |
| 40–55 | Frequency-capping test on Test's audience | Performance Marketing | Targeting fixes live | Reach rate ≥ 78% |
| 31–60 | Ship order-revenue instrumentation | Data Engineering | Spec approved | `revenue` present on every `purchase` event |

**Phase 2 gate:** Has Test's cost per purchase closed to within 5% of Control's?

### Phase 3 — Scale & Institutionalise (Days 61–90)

| Day | Deliverable | Owner | Trigger | Success criteria |
|---|---|---|---|---|
| 61–70 | Re-scale Test **if** CPP within 5% of Control | Performance Marketing | Phase 2 gate | Blended CPP ≤ $4.38 |
| 61–80 | User-level event tracking live | Data Engineering | — | Full funnel at user grain |
| 70–85 | AOV analysis by campaign — **resolves Q3** | PM + Data | Revenue instrumented | Cost ranking confirmed **or inverted** |
| 75–90 | dbt metric layer with canonical denominators | Data Engineering | Warehouse ready | One definition per metric, version-controlled |
| 85–90 | Experiment register + pre-registration template | PM | — | Next experiment pre-registered before launch |

**Phase 3 gate:** Can the next experiment run with user-level randomisation, a pre-registered OEC, and a revenue-based North Star?

---

## 4. Budget Reallocation Plan

Staged rather than immediate, because Control's $4.38 CPP was achieved at $68,653 of spend and **marginal CPP typically rises with volume** (auction saturation).

| Stage | Control share | Test share | Trigger to advance | Abort condition |
|---|---:|---:|---|---|
| Baseline (observed) | 47% | 53% | — | — |
| Stage 1 (Days 1–30) | **65%** | 35% | Memo sign-off | Control CPP > $4.60 |
| Stage 2 (Days 31–60) | 65% | 35% | Hold during landing test | Control CPP > $4.80 |
| Stage 3a — *if Test fixed* | 55% | **45%** | Test CPP within 5% of Control | Test CPP > $4.60 |
| Stage 3b — *if Test not fixed* | **80%** | 20% | Landing test negative | Control CPP > $5.00 |

> **Why not 100% Control.** Three reasons: (1) auction saturation makes marginal CPP rise, so concentration has diminishing returns; (2) Test remains the learning vehicle and holds the stronger creative asset; (3) single-campaign dependency is a delivery risk. **Stage 1 caps at 65% deliberately** — enough to capture most of the efficiency gain while preserving optionality and observability.

---

## 5. Rollout of the Landing Fix

Applies only if the landing test confirms the hypothesis (arm C cart rate ≥ 20% of clicks).

| Stage | Traffic | Duration | Gate to advance | Rollback trigger |
|---|---:|---|---|---|
| Internal QA | 0% | 2 days | Functional sign-off | Any P0 defect |
| Canary | 5% | 3 days | No error-rate regression; cart rate ≥ baseline | Error rate > baseline + 0.5pp |
| Ramp | 25% | 4 days | Cart rate ≥ 18% of clicks | Cart rate < baseline |
| Majority | 50% | 4 days | Cart rate ≥ 20%; CPP not degraded | Any guardrail breach |
| Full | 100% | — | All gates passed | — |

**Guardrails during rollout:** page load time · checkout error rate · bounce rate · cost per purchase · purchase volume. Any breach triggers automatic rollback to the previous stage.

---

## 6. Stakeholder Communication Sequence

| When | Audience | Message | Format |
|---|---|---|---|
| Day 0 | Growth Lead, Finance | Recommendation + quantified stakes + stated uncertainty | [Decision memo](05-decision-memo.md), 1 page |
| Day 0 | Performance Marketing | Reallocation mechanics + audit ask + dissent acknowledged | Working session |
| Day 1 | Web Engineering | Experiment brief with MDE, arms, instrumentation spec | Jira epic + [design doc](02-experiment-design.md) |
| Day 7 | All stakeholders | Live dashboard walkthrough | [Tableau](https://alpken.github.io/A_B_Testing_Kaggle_Dst/) |
| Day 30 | Growth Lead, Finance | Phase 1 gate: efficiency captured, root-cause status | Readout, 15 min |
| Day 35 | All stakeholders | Landing-test result + go/no-go on the fix | Readout |
| Day 60 | Exec | Phase 2 gate: has the CPP gap closed? | 1-slide update |
| Day 90 | Exec | Full retrospective + institutionalised process | [Retro](08-limitations-and-learnings.md) |

---

## 7. Success Metrics for This Roadmap

| Outcome | Baseline | 90-day target | Cadence |
|---|---:|---:|---|
| Blended cost per purchase | $4.65 (spend-weighted) | **≤ $4.20** | Weekly |
| Test cost per add-to-cart | $2.91 | **< $2.00** | Weekly, alerted |
| Test CPM gap vs. Control | +64.5% | **< 20%** | Weekly |
| Test add-to-cart rate (of clicks) | 14.61% | **≥ 20%** | Landing-test readout |
| Test reach rate | 71.72% | **≥ 78%** | Weekly |
| Revenue instrumented on purchases | 0% | **100%** | Data Engineering |
| Experiments with pre-registered OEC | 0% | **100%** | Experiment register |

**Stretch outcome.** If both workstreams land, Test's CPP falls toward the **~$2.94 theoretical ceiling** identified in the readout — a 40% improvement on the best campaign in the account. **This is explicitly not a committed target:** it assumes Control's cart rate and Test's 59.13% checkout rate hold simultaneously at higher volume, which conversion rates rarely do. It is the size of the prize, not the plan of record. The committed target is the **≤ $4.20 blended CPP** above.
