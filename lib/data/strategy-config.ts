// Single typed source of truth for finalized strategy definitions,
// verified cohort/group counts, financial assumptions, and pure calculation helpers.

export const PROVISIONAL_ECONOMICS = {
  baseGrossMarginPct: 3.0,
  marginScenarios: [2.0, 3.0, 4.0] as const,
  blendedRewardPct: 1.393,
  blendedNetMarginAtBasePct: 1.607,
  primeBlendedRewardPct: 1.6,
  nonPrimeRewardPct: 1.0,
  contractualRewards: [
    { id: "prime-grocery", label: "Prime — Grocery", rewardPct: 5.0, categoryNote: "Category 1" },
    { id: "prime-electronics", label: "Prime — Electronics", rewardPct: 3.0, categoryNote: "Category 2" },
    { id: "prime-other", label: "Prime — Other categories", rewardPct: 1.0, categoryNote: "Categories 3–10" },
    { id: "non-prime-all", label: "Non-Prime — All categories", rewardPct: 1.0, categoryNote: "All categories" },
  ] as const,
  sharedBotFixedCost: 40000,
  sharedBotPerCustomerCost: 8,
} as const;

export const CARD_MASTER_RECONCILIATION = {
  totalCustomers: 45000,
  openNoClose: 30500,
  noOpenDate: 6836,
  closedTotal: 7664,
  closedBeforeWindow: 1704,
  closedWithinWindowExact: 5815, // Aug 2024 – Jul 2026 inclusive
  closedAfterWindow: 145, // After Jul 2026
  closedOnOrAfterAug2024: 5960, // 5,815 + 145
  noCloseDateTotal: 37336, // 30,500 open + 6,836 without open date
  eligibleTransactions: 261418,
  totalTransactions: 444118,
  saleRows: 399304,
  returnRows: 44814,
  saleCapAmount: 9999.99,
  saleRowsAtCap: 18973,
} as const;

export interface SegmentProvenanceRow {
  code: "A" | "B" | "C" | "D" | "E" | "F";
  groupId: "1" | "2" | "3" | "4" | "0";
  description: string;
  strategyName: string;
  total: number;
  prime: number;
  nonPrime: number;
  withoutCloseDate: number;
  recordedClosures: number;
}

export const SEGMENT_PROVENANCE: SegmentProvenanceRow[] = [
  { code: "D", groupId: "1", description: "High-value decliners (supplied D labels)", strategyName: "Welcome Back", total: 1722, prime: 1014, nonPrime: 708, withoutCloseDate: 1676, recordedClosures: 46 },
  { code: "A", groupId: "2", description: "Checkout switchers — Wallet-led", strategyName: "Shop With Confidence", total: 2654, prime: 1557, nonPrime: 1097, withoutCloseDate: 2462, recordedClosures: 192 },
  { code: "B", groupId: "2", description: "Checkout switchers — Cash/UPI-led", strategyName: "Shop With Confidence", total: 2097, prime: 1261, nonPrime: 836, withoutCloseDate: 1949, recordedClosures: 148 },
  { code: "C", groupId: "3", description: "Card switchers (team-reported split: 1,176 other-bank credit, 1,109 debit)", strategyName: "One Lane", total: 2285, prime: 1341, nonPrime: 944, withoutCloseDate: 2107, recordedClosures: 178 },
  { code: "E", groupId: "4", description: "Persistently low-share cardholders (dormant)", strategyName: "Green Light, Then Reward", total: 4830, prime: 2898, nonPrime: 1932, withoutCloseDate: 4436, recordedClosures: 394 },
  { code: "F", groupId: "0", description: "Healthy / stable or improving (monitor only)", strategyName: "No action", total: 7191, prime: 4275, nonPrime: 2916, withoutCloseDate: 6680, recordedClosures: 511 },
];

export const GROUP_E_STATS = {
  total: 4830,
  prime: 2898,
  nonPrime: 1932,
  withoutCloseDate: 4436,
  recordedClosures: 394,
  zeroClippedBothYears: 3531,
  zeroClippedBothYearsPct: 73.1,
  zeroClippedFy26: 4155,
  zeroClippedFy26Pct: 86.0,
  noObservedHsicSaleBothYears: 3253,
  noObservedHsicSaleBothYearsPct: 67.3,
  noObservedHsicSaleFy26: 4014,
  noObservedHsicSaleFy26Pct: 83.1,
  meanClippedSowFy25Pct: 0.98,
  meanClippedSowFy26Pct: 0.86,
  actualAllEQuartiles: { q25: 4149, q50: 8930, q75: 15403 },
  actualOpenEQuartiles: { q25: 4503, q50: 9284, q75: 15800 },
  provisionalBands: [
    { tier: "Q1", rule: "< 5,400", min: 0, max: 5400, openCount: 1338, credit: 0 },
    { tier: "Q2", rule: "5,400 to < 10,600", min: 5400, max: 10600, openCount: 1135, credit: 5 },
    { tier: "Q3", rule: "10,600 to 17,200", min: 10600, max: 17200, openCount: 1026, credit: 8 },
    { tier: "Q4", rule: "> 17,200", min: 17200, max: Infinity, openCount: 937, credit: 12 },
  ] as const,
  fullOpenCreditCeilingUnits: 25127, // 1338*0 + 1135*5 + 1026*8 + 937*12
  openArmsEstimate: [1478, 1479, 1479] as const,
  illustrativeAnnualMarginPerActivated: 17,
} as const;

export const GROUP_C_STATS = {
  total: 2285,
  prime: 1341,
  nonPrime: 944,
  withoutCloseDate: 2107,
  recordedClosures: 178,
  teamReportedOtherBankCreditLed: 1176,
  teamReportedDebitLed: 1109,
  openArmsEstimate: [702, 702, 703] as const,
  fullCohortArmsEstimate: 760,
  singleDay3000PlusSharePct: 69.9,
  singleRow3000PlusMeanTicket: 5772,
  teamReportedMeanBigTicket: 5640,
  bigTicketFourCategorySharePct: 88.5, // Electronics 27.5% + Large Appliances 24.0% + Furniture 19.8% + Travel 17.2%
  eligibleCategories: ["Electronics", "Large Appliances", "Furniture", "Travel"] as const,
} as const;

export const S1_PARAMS = {
  total: 1722,
  prime: 1014,
  nonPrime: 708,
  eligibleTotal: 1387,
  eligibleLapsed: 1124,
  eligiblePartial: 263,
  excludedEngaged: 335,
  eligiblePrime: 819,
  eligibleNonPrime: 568,
  treatedPrime: 410,
  treatedNonPrime: 284,
  controlTotal: 693,
  avgCreditPrime: 250,
  avgCreditNonPrime: 205,
  maxCreditPrime: 280,
  maxCreditNonPrime: 230,
  initialCapPrime: 114800, // 410 * 280
  initialCapNonPrime: 65320, // 284 * 230
  lostSpendPerCustomer: 13450, // team brief rounded (computed mean: 13,457)
  lostPoolM: 23.2, // computed: 23.17M
} as const;

export const S2_PARAMS = {
  total: 4751,
  walletLedA: 2654,
  cashUpiLedB: 2097,
  prime: 2818,
  nonPrime: 1933,
  eligibleTotal: 4224,
  eligiblePrime: 2503,
  eligibleNonPrime: 1721,
  treatedPrime: 1252,
  treatedNonPrime: 860,
  coverCapPrimeBase: 58,
  coverCapNonPrimeBase: 92,
  returnRateGuardPct: 15.0,
  returnRateBaselinePct: 10.8,
  fy26ReturnersPctVerified: 34.7,
  lostPoolM: 21.6, // computed: 21.59M
} as const;

export const TOTAL_LOST_POOL_G1_TO_G3_M = 53.2; // Rounded team sum (exact sum: 53.14M)

export const AI_ARCHITECTURE_LAYERS = [
  { step: "1", title: "Signals", desc: "Historical spend, category, payment mix, and (only if approved) live checkout or issuer events." },
  { step: "2", title: "Reason / Readiness Routing", desc: "Deterministic reason codes from voice/chat check-ins or self-serve card-readiness selection." },
  { step: "3", title: "Rules-Based Eligibility", desc: "Open card window, consent, opt-out check, negative-margin gate, and spend tier cutoffs." },
  { step: "4", title: "Matched Intervention", desc: "One strategy per group: call+credit, cover, side-by-side perk menu, or readiness-first check." },
  { step: "5", title: "Randomized Measurement", desc: "Stratified control arms (2-arm S1/S2, 3-arm S3/S4) with intention-to-treat gating." },
  { step: "6", title: "Future Uplift Model", desc: "Only after pilot data exists—train/validate incremental-effect models. Not live or claimed today." },
] as const;

export const FINANCE_QUESTIONS = [
  { q: "1. What does the 3% include?", detail: "Interchange, merchant margin, funding cost, servicing, credit losses, or only gross revenue share?" },
  { q: "2. Where did the 3% come from?", detail: "A provisional planning placeholder only—Finance must substitute actual audited unit economics before scaling." },
  { q: "3. Does it differ by category or tier?", detail: "Critical for Prime Grocery (5% reward) and Prime Electronics (3% reward), which net negative/zero at a flat 3%." },
  { q: "4. Who funds credits and servicing?", detail: "Exact split between MetroMart, HSIC, and any vendor co-funding for EMI, warranty, protection, and bot/RM costs." },
] as const;

export const CONSISTENT_SCALE_RULE = [
  "Randomized intention-to-treat comparison against control (read Prime & Non-Prime separately; note directional power in smaller arms).",
  "Credible uplift with confidence intervals—never scale on a single raw before/after jump or an arbitrary threshold alone.",
  "Positive validated incremental contribution AFTER all credits, claims, co-funded perks, rewards, servicing, returns, and bot costs.",
  "Safety, consent, opt-out (<3%), return-rate, and support-capacity guardrails all green.",
  "Observed persistence past initial incentive windows (week 26 for S1/S2; day 180 for S3/S4).",
] as const;

export const SCENARIO_PRESETS = [
  { id: "conservative", label: "Conservative (15% capture)", capturePct: 15 },
  { id: "base", label: "Base (30% capture)", capturePct: 30 },
  { id: "optimistic", label: "Optimistic (50% capture)", capturePct: 50 },
] as const;

// Signed net margin — never clamp negative margins to zero!
export function signedNetMarginPct(grossMarginPct: number, rewardCostPct: number): number {
  return grossMarginPct - rewardCostPct;
}

export function computePaybackMonths(
  oneTimeCost: number,
  annualIncrementalContribution: number
): number | null {
  if (!Number.isFinite(oneTimeCost) || !Number.isFinite(annualIncrementalContribution)) return null;
  if (annualIncrementalContribution <= 0) return null;
  if (oneTimeCost <= 0) return 0;
  return (12 * oneTimeCost) / annualIncrementalContribution;
}

export function formatPayback(months: number | null): string {
  if (months === null) return "No payback (≤ 0 net contribution)";
  if (months === 0) return "0 months (no upfront cost)";
  if (months > 999) return "> 999 months";
  return `${months.toFixed(months >= 10 ? 1 : 1)} months`;
}

export function getProvisionalBandForSpend(spend: number) {
  if (!Number.isFinite(spend) || spend < 0) return null;
  if (spend < 5400) return GROUP_E_STATS.provisionalBands[0];
  if (spend < 10600) return GROUP_E_STATS.provisionalBands[1];
  if (spend <= 17200) return GROUP_E_STATS.provisionalBands[2];
  return GROUP_E_STATS.provisionalBands[3];
}

export function normalizeStrategyLabel(label: string): string {
  if (label.trim() === "Green Light") return "Green Light, Then Reward";
  return label;
}
