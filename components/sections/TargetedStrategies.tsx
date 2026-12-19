"use client";

import React, { useState } from "react";
import { Target, Crown, ShieldCheck, ArrowRight, CheckCircle2, Clock, Info } from "lucide-react";

import PilotDemo from "@/components/PilotDemo";
import { GROUP_E_STATS } from "@/lib/data/strategy-config";

interface Strategy {
  id: string;
  name: string;
  group: string;
  customers: string;
  split: string;
  color: string;
  why: string[];
  flow: string[];
  offerTitle: string;
  offerHeaders: string[];
  offerRows: string[][];
  offerNotes: string[];
  keeping: string[];
  checkpoints: string[];
  money: string[];
}

const STRATEGIES: Strategy[] = [
  {
    id: "1",
    name: "Welcome Back",
    group: "Group 1 • High-value decliners",
    customers: "1,722",
    split: "Prime 1,014 • Non-Prime 708",
    color: "#F59E0B",
    why: [
      "HSIC share of wallet fell from 54.9% to 12.0% while their MetroMart spend rose from 27.3M to 47.3M units.",
      "23.2M units of historical opportunity (customer share gap times FY26 spend). About 42% of their FY2026 spend now goes through Wallet and 25% through Cash/UPI.",
      "Historical lapsed or partial candidates: 1,387 (Prime 819, Non-Prime 568). About 410 Prime and 284 Non-Prime are planned for treatment vs 693 randomized controls.",
    ],
    flow: [
      "Day 0: message and email introduce the offer (Prime in weeks 1–2, Non-Prime in weeks 2–3).",
      "Day 3 (Prime) or day 5 (Non-Prime): an AI voice call says it is automated, asks what changed, states the offer and offers a human callback. WhatsApp and email follow within the hour.",
      "Prime: a relationship manager calls anyone the bot could not reach; priority support line.",
      "The credit is applied automatically on the payment screen, so there is nothing to claim.",
    ],
    offerTitle: "Instant credit on HSIC payments of 5,000+ (one payment, one day, one category)",
    offerHeaders: ["", "Prime", "Non-Prime"],
    offerRows: [
      ["First payment 5,000–7,499", "120", "100"],
      ["First payment 7,500 or more", "180", "150"],
      ["Second qualifying payment", "100", "80"],
      ["Window for first / second payment", "120 / 120 days", "90 / 90 days"],
      ["Reminders", "Days 30, 45, 75, 100, 115", "Days 30, 45, 75, 85"],
      ["Average / maximum per customer", "about 250 / 280", "about 205 / 230"],
    ],
    offerNotes: [
      "All categories proposed. Block nonpositive margins without verified co-funding and positive economics. The credit is reversed if the purchase is returned.",
      "One 30-day extension if there is no qualifying purchase. The offer ends if the customer bought and paid another way.",
      "Initial two-credit caps before retention and services: about 114,800 units (Prime) and 65,320 units (Non-Prime), paid only when a qualifying payment happens.",
    ],
    keeping: [
      "A savings line on each HSIC bill and in the monthly summary.",
      "A message within 24 hours of any purchase paid another way, showing what HSIC would have earned.",
      "A bot check-in after 45 days without an HSIC payment, and a final win-back credit (Prime 50, Non-Prime 40).",
      "Engaged Prime customers become Keepers: priority delivery and installation, early sale access, longer returns, a dedicated line and 15 units a quarter while HSIC stays at 30% or more of their spend. Non-Prime: savings messages and 5 units a quarter on the same condition; a second payment earns a 3-month Prime trial.",
    ],
    checkpoints: [
      "Week 3: at least 40% reached; opt-outs under 3%.",
      "Week 8: at least 12% have paid again on HSIC (historical baseline about 3%).",
      "Week 13: at least 50% of returners stay (baseline 17.6%).",
      "Week 18: payback check, Prime and Non-Prime separately. 70% or more of lost value recovered: continue; 50–70%: refine; under 50%: stop new credits.",
      "Week 26: engaged customers at least 15 pp above control. Scale only if payback is under 18 months (Non-Prime) or 24 months (Prime). Refine at 18–30 / 24–36 respectively. Stop below 5 pp.",
    ],
    money: [
      "At the 3% assumption, payback at full recovery is about 9 months for Non-Prime and about 16 months for Prime.",
      "Bot cost placeholder: 40,000 one-time plus 8 per customer (to be confirmed).",
    ],
  },
  {
    id: "2",
    name: "Shop With Confidence",
    group: "Group 2 • Checkout switchers",
    customers: "4,751",
    split: "Prime 2,818 • Non-Prime 1,933",
    color: "#8B5CF6",
    why: [
      "HSIC share fell from 48.0% to 7.7% and spend fell about 21% (65.0M to 51.1M units). 21.6M units of historical opportunity (customer share gap times FY26 spend).",
      "2,654 are Wallet-led and 2,097 are Cash/UPI-led. About 35% made a return in FY2026, and refunds go back to the original payment method.",
      "Our hypothesis: customers feel safer with Wallet or Cash/UPI when buying and returning. This is tested, not assumed.",
      "Historical lapsed or partial candidates: 4,224. About 1,252 Prime and 860 Non-Prime are planned for treatment vs 2,112 randomized controls.",
    ],
    flow: [
      "WhatsApp and email chat assistant asks what the customer plans to buy and why they stopped using HSIC; a stated plan gets a reminder 7 days before.",
      "A cover message on the payment screen; a message within 24 hours of a purchase paid another way; a message after a return refunded to Wallet or Cash/UPI.",
      "Wallet-led customers hear about cover beyond the Wallet; Cash/UPI-led hear about proposed instant refunds.",
      "A monthly reminder, then one AI voice call after two unopened messages.",
    ],
    offerTitle: "Cover on HSIC payments of 2,500+ (no cash credits)",
    offerHeaders: ["", "Prime", "Non-Prime"],
    offerRows: [
      ["Instant refund to the card", "Yes", "Yes"],
      ["Return or exchange window", "45 days", "30 days"],
      ["Price protection", "30 days, up to 200 a claim", "15 days, up to 100 a claim"],
      ["Free installation", "Yes, one a quarter", "No"],
      ["Interest-free period (subject to terms)", "Yes", "Yes"],
      ["Priority line", "Yes", "No"],
    ],
    offerNotes: [
      "Level-ups: a second HSIC payment within 120 days adds 15 days to returns and doubles price protection; a third adds free installation for Non-Prime. Non-Prime customers who pay twice get a 3-month Prime trial.",
      "Guards: at most 2 claims a quarter. If returns on covered purchases exceed 15% (baseline 10.8%), the return window is shortened.",
    ],
    keeping: [
      "Each covered purchase shows the cover used and the savings on the next bill.",
      "Level-ups reward repeat HSIC payments with longer cover rather than cash.",
      "Prime customers keep priority support and quarterly installation.",
    ],
    checkpoints: [
      "Week 3: at least 40% open or click; opt-outs under 3%.",
      "Week 8: first 2,500+ HSIC payment at least 5 pp above control (historical baseline about 1.7%).",
      "Week 13: cover cost per returner within the cap.",
      "Week 20: at least 35% pay again within 90 days (baseline 9.4%).",
      "Week 26: engaged customers at least 10 pp above control (5–10 pp refine; under 5 pp stop). All treated customers are compared with all control customers.",
    ],
    money: [
      "Cover budget is capped at one year of margin per returner: about 58 units for Prime and 92 units for Non-Prime at the 3% assumption.",
      "Price claims, service, installation, trial and returns before launch.",
    ],
  },
  {
    id: "3",
    name: "One Lane",
    group: "Group 3 • Card switchers",
    customers: "2,285",
    split: "Prime 1,341 • Non-Prime 944",
    color: "#3B82F6",
    why: [
      "HSIC share fell from 45.7% to 8.9% and spend fell about 34% (32.7M to 21.7M units). 8.4M units of historical opportunity (customer share gap times FY26 spend).",
      "Team reports a shift to another bank's credit card (1,176) or a debit card (1,109). In FY2026 about 31% of their spend used other-bank credit and 27% debit.",
      "Team estimates 70% of spend in single-day records of 3,000+ (records may combine purchases and sales cap at 9,999.99), 88% of big-ticket spend in Electronics, Large Appliances, Furniture and Travel. About 25% make such a purchase in any 90 days, but only about 3% do so on HSIC.",
      "We therefore ask for one thing: put the next big purchase on HSIC.",
    ],
    flow: [
      "A Checkout Benefit-Comparison Card on the payment screen (3,000+ in the four categories, paid by another bank's card or debit) shows HSIC with the chosen perk against the other method.",
      "One tap switches to HSIC. If the customer declines, one tap records why.",
      "Day 0: a one-tap question, \"Why do you pay another way?\".",
      "After the purchase: a repeat credit and a prompt to make HSIC the default for big purchases.",
    ],
    offerTitle: "Pick one perk on a 3,000+ big-ticket purchase",
    offerHeaders: ["Perk", "Prime", "Non-Prime"],
    offerRows: [
      ["A. Instant credit", "50", "50"],
      ["B. No-cost instalments (co-funded with MetroMart)", "6 months", "3 months"],
      ["C. MetroMart extended warranty", "24 months", "12 months"],
      ["Repeat credit: second big purchase on HSIC within 180 days", "25", "25"],
    ],
    offerNotes: [
      "Prime also gets priority delivery and installation with perk C.",
      "Cost cap on perks B and C: the equivalent of 50 units per customer. Finance prices B and C before launch.",
      "2,107 open / 178 closed. Stratify by membership, prior behaviour and subtype (~760 per arm overall or 702/702/703 open before exclusions): control, menu (A, B or C) and flat credit of 50. Read this one as directional.",
    ],
    keeping: [
      "The repeat credit rewards a second big purchase on HSIC within 180 days.",
      "The comparison card keeps showing the saving on later big purchases.",
      "Invite an explicit preference opt-in. Never switch defaults automatically.",
    ],
    checkpoints: [
      "Day 90 (first purchase only): the menu arm is at least 4 pp above control (about 7% against 3%) and ahead of flat with positive contribution. Stop if it is under 2 pp.",
      "Day 180 (repeat purchase): repeat big purchases above control. If the menu does not beat the flat credit, evaluate flat economics. Stop if neither has credible positive contribution.",
    ],
    money: [
      "One switched average big ticket (about 5,640 units) earns about 79 units of margin for Prime and 113 for Non-Prime at the 3% assumption, before promotion and operations. Pay organic redeemers too. Verify category margin and include fulfillment, support and reversals.",
      "At a 2% margin the Prime figure falls to about 23, so the pilot gates matter more.",
    ],
  },
  {
    id: "4",
    name: "Green Light, Then Reward",
    group: "Group 4 • Dormant cardholders",
    customers: "4,830",
    split: "Prime 2,898 • Non-Prime 1,932",
    color: "#64748B",
    why: [
      "Both years / FY26 alone: zero clipped share 3,531 (73.1%) / 4,155 (86.0%). No observed HSIC sale 3,253 (67.3%) / 4,014 (83.1%). Returns can offset sales. No recovery pool.",
      "Team illustration at 10% share and 1.607% margin gives 17 annual units per activation. A first use cannot establish payback.",
      "We first check that the card works (not closed, not declining, linked to the account), then add a small first-use credit. Card-status and decline logs are an assumption to validate with HSIC.",
    ],
    flow: [
      "Step 0 (weeks 0–2): remove closed cards; route real faults to a support ticket (Prime gets a priority callback).",
      "Step 1: each readiness arm participant gets a 60-second card health check in the app (also by WhatsApp or SMS) with three lights: card active and linked, declines and limit clear, reward eligibility.",
      "No observed sale: setup guidance. Previously used: a welcome-back check-in.",
      "Steps 2 and 3: a small first-use credit only after the card is ready.",
    ],
    offerTitle: "First-use credit by MetroMart provisional spend tier (same for Prime and Non-Prime)",
    offerHeaders: ["Fixed FY26 tier", "Spend range", "Credit"],
    offerRows: GROUP_E_STATS.provisionalBands.map(b => [b.tier + " · " + b.openCount + " open", b.rule, String(b.credit)]),
    offerNotes: [
      "Settled eligible first use within 90 days of approved prompt, subject to returns. Day 180 repeat measures persistence only.",
      "Fixed tiers differ from measured quartiles (4,149 / 8,930 / 15,403 overall, 4,503 / 9,284 / 15,800 open).",
      "4,436 open, 394 closed. Before exclusions plan 1,478 control / 1,479 readiness only / 1,479 readiness plus reward. Stratify by membership, prior use and tier.",
    ],
    keeping: [
      "The health check stays available in the app.",
      "A small reminder after the first HSIC purchase shows what the card earned.",
    ],
    checkpoints: [
      "Validate logs and plan 5% support capacity. Week 3 opt-outs below 3% and tickets within plan. Weeks 4–8 readiness and rewards. Day 90: keep the cash credit only if the reward arm beats the readiness-only arm by at least 2 pp with positive incremental contribution. Otherwise drop the cash and keep the health check.",
    ],
    money: [
      "Credits of 5 / 8 / 12 are paid only on activation, so the cost scales with results.",
      "Margin per activated customer is about 17 units a year at 3%, about 6 at 2% and about 28 at 4%.",
    ],
  },
];

interface TargetedStrategiesProps {
  onNavigate: (sectionId: string) => void;
}

export default function TargetedStrategies({ onNavigate }: TargetedStrategiesProps) {
  const [selectedId, setSelectedId] = useState<string>("1");
  const st = STRATEGIES.find((s) => s.id === selectedId) || STRATEGIES[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <Target className="w-5 h-5 text-amber-500" />
            <span>Targeted Strategies: Four Ways to Win Customers Back</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            One strategy per customer group, each tested against a random control group with written stop-gates
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          Target: 8,758 decliners + 4,830 dormant cardholders
        </span>
      </div>

      {/* Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start space-x-2.5">
          <Crown className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
          <div>
            <strong className="text-slate-900 block">Prime customers come first</strong>
            <span className="text-slate-600">Prime service differs. Cash amounts match across memberships in pilots 3 and 4.</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start space-x-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
          <div>
            <strong className="text-slate-900 block">Qualifying payments</strong>
            <span className="text-slate-600">Credits are paid on a qualifying HSIC payment and reversed on returns. Healthy customers get no offer.</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start space-x-2.5">
          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <strong className="text-slate-900 block">Random control in every test</strong>
            <span className="text-slate-600">Prime and Non-Prime are read separately, and each strategy has a cost cap and a stop rule.</span>
          </div>
        </div>
      </div>

      {/* Strategy selector */}
      <div className="flex flex-wrap items-center gap-2">
        {STRATEGIES.map((s) => {
          const isSel = s.id === selectedId;
          return (
            <button
              key={s.id} aria-pressed={isSel}
              onClick={() => setSelectedId(s.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all flex items-center space-x-2 ${
                isSel ? "bg-slate-900 text-white border-slate-900 shadow" : "bg-white text-slate-700 border-slate-200 hover:border-amber-400"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              <span>
                {s.id}. {s.name}
              </span>
            </button>
          );
        })}
      </div>

      <PilotDemo key={selectedId} id={selectedId} />
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: st.color }}>
              Strategy {st.id} &bull; {st.group}
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">{st.name}</h3>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-slate-900">{st.customers} customers</span>
            <span className="block text-xs text-slate-500">{st.split}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">Who and why</h4>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-700 leading-relaxed">
              {st.why.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">How it works</h4>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-700 leading-relaxed">
              {st.flow.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Offer table */}
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-900 text-white text-xs font-bold">The offer: {st.offerTitle}</div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] tracking-wider">
                <tr>
                  {st.offerHeaders.map((h, i) => (
                    <th key={i} className="px-4 py-2.5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {st.offerRows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-2.5 ${j === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="px-4 py-3 space-y-1 list-disc pl-8 text-[11px] text-slate-600 bg-slate-50 border-t border-slate-100">
            {st.offerNotes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 space-y-2">
            <h4 className="font-bold text-emerald-900 text-sm">Keeping them</h4>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-700 leading-relaxed">
              {st.keeping.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200 space-y-2">
            <h4 className="font-bold text-amber-900 text-sm flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Checkpoints</span>
            </h4>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-700 leading-relaxed">
              {st.checkpoints.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">Money</h4>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-700 leading-relaxed">
              {st.money.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
            <button
              onClick={() => onNavigate("financial-models")}
              className="font-bold text-amber-600 hover:text-amber-700 inline-flex items-center space-x-1 pt-1"
            >
              <span>Open Financial Models</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Governance */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <h4 className="font-bold text-slate-900 flex items-center space-x-1.5">
          <Info className="w-4 h-4 text-slate-500" />
          <span>Who does what</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-slate-600 text-[11px] leading-relaxed pt-1">
          <div>
            <strong className="text-slate-900 block font-semibold">HSIC</strong>
            Reward rules, active-card checks, credit engine, compliance sign-off and approved incentive funding.
          </div>
          <div>
            <strong className="text-slate-900 block font-semibold">MetroMart</strong>
            Basket category and payment data under an approved sharing arrangement, payment-screen placement, messaging and control-group discipline.
          </div>
          <div>
            <strong className="text-slate-900 block font-semibold">Finance (joint)</strong>
            Confirm margins, check category economics (especially Prime Grocery), set the payout budget and who funds the credits.
          </div>
        </div>
      </div>
    </div>
  );
}
