"use client";

import { useState } from "react";
import {
  CONSISTENT_SCALE_RULE,
  GROUP_E_STATS,
  SCENARIO_PRESETS,
  computePaybackMonths,
  formatPayback,
  signedNetMarginPct,
} from "@/lib/data/strategy-config";

const tiers = GROUP_E_STATS.provisionalBands;
const labels = [
  "Welcome Back",
  "Shop With Confidence",
  "One Lane",
  "Green Light, Then Reward",
];
const units = (x: number) =>
  x.toLocaleString("en-US", { maximumFractionDigits: 2 });

export default function PilotBudget() {
  const [index, setIndex] = useState(0);
  return (
    <section className="bg-white p-5 rounded-xl border border-slate-200 space-y-4 text-xs text-slate-700">
      <h3 className="font-bold text-base text-slate-900">
        Pilot costs and incremental contribution · hypothetical units
      </h3>
      <div className="flex flex-wrap gap-2">
        {labels.map((name, i) => (
          <button
            key={name}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="border rounded-lg p-2 aria-pressed:bg-slate-900 aria-pressed:text-white"
          >
            {name}
          </button>
        ))}
      </div>
      <Scenario key={index} i={index} />
      <p>
        Payment switching alone creates no new retail sales. Validate margin
        against the displaced method, including losses, funding, servicing and
        returns. Block nonpositive categories until co-funding makes all-in
        contribution positive.
      </p>
      <ul className="list-disc pl-4">
        {CONSISTENT_SCALE_RULE.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </section>
  );
}

function Scenario({ i }: { i: number }) {
  const [edits, set] = useState<Record<string, string>>({});
  const welcome = i === 0,
    cover = i === 1,
    menu = i === 2,
    health = i === 3;
  const days = i < 2 ? 182 : 180;
  const fields: React.ReactNode[] = [];
  let invalid = false;
  function input(
    label: string,
    initial: number,
    max = 10000000,
    integer = false,
  ) {
    const value = edits[label] ?? String(initial);
    const n = Number(value);
    const bad =
      !value ||
      !Number.isFinite(n) ||
      n < 0 ||
      n > max ||
      (integer && !Number.isInteger(n));
    invalid ||= bad;
    fields.push(
      <label key={label}>
        {label}
        <input
          className="block rounded border p-2 mt-1 w-full aria-invalid:border-rose-500"
          type="number"
          value={value}
          min={0}
          max={max}
          aria-invalid={bad}
          step={integer ? 1 : "any"}
          onChange={(e) => set({ ...edits, [label]: e.target.value })}
        />
        {bad && (
          <span>
            Use {integer ? "whole numbers " : ""}0 to {max}
          </span>
        )}
      </label>,
    );
    return bad ? 0 : n;
  }
  const margin = signedNetMarginPct(
    input("Gross %", 3, 100),
    input("Category or blended reward %", health ? 1.393 : 1.6, 100),
  );
  const capture = input("Capture %", 30, 100) / 100;
  const fixed = input("Allocated fixed cost", 0);
  const variable = input("Service per assigned", i < 2 ? 8 : 1);
  const counts = health
    ? tiers.map((b, k) =>
        input(
          b.tier + " reward arm · cap " + b.credit,
          [446, 378, 342, 313][k],
          b.openCount,
          true,
        ),
      )
    : [];
  const prime = welcome ? input("Prime assignments", 410, 819, true) : 0;
  const nonPrime = welcome ? input("Non-Prime assignments", 284, 568, true) : 0;
  const n = welcome
    ? prime + nonPrime
    : health
      ? counts.reduce((a, b) => a + b, 0)
      : input("Assigned treatment", [694, 2112, 702][i], 100000, true);
  const control = input(
    health ? "Readiness-only count" : "Control count",
    [693, 2112, 702, 1479][i],
    100000,
    true,
  );
  const rate = input("Treatment response %", [12, 7, 7, 6][i], 100) / 100;
  const baseline = input("Comparator response %", [3, 1.7, 3, 3][i], 100) / 100;
  const redemption = input("Redemption among responders %", 100, 100) / 100;
  const spend = input(
    menu ? "Ticket units" : "Annual spend opportunity per responder",
    [13450, 4600, 5640, 1058][i],
  );
  const lift = rate - baseline;
  const extra = n * lift;
  const incremental = extra * spend * capture * (menu ? 1 : days / 365);
  const contribution = (incremental * margin) / 100;
  const first = welcome
    ? prime * input("Prime initial credits", 250, 280) +
      nonPrime * input("Non-Prime initial credits", 205, 230)
    : health
      ? counts.reduce((sum, c, k) => sum + c * tiers[k].credit, 0)
      : n *
        (cover
          ? input("Expected claims per returner", 0.2, 4) *
              input("Cost per claim", 100) +
            input("Other cover per returner", 10)
          : input("First perk cost", 50, 50));
  const repeat = menu
    ? (n *
        input("Repeat cost", 25, 25) *
        input("Repeat among redeemers %", 25, 100)) /
      100
    : 0;
  const retention = welcome
    ? n * rate * input("Retention per responder", 10)
    : 0;
  const cost =
    fixed + n * variable + (first + repeat) * rate * redemption + retention;
  const flat = menu ? input("Flat-only assignments", 703, 100000, true) : 0;
  const comparable =
    n > 0 && control > 0 && n + control + flat <= [1387, 4224, 2107, 4436][i];
  return (
    <div className="space-y-3">
      <strong>
        {i < 2 ? "26 weeks" : "Day 90 response · day 180 follow-up"} ·{" "}
        {labels[i]}
      </strong>
      <p>
        {i < 2
          ? "Allocate shared bot setup of 40,000 only once across pilots 1 and 2. Assume all assigned are contacted at 8 each. Include trial, service and retention costs."
          : "Track persistence separately from initial uptake."}
      </p>
      <p>
        {health
          ? "Compare first use against readiness only. Illustrative assignments by fixed tier. Full open ceiling 25,127."
          : menu
            ? "Compare qualifying purchase against standard service. Credit repeat costs but assume no repeat revenue."
            : cover
              ? "Compare qualifying returners. Include claims, installation and service. The cover budget is an economic limit, not a guaranteed cost."
              : "Compare qualifying returns. Initial credits exclude Keeper, win-back and trial."}
      </p>
      <div className="flex flex-wrap gap-2">
        {SCENARIO_PRESETS.map((p) => (
          <button
            className="bg-slate-100 p-2 rounded"
            key={p.id}
            onClick={() => set({ ...edits, "Capture %": String(p.capturePct) })}
          >
            {p.label}
          </button>
        ))}
        <button className="underline p-2" onClick={() => set({})}>
          Reset scenario
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{fields}</div>
      <p>
        Response rates use all random assignments. Multiply excess responders by
        captured spend {menu ? "per ticket" : "prorated to the period"}. Charge
        benefits on all redemptions including organic demand. Assume uniform
        response across tiers.
      </p>
      <div
        className="rounded-xl p-4 bg-slate-900 text-white space-y-2"
        aria-live="polite"
      >
        {invalid || !comparable ? (
          "Check inputs and use positive arm sizes within the planning population."
        ) : (
          <>
            <p>
              {units(rate * n)} of {n} vs {units(baseline * control)} of{" "}
              {control} expected · {units(lift * 100)} pp · {units(extra)}{" "}
              incremental responses
            </p>
            <p>
              Incremental HSIC spend {units(incremental)} × {margin.toFixed(3)}%
              = {units(contribution)} contribution
            </p>
            <p>
              Expected cost {units(cost)} · net after costs{" "}
              <strong>{units(contribution - cost)}</strong> · cost per
              additional response{" "}
              {extra > 0 ? units(cost / extra) : "not meaningful"}
            </p>
            <p>
              {health
                ? "Assigned first-use ceiling " + units(first)
                : menu
                  ? "Menu ceiling " +
                    units(n * 50) +
                    " first + " +
                    units(n * 25) +
                    " repeat. Separate flat-only ceiling " +
                    units(flat * 50)
                  : welcome
                    ? "Initial ceiling " +
                      units(prime * 280 + nonPrime * 230) +
                      ". Modeled retention " +
                      units(retention)
                    : "Modeled cover per returner " + units(first / n)}
            </p>
            <p>
              Payback if contribution continues at this pace and costs occur
              once ·{" "}
              {formatPayback(
                computePaybackMonths(
                  cost,
                  extra <= 0 || margin <= 0 ? 0 : (contribution * 365) / days,
                ),
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
