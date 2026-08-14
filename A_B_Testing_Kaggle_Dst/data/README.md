# Data

The raw campaign exports are **not committed** to this repository. Download them
and place them here before running the notebook.

```
data/
├── control_group.csv     ← place here
└── test_group.csv        ← place here
```

---

## Source

Public **A/B Testing dataset** on Kaggle, structured as a two-campaign paid-social
performance export. Search Kaggle for *"A/B Testing Campaign Dataset"* — the files
are named `control_group.csv` and `test_group.csv`.

---

## Schema

Both files share the same schema. **Semicolon-delimited** (`;`) with a `# of `
prefix on the event columns — the notebook normalises both.

| Column | Type | Description |
|---|---|---|
| `Campaign Name` | text | `Control Campaign` or `Test Campaign` |
| `Date` | text | `DD.MM.YYYY` |
| `Spend [USD]` | integer | Daily media spend |
| `# of Impressions` | integer | Ad renders served |
| `Reach` | integer | Unique users reached |
| `# of Website Clicks` | integer | Clicks through to the site |
| `# of Searches` | integer | On-site search events |
| `# of View Content` | integer | Product/content detail views |
| `# of Add to Cart` | integer | Cart-addition events |
| `# of Purchase` | integer | Completed orders |

**Grain:** one row per campaign per day — 30 days × 2 campaigns = **60 rows**,
covering 01–30 Aug 2019.

---

## Known data-quality issues

| Issue | Detail | Handling |
|---|---|---|
| **Null row** | Control, 05 Aug 2019 — all seven metric columns are null, though `Spend` is populated ($1,835) | Mean-imputed per column in the notebook. Bias direction is documented in [docs/08](../docs/08-limitations-and-learnings.md#5-data-quality) — it narrows Control's daily variance, biasing *against* significance on the cost test. |
| **Semicolon delimiters** | Both files | Converted to commas |
| **Column prefixes** | `# of ` on six columns | Renamed |
| **Spend imbalance** | $68,653 vs. $76,892 (Test +12.0%) | Not a defect — spend is an outcome of ad delivery. All comparisons are normalised per-unit. |
| **Impression imbalance** | 3,286,256 vs. 2,236,955 (Control +46.9%) | Not a defect, but a **confound** — the arms were not impression-balanced. See [docs/08 §1](../docs/08-limitations-and-learnings.md#1-the-randomisation-unit-problem). |

---

## What this data cannot support

Stated so no analysis built on it over-reaches:

- **No revenue, AOV, or margin** — all efficiency claims are cost-side only. This is the single
  largest gap; it means the recommendation could invert if the two arms' order values differ
  materially.
- **No user-level events** — daily aggregates only, so no user-level randomisation, no cohort or
  retention analysis, and no causal claims.
- **No creative, placement, or audience dimensions** — the CPM premium can be identified but not
  attributed to a specific misconfiguration.

Full treatment: [docs/08-limitations-and-learnings.md](../docs/08-limitations-and-learnings.md).

---

## Outputs

Running the notebook writes to [`../exports/`](../exports/):

| File | Contents |
|---|---|
| `funnel_conversion.csv` | Stage-over-stage conversion rates per campaign |
| `final_a_b_testing.csv` | Combined, cleaned dataset — the Tableau source |
