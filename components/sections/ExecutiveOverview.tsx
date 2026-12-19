"use client";

import React from "react";
import {
  Users,
  CreditCard,
  TrendingDown,
  ArrowRight,
  Layers,
  Target,
  Clock,
  Split,
  } from "lucide-react";
import { EXECUTIVE_OVERVIEW_DATA, FIXED_COHORT_SUMMARY } from "@/lib/data/dataset";
import { formatNumber } from "@/lib/utils";

interface ExecutiveOverviewProps {
  onNavigate: (sectionId: string) => void;
}

export default function ExecutiveOverview({ onNavigate }: ExecutiveOverviewProps) {
  const workflowStages = [
    { id: "explorer", label: "Original Data", desc: "4 Core CSV Datasets", sub: "45K Customers & 444K Transactions" },
    { id: "eda", label: "Exploratory Analysis", desc: "Demographics & Dynamics", sub: "Active periods & net sales rules" },
    { id: "sow", label: "Share of Wallet", desc: "FY25 vs FY26 Erosion", sub: "-9.46 pp portfolio • Aug 2025 cliff" },
    { id: "segmentation", label: "4 Customer Groups", desc: "20,779 Fixed Cohort", sub: "8,758 Decliners & 4,830 Dormant" },
    { id: "strategies", label: "4 Strategies", desc: "Targeted Offers & Pilot Gates", sub: "Win back, protect, switch, activate" },
    { id: "financial-models", label: "Financial Models", desc: "Payback & Sensitivity", sub: "3% assumption, 2–4% range" },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0B1A36] to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold">
            <span>Synchrony Analytics Hackathon 2026</span>
            <span>•</span>
            <span>MetroMart Inc. × HSIC Bank Co-Brand Study</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            MetroMart × HSIC Customer Analytics
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-medium">
            Understanding the Share of Wallet Decline and Winning Customers Back with Four Targeted Strategies
          </p>
          <div className="pt-2 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80">
            <span className="text-amber-300 font-semibold">The Core Business Problem:</span> MetroMart customers continue
            to shop actively at MetroMart Inc., but the HSIC co-branded card share of their MetroMart spend has declined
            sharply. Alternative payment methods (MetroMart Wallet, Cash/UPI, and competing bank cards) have gained share.
            The data shows <em>where</em> spending moved, not necessarily <em>why</em>.
            Monthly HSIC share averaged about 46&ndash;55% in the three decliner groups until July 2025, then fell to about 8&ndash;12% from August 2025.
            Test four proposed interventions against randomized controls before scaling. The August change remains unexplained.
          </div>
        </div>
      </div>

      {/* Analytical Workflow Stepper (Whiteboard Workflow Reference) */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900">Analytical Workflow Architecture</h2>
          </div>
          <span className="text-xs text-slate-700 font-medium bg-slate-100 px-2 py-1 rounded">
            Interactive Analytical Journey
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {workflowStages.map((stage, idx) => (
            <button
              key={stage.id}
              onClick={() => onNavigate(stage.id)}
              className="group text-left p-3 rounded-lg border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 transition-all duration-150 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                  <span className="font-bold text-amber-600">Phase 0{idx + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-amber-600 transition-opacity" />
                </div>
                <div className="font-bold text-xs text-slate-900 group-hover:text-amber-800">
                  {stage.label}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">{stage.desc}</div>
              </div>
              <div className="mt-2 text-[10px] text-slate-600 font-medium border-t border-slate-100 pt-1">
                {stage.sub}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Verified Baseline KPI Cards */}
      <div>
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
          Verified Portfolio Baseline Metrics
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {/* Card 1 */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-600 font-medium">Total Customers</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1">
              {formatNumber(EXECUTIVE_OVERVIEW_DATA.totalCustomers)}
            </div>
            <div className="text-[11px] text-slate-600 mt-1">Full Demographic File</div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-600 font-medium">Transaction Records</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1">
              {formatNumber(EXECUTIVE_OVERVIEW_DATA.totalTransactions)}
            </div>
            <div className="text-[11px] text-slate-600 mt-1">399K Sales • 45K Returns</div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-600 font-medium">Fixed 2-Yr Cohort</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1">
              {formatNumber(FIXED_COHORT_SUMMARY.totalCohort)}
            </div>
            <div className="text-[11px] text-slate-600 mt-1">Positive Spend Both FYs</div>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-600 font-medium">Portfolio HSIC SoW</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1">
              28.97% ➔ 19.51%
            </div>
            <div className="text-[11px] text-rose-600 font-bold mt-1">-9.46 pp valid customer-years</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Distinct from Aug 2025 group cliff</div>
          </div>

          {/* Card 5 */}
          <div className="bg-white p-4 rounded-xl border border-rose-200 bg-rose-50/30 shadow-sm">
            <div className="text-xs text-rose-700 font-medium">Decliners (≥10 pp drop)</div>
            <div className="text-xl font-extrabold text-rose-600 mt-1">
              {formatNumber(FIXED_COHORT_SUMMARY.declinersTotal)}
            </div>
            <div className="text-[11px] text-rose-600 mt-1">53.2M historical gap · groups 1–3</div>
          </div>

          {/* Card 6 */}
          <div className="bg-white p-4 rounded-xl border border-amber-200 bg-amber-50/20 shadow-sm">
            <div className="text-xs text-amber-800 font-medium">Dormant Cardholders</div>
            <div className="text-xl font-extrabold text-amber-700 mt-1">
              {formatNumber(FIXED_COHORT_SUMMARY.persistentlyLowTotal)}
            </div>
            <div className="text-[11px] text-amber-800 mt-1">73.1% zero clipped SoW</div>
          </div>

          {/* Card 7 */}
          <div className="bg-white p-4 rounded-xl border border-emerald-200 bg-emerald-50/30 shadow-sm">
            <div className="text-xs text-emerald-800 font-medium">Healthy / Monitor Only</div>
            <div className="text-xl font-extrabold text-emerald-700 mt-1">
              {formatNumber(FIXED_COHORT_SUMMARY.healthyTotal ?? FIXED_COHORT_SUMMARY.improversTotal)}
            </div>
            <div className="text-[11px] text-emerald-700 mt-1">No action / no offer</div>
          </div>
        </div>
      </div>

      {/* Four Strategies */}
      <div className="bg-white rounded-2xl p-6 border-2 border-amber-400/40 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black text-sm">
              4
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Four Strategies, One Per Customer Group</h2>
              <p className="text-xs text-slate-500">
                Each pilot tests a different explanation. The 53.2M units represent a rounded historical share gap on FY26 spend. Recovery is uncertain.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 self-start sm:self-auto">
            Every offer has a random control group and stop-gates
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {[
            { n: "1", name: "Welcome Back", who: "High-value decliners", cnt: "1,722", lever: "Bot call, then instant credit on a 5,000+ HSIC payment (Prime 120–180, Non-Prime 100–150)." },
            { n: "2", name: "Shop With Confidence", who: "Checkout switchers", cnt: "4,751", lever: "Instant refunds, longer returns and price protection on HSIC payments of 2,500+." },
            { n: "3", name: "One Lane", who: "Card switchers", cnt: "2,285", lever: "Pick-your-perk on 3,000+ big-ticket purchases: credit 50, no-cost instalments or extended warranty." },
            { n: "4", name: "Green Light, Then Reward", who: "Dormant cardholders", cnt: "4,830", lever: "60-second card health check first; a small first-use credit (5 / 8 / 12) only after the card is ready." },
          ].map((st) => (
            <div key={st.n} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                  Strategy {st.n}
                </span>
                <span className="text-[11px] font-bold text-slate-700">{st.cnt} customers</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">{st.name}</h3>
              <div className="text-[11px] font-semibold text-slate-500">{st.who}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{st.lever}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-100 gap-2">
          <span>The 7,191 customers in the monitor group get no offer.</span>
          <button
            onClick={() => onNavigate("strategies")}
            className="font-bold text-amber-600 hover:text-amber-700 inline-flex items-center space-x-1"
          >
            <span>Explore the four strategies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Six Key Analytical Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Finding 1 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-9 h-9 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600 mb-3">
              <TrendingDown className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Portfolio-Wide Share of Wallet Erosion</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              HSIC co-branded card wallet share at MetroMart dropped by <strong className="text-rose-600">9.46 percentage points</strong> (from 28.97% in FY2025 to 19.51% in FY2026). MetroMart Wallet (+1.27 pp) and Cash/UPI (+4.48 pp) gained share, showing payment method substitution across store visits.
            </p>
          </div>
          <button
            onClick={() => onNavigate("sow")}
            className="mt-4 inline-flex items-center text-xs font-semibold text-amber-600 hover:text-amber-700 group"
          >
            <span>Review Full SoW Analysis</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Finding 2 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 mb-3">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Separating Decliners from Dormant Cardholders</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              In the 20,779 fixed cohort, <strong className="text-slate-900">8,758 decliners</strong> saw their HSIC share fall by 10 pp or more. They split into high-value decliners (1,722), checkout switchers (4,751) and card switchers (2,285). A further <strong className="text-slate-900">4,830 dormant cardholders</strong> had persistently low share, and 7,191 healthy customers need no offer. Each group needs a different treatment.
            </p>
          </div>
          <button
            onClick={() => onNavigate("segmentation")}
            className="mt-4 inline-flex items-center text-xs font-semibold text-amber-600 hover:text-amber-700 group"
          >
            <span>Examine the 4 Customer Groups</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Finding 3 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Rewards Are Not the Whole Story</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              HSIC pays <strong>5% on Grocery</strong> and <strong>3% on Electronics</strong> for Prime members, and 1% on other purchases and all Non-Prime spend, with no annual fee. Customers still moved to MetroMart Wallet, Cash/UPI and other cards, so we will investigate checkout friction, refund and return handling, and card readiness. We treat these as hypotheses and test them.
            </p>
          </div>
          <button
            onClick={() => onNavigate("benefits")}
            className="mt-4 inline-flex items-center text-xs font-semibold text-amber-600 hover:text-amber-700 group"
          >
            <span>Review Contractual Matrix</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Finding 4 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 mb-3">
              <Split className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Four Tailored Strategies</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Welcome Back aims to win high-value customers back with a call and an instant credit; Shop With Confidence addresses the fear of returns and refund delays; One Lane makes HSIC the easy choice for big-ticket purchases; Green Light, Then Reward checks that dormant cards work before paying a small first-use reward. Healthy customers receive no offer.
            </p>
          </div>
          <button
            onClick={() => onNavigate("strategies")}
            className="mt-4 inline-flex items-center text-xs font-semibold text-amber-600 hover:text-amber-700 group"
          >
            <span>Review the Strategies</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Finding 5 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 mb-3">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Tested Before Scaled</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Selecting customers on a past decline invites regression to the mean, so each strategy runs against a random control group inside Prime and Non-Prime. Written checkpoints (week 3, 8, 13 and onward) decide whether to scale, refine or stop, before any large spend.
            </p>
          </div>
          <button
            onClick={() => onNavigate("strategies")}
            className="mt-4 inline-flex items-center text-xs font-semibold text-amber-600 hover:text-amber-700 group"
          >
            <span>View the Checkpoints</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Finding 6 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 mb-3">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Financial Models &amp; the 3% Assumption</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              The case gives no margin, so we assume a <strong className="text-slate-900">3% contribution</strong> as a provisional starting point and show a 2% / 3% / 4% range. At 3%, Prime Grocery nets about <strong className="text-slate-900">-2%</strong> after its 5% reward, so no extra rewards go on Prime Grocery. Lower margins may prevent payback entirely.
            </p>
          </div>
          <button
            onClick={() => onNavigate("financial-models")}
            className="mt-4 inline-flex items-center text-xs font-semibold text-amber-600 hover:text-amber-700 group"
          >
            <span>Run Financial Models</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
