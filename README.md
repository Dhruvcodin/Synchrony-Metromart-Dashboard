# MetroMart × HSIC Customer Analytics Dashboard

### Synchrony Analytics Hackathon 2026: Share of Wallet Decline and Customer Win-Back

An interactive analytics and financial-modelling dashboard built with Next.js, React, TypeScript, Tailwind CSS, Recharts and Lucide Icons.

---

## 1. Executive Summary & Analytical Journey

```
Original Data ➔ Exploratory Data Analysis ➔ Share of Wallet ➔ Card Benefits ➔ Four Customer Groups ➔ Four Strategies ➔ Financial Models
```

### Key Findings
- **Customers analysed:** 45,000 customers and 444,118 transaction records (399,304 sales, 44,814 returns). Money is shown in "units" because the case states no currency.
- **Portfolio HSIC Share of Wallet (valid customer-years):** fell **9.46 percentage points**, from **28.97%** in FY2025 to **19.51%** in FY2026.
- **Fixed cohort:** 20,779 customers with positive net spend in both fiscal years inside their active-card window. Fiscal year runs August to July.
- **Decliners:** 8,758 customers whose HSIC share fell by 10 pp or more. Their HSIC share went from 48.88% to 9.59%; spend moved mainly to MetroMart Wallet (+16.23 pp) and Cash/UPI (+12.49 pp).
- **August 2025 cliff:** the three decliner groups averaged about 46–55% monthly HSIC share until July 2025 and about 8–12% from August 2025. The data does not say what changed.

### Four Customer Groups (each customer sits in exactly one group)
| Group | Customers | Strategy |
|---|---|---|
| 1. High-value decliners | 1,722 | Welcome Back |
| 2. Checkout switchers (Wallet-led 2,654, Cash/UPI-led 2,097) | 4,751 | Shop With Confidence |
| 3. Card switchers (other-bank credit 1,176, debit 1,109) | 2,285 | One Lane |
| 4. Dormant cardholders | 4,830 | Green Light, Then Reward |
| Healthy (still using HSIC) | 7,191 | No offer |

### Financial assumption
The case gives no margin. We assume a **3% contribution** as a provisional starting point and show a 2% / 3% / 4% sensitivity. Prime Grocery nets about −2% at 3% after its 5% reward, so no extra rewards go on Prime Grocery. Finance confirms the real margin before scaling.

---

## 2. Information Architecture (8 Ordered Sections)

1. **Executive Overview**
2. **Data Explorer:** schema, missing values, search and filters, sample records, CSV downloads
3. **Exploratory Data Analysis**
4. **Share of Wallet:** portfolio, monthly trends (August to July), decliners, August 2025 cliff
5. **Contractual Card Benefits:** Prime (5% Grocery, 3% Electronics, 1% Other) vs Non-Prime (1%)
6. **Customer Segmentation:** four groups plus healthy customers
7. **Targeted Strategies:** Welcome Back, Shop With Confidence, One Lane, Green Light, Then Reward
8. **Financial Models (final section):** 3% assumption, 2/3/4% sensitivity, category margin warning, money by strategy, payback calculator, questions for Finance

---

## 3. Technology Stack

- **Framework:** Next.js (App Router, React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Deep Navy `#0B1B3D`, Synchrony Gold `#FFC70C`, Emerald `#10B981`, Rose `#EF4444`)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Data:** pre-compiled analytical data in `lib/data/analytics-data.json` plus CSV exports in `/public/data/`

---

## 4. Local Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start
```

## 5. Vercel Deployment

Keep the existing GitHub/Vercel project. Only publish after review and explicit approval. Removing tracked files does not erase earlier deployments or Git history.

---

## 6. Verification Checklist

- [x] 8 navigation sections in the specified order; Financial Models is last.
- [x] No hackathon deadline text, no footer bar, no presentation/PDF export buttons (CSV downloads kept).
- [x] No visible internal CSV file names; business-friendly titles throughout.
- [x] Fiscal months ordered August to July.
- [x] Every one of the 20,779 customers is in exactly one group (1,722 + 4,751 + 2,285 + 4,830 + 7,191).
- [x] Money shown in units; margin shown as a provisional assumption with a 2–4% range.

## Audit and privacy

Run `python audit.py` with pandas and NumPy from the project root. Local inputs are the four private case CSVs in `update_materials/raw_data`, the supplied final segment export and analytical JSON. Public customer and transaction examples are fictional. Only the anonymized cohort, aggregates and derived lookup tables are intended for download. Keep the package outside source control and deployment uploads.

The audit joins code tables and customer records and signs returns negative. Inclusive card dates retain 261,418 records. The 5,960 closures since August 2024 include 145 after July 2026. The pilot screens exclude every recorded closure. Open records cannot confirm readiness. Monthly and decliner shares use summed net amounts. Clipped individual shares differ from observed sales. For E, 3,531 have zero clipped share in both years and 3,253 have no observed HSIC sale.

The December 19 strategy brief defines offers. The final CSV supplies labels because exact D thresholds and tie handling are unavailable. C subtypes and the rounded 53.2M historical share gap are team figures. Monitor F without assuming continued use. The 3% gross rate is hypothetical and the 1.393% reward estimate reflects a portfolio blend. Compare randomized arms as assigned, include organic redemption and validate funding, service costs, persistence and safety before scaling.

Run `npm run lint`, `npx tsc --noEmit` and `npm run build` before preview review. Production needs separate approval.
