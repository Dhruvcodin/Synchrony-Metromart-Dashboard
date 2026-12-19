"use client";

import React from "react";
import { Users, Layers, Info, ArrowRight } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  LineChart,
  Line,
  Legend,
  ReferenceLine,
} from "recharts";
import { FINAL_DATA } from "@/lib/data/dataset";
import { formatNumber } from "@/lib/utils";

const GROUP_COLORS: Record<string, string> = {
  "1": "#F59E0B",
  "2": "#8B5CF6",
  "3": "#3B82F6",
  "4": "#94A3B8",
  "0": "#10B981",
};

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GROUP_KEYS: { key: string; label: string; id: string }[] = [
  { key: "1 Welcome Back", label: "1 High-value decliners", id: "1" },
  { key: "2 Shop With Confidence", label: "2 Checkout switchers", id: "2" },
  { key: "3 One Lane", label: "3 Card switchers", id: "3" },
  { key: "4 Green Light", label: "4 Low share", id: "4" },
  { key: "Healthy (no action)", label: "Healthy", id: "0" },
];

const CLIFF_DATA = (() => {
  const months = Array.from(new Set(FINAL_DATA.monthlyHsicSowByGroup.map((r) => r.month)));
  return months.map((m) => {
    const [yy, mm] = m.split("-");
    const row: Record<string, string | number | null> = { month: `${MONTH_LABELS[Number(mm) - 1]} ${yy.slice(2)}` };
    GROUP_KEYS.forEach((g) => {
      const hit = FINAL_DATA.monthlyHsicSowByGroup.find((r) => r.month === m && r.group === g.key);
      row[g.key] = hit && hit.hsicSowPct !== null ? hit.hsicSowPct : null;
    });
    return row;
  });
})();

interface CustomerSegmentationProps {
  onNavigate: (sectionId: string) => void;
}

export default function CustomerSegmentation({ onNavigate }: CustomerSegmentationProps) {
  const groups = FINAL_DATA.groups;
  const strategyGroups = groups.filter((g) => g.id !== "0");
  const total = FINAL_DATA.portfolio.fixedCohort;

  const chartData = groups.map((g) => ({
    name: g.id === "0" ? "Healthy" : `${g.id}. ${g.name}`,
    id: g.id,
    count: g.customers,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <Users className="w-5 h-5 text-amber-500" />
          <span>Customer Segmentation: Four Groups, Four Strategies</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Every one of the {formatNumber(total)} customers sits in exactly one group. 13,588 intervention candidates require fresh eligibility checks. Group F has 4,275 Prime and 2,916 Non-Prime customers, with spend of 97.0M to 106.3M units.
        </p>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0B1A36] to-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {formatNumber(total)} Customers &rarr; {formatNumber(FINAL_DATA.portfolio.decliners)} Decliners &rarr; 3 Groups, plus Dormant and Healthy
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-500/40">
            Sum: {formatNumber(total)} &bull; Zero Unassigned
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          The analysis covers customers with positive net MetroMart spend in both FY2025 and FY2026 during their active-card window. A <strong>decliner</strong> is a customer whose HSIC share of wallet fell by 10 percentage points or more. The 8,758 decliners form groups 1 to 3. Group 4 holds dormant cardholders; the rest are healthy and receive no offer.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5 mt-4 text-xs">
          {groups.map((g) => (
            <div key={g.id} className="p-2.5 rounded-xl bg-white/5 border border-white/15">
              <span className="font-bold block" style={{ color: GROUP_COLORS[g.id] }}>
                {g.id === "0" ? "Healthy" : `Group ${g.id}`}
              </span>
              <span className="text-[11px] text-slate-200 block">{g.name}</span>
              <span className="text-lg font-black text-white">{formatNumber(g.customers)}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">{((g.customers / total) * 100).toFixed(1)}% of customers</span>
            </div>
          ))}
        </div>
      </div>

      {/* Profile cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {strategyGroups.map((g) => (
          <div key={g.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: GROUP_COLORS[g.id] }}>
                  Group {g.id} &bull; Strategy: {g.strategy}
                </span>
                <h3 className="text-base font-extrabold text-slate-900">{g.name}</h3>
              </div>
              <span className="text-xl font-black text-slate-900">{formatNumber(g.customers)}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <span className="text-slate-500 block text-[10px] uppercase">Prime / Non-Prime</span>
                <strong className="text-slate-900">
                  {formatNumber(g.prime)} / {formatNumber(g.nonPrime)}
                </strong>
              </div>
              {g.sowFy25 !== null ? (
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <span className="text-slate-500 block text-[10px] uppercase">Weighted net HSIC share</span>
                  <strong className="text-slate-900">
                    {g.sowFy25}% &rarr; <span className="text-rose-600">{g.sowFy26}%</span>
                  </strong>
                </div>
              ) : (
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <span className="text-slate-500 block text-[10px] uppercase">Card use</span>
                  <strong className="text-slate-900">0.98% to 0.86% mean clipped share</strong>
                </div>
              )}
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <span className="text-slate-500 block text-[10px] uppercase">MetroMart spend (M units)</span>
                <strong className="text-slate-900">
                  {g.spendFy25M.toFixed(1)} &rarr; {g.spendFy26M.toFixed(1)}
                </strong>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <span className="text-slate-500 block text-[10px] uppercase">Historical opportunity (M units)</span>
                <strong className="text-slate-900">{g.lostPoolM > 0 ? g.lostPoolM.toFixed(1) : "No lost pool"}</strong>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              <strong className="text-slate-800">FY26 mix / status · rounded team figures:</strong> {g.mixFy26}.
              {g.sub ? <> {g.sub}.</> : null}
            </p>
          </div>
        ))}
      </div>

      {/* Population chart */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-900 text-sm mb-1">Customers by Group</h3>
        <p className="text-xs text-slate-500 mb-4">
          Decliners (groups 1 to 3) are {formatNumber(FINAL_DATA.portfolio.decliners)} customers; dormant cardholders {formatNumber(groups[3].customers)}; healthy {formatNumber(FINAL_DATA.portfolio.healthy)}.
        </p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
              <XAxis type="number" tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`} tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={170} />
              <Tooltip
                formatter={(val) => [`${formatNumber(Number(val))} customers`, "Population"]}
                contentStyle={{ backgroundColor: "#0F172A", color: "#FFF", borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`bar-${index}`} fill={GROUP_COLORS[entry.id] || "#64748B"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cliff chart */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <div>
          <h3 className="font-bold text-slate-900 text-sm">HSIC Share by Month: The August 2025 Cliff</h3>
          <p className="text-xs text-slate-500">Unexplained change. Verify systems, payment policy, eligibility and selection effects. Monthly raw net HSIC share of each group&apos;s MetroMart net spend, Aug 2024 to Jul 2026</p>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={CLIFF_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} minTickGap={22} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                formatter={(val, name) => [`${Number(val).toFixed(1)}%`, name]}
                contentStyle={{ backgroundColor: "#0F172A", color: "#FFF", borderRadius: 8, fontSize: 11 }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <ReferenceLine x="Aug 25" stroke="#EF4444" strokeDasharray="4 4" label={{value:"Aug 2025",position:"insideTop",fill:"#EF4444",fontSize:10}} />
              {GROUP_KEYS.map((g) => (
                <Line key={g.key} type="monotone" dataKey={g.key} name={g.label} stroke={GROUP_COLORS[g.id]} strokeWidth={2.5} dot={false} connectNulls />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Rules */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3 text-xs text-slate-700">
        <h3 className="font-bold text-slate-900 text-sm">Published rules · D high value, A/B checkout, C competing cards, E low share, F residual</h3>
        <ul className="space-y-1.5 list-disc pl-5 leading-relaxed">
          <li><strong>Decliner:</strong> HSIC share of wallet fell by 10 pp or more between FY2025 and FY2026 (8,758 customers).</li>
          <li><strong>Group 1, high-value decliners:</strong> high spend and steep decline. Final assignments come from the supplied cohort. Exact D thresholds and tie handling are unavailable.</li>
          <li><strong>Group 2, checkout switchers:</strong> the remaining decliners whose biggest gain went to MetroMart Wallet (2,654) or Cash/UPI (2,097).</li>
          <li><strong>Group 3, card switchers:</strong> team-reported split by largest gain to another bank&apos;s credit card (1,176) or a debit card (1,109).</li>
          <li><strong>Group 4, dormant cardholders:</strong> HSIC share below 10% in both years; 4,436 without a close date and 394 recorded closures, including six after July 2026. Returns may erase net share despite sales.</li>
          <li><strong>Healthy:</strong> everyone else (7,191). Monitor without an offer. Continued use is uncertain.</li>
          <li>Share of wallet uses net spend (sales minus returns) inside each customer&apos;s active-card window, fiscal year August to July.</li>
        </ul>
      </div>

      {/* Caveat */}
      <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-200 shadow-sm flex items-start space-x-3 text-xs">
        <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div className="text-slate-700 leading-relaxed">
          <strong className="text-slate-900 block font-semibold mb-0.5">Regression to the mean needs a random control group</strong>
          Choosing customers because their share fell sharply means some would rebound anyway. A simple before-and-after comparison would overstate our effect, so every strategy compares treated customers with a random control group.
          <button
            onClick={() => onNavigate("strategies")}
            className="ml-2 font-bold text-amber-700 hover:text-amber-800 inline-flex items-center space-x-1"
          >
            <span>See the strategies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
