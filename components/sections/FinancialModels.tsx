"use client";

import { PROVISIONAL_ECONOMICS, S1_PARAMS, S2_PARAMS, GROUP_E_STATS, GROUP_C_STATS, computePaybackMonths } from "@/lib/data/strategy-config";
import PilotBudget from "@/components/PilotBudget";
import React, { useState } from "react";
import { Calculator, Sliders, CheckCircle2, ShieldAlert, HelpCircle, Award, Info } from "lucide-react";
import { formatNumber } from "@/lib/utils";

// Provisional assumptions (the case gives no margin)
const BASE_MARGIN = PROVISIONAL_ECONOMICS.baseGrossMarginPct; // % contribution on spend
const REWARD_NON_PRIME = PROVISIONAL_ECONOMICS.nonPrimeRewardPct; // % reward cost on HSIC spend
const REWARD_PRIME = PROVISIONAL_ECONOMICS.primeBlendedRewardPct; // % blended reward cost on HSIC spend
const BLENDED_REWARD = PROVISIONAL_ECONOMICS.blendedRewardPct; // % blended across the portfolio
const LOST_SPEND_PER_CUSTOMER = S1_PARAMS.lostSpendPerCustomer; // units per year, high-value decliners
const AVG_CREDIT_PRIME = S1_PARAMS.avgCreditPrime;
const AVG_CREDIT_NON_PRIME = S1_PARAMS.avgCreditNonPrime;
const BIG_TICKET = GROUP_C_STATS.teamReportedMeanBigTicket;
const COVER_CAP_PRIME_AT_BASE = S2_PARAMS.coverCapPrimeBase;
const COVER_CAP_NON_PRIME_AT_BASE = S2_PARAMS.coverCapNonPrimeBase;
const ACTIVATED_MARGIN_AT_BASE = GROUP_E_STATS.illustrativeAnnualMarginPerActivated;

const MARGINS = PROVISIONAL_ECONOMICS.marginScenarios;

const netNP = (g: number) => (g - REWARD_NON_PRIME);
const netP = (g: number) => (g - REWARD_PRIME);
const netBlend = (g: number) => (g - BLENDED_REWARD);

function paybackMonths(credit: number, netPct: number, recoveryPct: number, lostSpend: number) {
  const annualMargin = (lostSpend * (recoveryPct / 100) * netPct) / 100;
  return computePaybackMonths(credit, annualMargin) ?? Infinity;
}

const fmtMonths = (m: number) => (Number.isFinite(m) ? `${m.toFixed(m >= 10 ? 0 : 1)} months` : "no payback");

export default function FinancialModels() {
  const [margin, setMargin] = useState<number>(BASE_MARGIN);
  const [rewardP, setRewardP] = useState<number>(REWARD_PRIME);
  const [rewardNP, setRewardNP] = useState<number>(REWARD_NON_PRIME);
  const [creditP, setCreditP] = useState<number>(AVG_CREDIT_PRIME);
  const [creditNP, setCreditNP] = useState<number>(AVG_CREDIT_NON_PRIME);
  const [recovery, setRecovery] = useState<number>(100);
  const [lostSpend, setLostSpend] = useState<number>(LOST_SPEND_PER_CUSTOMER);

  const calcNetP = (margin - rewardP);
  const calcNetNP = (margin - rewardNP);
  const payP = paybackMonths(creditP, calcNetP, recovery, lostSpend);
  const payNP = paybackMonths(creditNP, calcNetNP, recovery, lostSpend);
  const annualP = (lostSpend * (recovery / 100) * calcNetP) / 100;
  const annualNP = (lostSpend * (recovery / 100) * calcNetNP) / 100;

  const sensitivity = [
    { label: "Team blended net margin", cells: MARGINS.map(g=>netBlend(g).toFixed(3)+"%") },
    { label: "Prime Grocery / Electronics", cells: MARGINS.map(g=>(g-5)+"% / "+(g-3)+"%") },
    {
      label: "Net margin on moved spend (Non-Prime / Prime)",
      cells: MARGINS.map((g) => `${netNP(g).toFixed(1)}% / ${netP(g).toFixed(1)}%`),
    },
    {
      label: "Strategy 1: payback at full recovery (Non-Prime / Prime)",
      cells: MARGINS.map(
        (g) =>
          `${fmtMonths(paybackMonths(AVG_CREDIT_NON_PRIME, netNP(g), 100, LOST_SPEND_PER_CUSTOMER)).replace(" months", "")} / ${fmtMonths(
            paybackMonths(AVG_CREDIT_PRIME, netP(g), 100, LOST_SPEND_PER_CUSTOMER)
          ).replace(" months", "")} months`
      ),
    },
    {
      label: "Strategy 2: cover budget per returner (Non-Prime / Prime)",
      cells: MARGINS.map(
        (g) =>
          `${Math.round((COVER_CAP_NON_PRIME_AT_BASE * netNP(g)) / netNP(BASE_MARGIN))} / ${Math.round(
            (COVER_CAP_PRIME_AT_BASE * netP(g)) / netP(BASE_MARGIN)
          )} units`
      ),
    },
    {
      label: "Strategy 3: margin on one 5,640 big ticket (Non-Prime / Prime)",
      cells: MARGINS.map((g) => `${Math.round((BIG_TICKET * netNP(g)) / 100)} / ${Math.round((BIG_TICKET * netP(g)) / 100)} units`),
    },
    {
      label: "Strategy 4: yearly margin per activated customer",
      cells: MARGINS.map((g) => `about ${Math.round((ACTIVATED_MARGIN_AT_BASE * netBlend(g)) / netBlend(BASE_MARGIN))} units`),
    },
  ];

  const categories = [
    { name: "Prime Grocery", reward: 5 },
    { name: "Prime Electronics", reward: 3 },
    { name: "Prime Other categories", reward: 1 },
    { name: "Non-Prime, all categories", reward: 1 },
  ];

  const fmtPct = (v: number) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
              Final Dashboard Section • Analytical Journey Concluded
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2 mt-0.5">
            <Calculator className="w-5 h-5 text-amber-500" />
            <span>Financial Models &amp; Economic Feasibility</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            What each strategy costs, how fast it pays back, and what happens if the margin assumption is wrong
          </p>
        </div>
        <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          Units: source units (no currency in the case)
        </span>
      </div>

      {/* Assumption banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0B1A36] to-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center space-x-2">
          <Award className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-extrabold text-white uppercase tracking-wider">The 3% Assumption (Provisional)</h3>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          The case gives the card reward rates but <strong className="text-white">no profit margin</strong>. We assume a <strong className="text-amber-300">3% contribution on spend</strong> as a reasonable starting point and show a 2% to 4% range below. After the card reward cost, that leaves about 1.6% blended (Non-Prime about 2.0%, Prime about 1.4%). Finance confirms the real figure before anything scales.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="bg-white/10 p-3 rounded-xl border border-white/10">
            <span className="text-[10px] text-slate-300 uppercase tracking-wider block">Contribution assumed</span>
            <span className="text-xl font-black text-amber-400 mt-1 block">3.0%</span>
            <span className="text-[10px] text-slate-400 block">range 2% – 4%</span>
          </div>
          <div className="bg-white/10 p-3 rounded-xl border border-white/10">
            <span className="text-[10px] text-slate-300 uppercase tracking-wider block">Reward cost on HSIC spend</span>
            <span className="text-xl font-black text-rose-300 mt-1 block">1.393%</span>
            <span className="text-[10px] text-slate-400 block">team estimate from case data</span>
          </div>
          <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/40">
            <span className="text-[10px] text-emerald-300 uppercase tracking-wider block">Blended net margin</span>
            <span className="text-xl font-black text-emerald-400 mt-1 block">1.607%</span>
            <span className="text-[10px] text-emerald-300 block">3.0% − 1.393%</span>
          </div>
          <div className="bg-white/10 p-3 rounded-xl border border-white/10">
            <span className="text-[10px] text-slate-300 uppercase tracking-wider block">Bot cost placeholder</span>
            <span className="text-xl font-black text-white mt-1 block">40,000 + 8</span>
            <span className="text-[10px] text-slate-400 block">one-time + per customer</span>
          </div>
        </div>
      </div>

      {/* Sensitivity */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm">Sensitivity: What If the Margin Is 2%, 3% or 4%?</h3>
          <p className="text-xs text-slate-500">Lower margins can prevent payback. The amounts below exclude operating costs.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3 text-right">2% margin</th>
                <th className="px-4 py-3 text-right bg-amber-500/20">3% margin (base)</th>
                <th className="px-4 py-3 text-right">4% margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sensitivity.map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.label}</td>
                  {row.cells.map((c, i) => (
                    <td key={i} className={`px-4 py-3 text-right text-slate-700 ${i === 1 ? "bg-amber-50/50 font-bold text-slate-900" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-600 leading-relaxed">
          At 2%, Prime offers pay back slowly: the Strategy 3 credit of 50 is more than the margin on one Prime big ticket, and the Strategy 4 Q4 credit of 12 is more than one year of margin. The pilot gates stop new credits before large spend.
        </div>
      </div>

      {/* Category economics */}
      <div className="bg-white rounded-2xl p-6 border-2 border-rose-300 shadow-sm space-y-4">
        <div className="flex items-center space-x-2.5">
          <ShieldAlert className="w-5 h-5 text-rose-600" />
          <h3 className="text-base font-extrabold text-slate-900">Margin Warning: Prime Grocery and Electronics</h3>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          If a flat contribution applies to every category, the contractual reward rates create very different category economics (net margin = contribution minus reward):
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5 text-right">Reward</th>
                {MARGINS.map((g) => (
                  <th key={g} className="px-4 py-2.5 text-right">
                    Net at {g.toFixed(0)}%
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categories.map((c) => (
                <tr key={c.name}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{c.name}</td>
                  <td className="px-4 py-2.5 text-right text-slate-700">{c.reward}%</td>
                  {MARGINS.map((g) => {
                    const v = g - c.reward;
                    return (
                      <td key={g} className={`px-4 py-2.5 text-right font-bold ${v < 0 ? "text-rose-700" : v === 0 ? "text-amber-700" : "text-emerald-700"}`}>
                        {fmtPct(v)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700 flex items-start space-x-2">
          <Info className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
          <p className="leading-relaxed">
            <strong>Rule:</strong> no extra rewards on Prime Grocery or Electronics unless Finance confirms category-level margin or MetroMart co-funding. Our offers are tied to payment value and purchase type, not to a higher category reward rate.
          </p>
        </div>
      </div>

      {/* Strategy money table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm">Money by Strategy (3% Base Case)</h3>
          <p className="text-xs text-slate-500">Cost design, maximum outlay, payback and the rule that stops each one</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Strategy</th>
                <th className="px-3 py-3">Treated</th>
                <th className="px-3 py-3">Cost design</th>
                <th className="px-3 py-3">Maximum outlay</th>
                <th className="px-3 py-3">Payback</th>
                <th className="px-4 py-3">Stop rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">1. Welcome Back</td>
                <td className="px-3 py-3 text-slate-700">about 410 Prime, 284 Non-Prime</td>
                <td className="px-3 py-3 text-slate-700">Instant credit on 5,000+ HSIC payments (Prime 120/180/100, Non-Prime 100/150/80)</td>
                <td className="px-3 py-3 text-slate-700">about 114,800 (Prime) and 65,320 (Non-Prime)</td>
                <td className="px-3 py-3 text-slate-700">about 16 months (Prime), 9 months (Non-Prime) at full recovery</td>
                <td className="px-4 py-3 text-slate-700">Week 8 under 12% back, week 18 under 50% recovered</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">2. Shop With Confidence</td>
                <td className="px-3 py-3 text-slate-700">about 1,252 Prime, 860 Non-Prime</td>
                <td className="px-3 py-3 text-slate-700">Cover only: refunds, returns, price protection; no cash credit</td>
                <td className="px-3 py-3 text-slate-700">Cover budget about 58 (Prime) and 92 (Non-Prime) per returner</td>
                <td className="px-3 py-3 text-slate-700">Tied to actual returns on HSIC purchases</td>
                <td className="px-4 py-3 text-slate-700">Return rate above 15% (baseline 10.8%), or week 26 under 5 pp</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">3. One Lane</td>
                <td className="px-3 py-3 text-slate-700">702 / 702 / 703 open before exclusions</td>
                <td className="px-3 py-3 text-slate-700">Credit 50, instalments or warranty (capped at 50-equivalent), repeat credit 25</td>
                <td className="px-3 py-3 text-slate-700">Includes organic redeemers</td>
                <td className="px-3 py-3 text-slate-700">One big ticket earns about 79 (Prime) to 113 (Non-Prime)</td>
                <td className="px-4 py-3 text-slate-700">Day 90 under +2 pp against control</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">4. Green Light, Then Reward</td>
                <td className="px-3 py-3 text-slate-700">4,436 open before exclusions</td>
                <td className="px-3 py-3 text-slate-700">Health check first; first-use credit 0 / 5 / 8 / 12 by fixed spend tier</td>
                <td className="px-3 py-3 text-slate-700">One eligible settled use, maximum 12</td>
                <td className="px-3 py-3 text-slate-700">About 17 units of margin per activated customer a year</td>
                <td className="px-4 py-3 text-slate-700">Day 90 reward arm under +2 pp over readiness-only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Payback calculator */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-900 text-base">Welcome Back · credit-only payback</h3>
          </div>
          <span className="text-xs text-slate-500 font-medium"><button className="underline" onClick={()=>{setMargin(BASE_MARGIN); setRewardP(REWARD_PRIME); setRewardNP(REWARD_NON_PRIME); setCreditP(AVG_CREDIT_PRIME); setCreditNP(AVG_CREDIT_NON_PRIME); setRecovery(100); setLostSpend(LOST_SPEND_PER_CUSTOMER)}}>Reset calculator</button></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
          {[
            { label: "Contribution margin (%)", val: margin, set: setMargin, min: 1, max: 5, step: 0.1, fmt: (v: number) => `${v.toFixed(1)}%` },
            { label: "Prime reward cost (%)", val: rewardP, set: setRewardP, min: 0.5, max: 5, step: 0.1, fmt: (v: number) => `${v.toFixed(1)}%` },
            { label: "Non-Prime reward cost (%)", val: rewardNP, set: setRewardNP, min: 0.5, max: 5, step: 0.1, fmt: (v: number) => `${v.toFixed(1)}%` },
            { label: "Prime average credit", val: creditP, set: setCreditP, min: 50, max: 400, step: 10, fmt: (v: number) => `${v} units` },
            { label: "Non-Prime average credit", val: creditNP, set: setCreditNP, min: 50, max: 400, step: 5, fmt: (v: number) => `${v} units` },
            { label: "Share of lost spend recovered (%)", val: recovery, set: setRecovery, min: 0, max: 100, step: 5, fmt: (v: number) => `${v}%` },
            { label: "Lost HSIC spend per customer / year", val: lostSpend, set: setLostSpend, min: 5000, max: 25000, step: 50, fmt: (v: number) => `${formatNumber(v)} units` },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="flex justify-between font-semibold text-slate-700 mb-1">
                <span>{s.label}</span>
                <span className="font-bold text-slate-900">{s.fmt(s.val)}</span>
              </div>
              <input
                type="range" aria-label={s.label}
                min={s.min}
                max={s.max}
                step={s.step}
                value={s.val}
                onChange={(e) => s.set(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 space-y-1">
            <span className="text-[11px] text-amber-800 font-bold uppercase">Prime</span>
            <div className="text-xs text-slate-700">
              Net margin <strong>{calcNetP.toFixed(1)}%</strong> &bull; yearly margin recovered <strong>{Math.round(annualP)} units</strong>
            </div>
            <div className="text-lg font-black text-amber-800">Payback: {fmtMonths(payP)}</div>
            <div className="text-[11px] text-slate-500">Payback gate under 24 months</div>
          </div>
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
            <span className="text-[11px] text-emerald-800 font-bold uppercase">Non-Prime</span>
            <div className="text-xs text-slate-700">
              Net margin <strong>{calcNetNP.toFixed(1)}%</strong> &bull; yearly margin recovered <strong>{Math.round(annualNP)} units</strong>
            </div>
            <div className="text-lg font-black text-emerald-800">Payback: {fmtMonths(payNP)}</div>
            <div className="text-[11px] text-slate-500">Payback gate under 18 months</div>
          </div>
        </div>
        <p className="text-[11px] text-slate-500">
          Payback = average credit &divide; (lost spend per year &times; share recovered &times; net margin) &times; 12. Defaults match the 3% base case.
        </p>
      </div>

      <PilotBudget />
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-3">
        <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
          <HelpCircle className="w-4 h-4 text-amber-500" />
          <span>Four Questions for Finance Before Scaling</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <strong className="block text-slate-900">1. What does the 3% include?</strong>
            Interchange, merchant margin or both, and before or after servicing cost.
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <strong className="block text-slate-900">2. Where did the 3% come from?</strong>
            A planning guess here; Finance replaces it with the real figure.
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <strong className="block text-slate-900">3. Does it differ by category or tier?</strong>
            Especially Prime Grocery and Electronics, where the reward is 5% and 3%.
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <strong className="block text-slate-900">4. Who funds credits and service?</strong>
            MetroMart, HSIC or both, and in what split.
          </div>
        </div>
      </div>

      {/* Executive implications */}
      <div className="bg-gradient-to-br from-slate-900 to-[#0B1528] text-white rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-amber-400">
          <CheckCircle2 className="w-5 h-5" />
          <h3 className="text-base font-bold text-white uppercase tracking-wider">Executive Implications &amp; Decision Pathway</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed text-slate-300">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <strong className="text-white block font-bold text-sm mb-1.5">1. A guess we can survive</strong>
            The case gives no margin, so we used a reasonable starting guess. If real margins are tighter, the offers pay back more slowly, and our built-in stop-gates catch that before we spend big money.
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <strong className="text-white block font-bold text-sm mb-1.5">2. Allow for organic use</strong>
            Credits are paid on a qualifying HSIC payment, reversed on returns, and capped per customer. Strategy 2 uses cover instead of cash, and Strategy 4 pays only after eligible settled use. Organic redeemers cost money too.
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <strong className="text-white block font-bold text-sm mb-1.5">3. Scale on evidence</strong>
            Because customers were picked for a past decline, we scale only when treated customers beat a random control group and payback is inside the limit (18 months Non-Prime, 24 months Prime for Strategy 1).
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <span>MetroMart Inc. × HSIC Bank Co-Branded Card Analytics Platform</span>
          <span className="text-amber-400 font-semibold mt-1 sm:mt-0">End of Analytical Journey</span>
        </div>
      </div>
    </div>
  );
}
