"use client";

import { useState } from "react";
import {
  AI_ARCHITECTURE_LAYERS,
  GROUP_C_STATS,
  getProvisionalBandForSpend,
} from "@/lib/data/strategy-config";

export default function PilotDemo({ id }: { id: string }) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const checkout = id === "3";
  const field =
    "block w-full rounded-lg bg-white border border-slate-300 p-2 mt-1 text-slate-900";
  function select(label: string, options: string[]) {
    return (
      <label className="min-w-0">
        {label}
        <select
          aria-label={label}
          className={field}
          value={inputs[label] ?? options[0]}
          onChange={(e) =>
            setInputs({
              ...inputs,
              Decision: label.startsWith("Would") ? "Choose HSIC" : "Undecided",
              Reason: checkout ? "" : inputs.Reason,
              [label]: e.target.value,
            })
          }
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
    );
  }
  const prime = inputs.Membership !== "Non-Prime";
  const status = inputs.Status ?? "Ready";
  const amount = Number(inputs.amount ?? (checkout ? 5640 : 11000));
  const band = getProvisionalBandForSpend(amount);
  const ready = status === "Ready";
  const reason =
    !band || inputs.amount === "" || amount > 1e8
      ? "Enter a valid amount from 0 to 100 million."
      : !ready
        ? status + " · readiness unconfirmed"
        : inputs.Consent === "Declined"
          ? "Consent declined"
          : inputs.Approval === "Unconfirmed"
            ? "Issuer rules and positive all-in economics require confirmation."
            : checkout && amount < 3000
              ? "Minimum basket is 3,000."
              : checkout && inputs.Category === "Other"
                ? "Outside the four eligible categories."
                : checkout && inputs.Preference === "Wallet / UPI"
                  ? "Only competing credit or debit qualifies."
                  : checkout &&
                      prime &&
                      (inputs.Category ?? "Electronics") === "Electronics" &&
                      inputs.Funding === "No subsidy"
                    ? "Prime Electronics has zero base margin. Verify co-funding first."
                    : "";
  const perks = [
    "50 instant credit",
    (prime ? 6 : 3) + " months proposed co-funded no-cost EMI",
    prime ? "24 months warranty + priority installation" : "12 months warranty",
  ];
  const reward =
    !reason && (inputs.Arm ?? "Readiness + reward") === "Readiness + reward"
      ? band?.credit
      : 0;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-700 space-y-4">
      <h3 className="text-base font-bold text-slate-900">
        Proposed pilot · fictional simulation
      </h3>
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {AI_ARCHITECTURE_LAYERS.map((x) => (
          <div key={x.step} className="rounded-lg bg-slate-50 p-3">
            <strong className="block mb-1">
              {x.step}. {x.title}
            </strong>
            {x.desc}
          </div>
        ))}
      </div>
      <p>
        Recheck open status and consent. Planning counts exclude recorded
        closures even after July 2026 in pilots 3 and 4. Control receives
        standard service. Offer opt-out and human escalation. Only authorized
        issuer signals can confirm readiness. No messages, real checks or
        predictions. Evaluate randomized groups as assigned, including
        nonresponders.
      </p>
      {Number(id) < 3 ? (
        <div className="space-y-3">
          <p>
            26 weeks · Start with 10% of treatment. Use consented reasons to
            match support. Aug 2025 to Jan 2026 HSIC share below 10% is lapsed,
            10% to below 30% partial. Exclude engaged customers. Measure
            engagement at 30% or higher over {id === "1" ? "8" : "12"} weeks and
            repeat within {id === "1" ? "60" : "90"} days. Use cart triggers
            only if available.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {select("Reason", [
              "Returns",
              "Card issue",
              "No interest",
              "Other",
            ])}
            {select("Membership", ["Prime", "Non-Prime"])}
            {select("Contact", ["Opted in", "Opted out"])}
          </div>
          <p aria-live="polite" className="rounded-lg bg-slate-50 p-3">
            {inputs.Contact === "Opted out" || inputs.Reason === "No interest"
              ? "Stop outreach. No offer."
              : (prime ? "Priority service · " : "Standard service · ") +
                (inputs.Reason === "Card issue"
                  ? "Refer to issuer support before any offer."
                  : inputs.Reason === "Other"
                    ? "Ask permission for a human callback."
                    : id === "1"
                      ? "Explain credit reversal on returns before opt-in."
                      : "Explain proposed " +
                        (prime ? 45 : 30) +
                        "-day return cover and card refund.")}
          </p>
          <button className="underline" onClick={() => setInputs({})}>
            Reset demo
          </button>
        </div>
      ) : (
        <>
          <div className="flex justify-between gap-3">
            <h4 className="text-sm font-bold">
              {checkout
                ? "Checkout Side-by-Side Benefit Card"
                : "60-Second Card Health Check"}
            </h4>
            <button className="underline" onClick={() => setInputs({})}>
              Reset demo
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {select("Membership", ["Prime", "Non-Prime"])}
            {select("Status", [
              "Ready",
              "Needs setup",
              "Blocked",
              "Unknown",
              "Closed",
            ])}
            <label>
              {checkout ? "Basket" : "FY26 spend"} (units)
              <input
                className={field}
                type="number"
                min="0"
                max="100000000"
                value={inputs.amount ?? amount}
                onChange={(e) =>
                  setInputs({
                    ...inputs,
                    amount: e.target.value,
                    Decision: "Undecided",
                    Reason: "",
                  })
                }
              />
            </label>
            {select("Consent", ["Willing", "Declined"])}
            {select("Approval", ["Confirmed in simulation", "Unconfirmed"])}
            {checkout ? (
              <>
                {select("Category", [
                  ...GROUP_C_STATS.eligibleCategories,
                  "Other",
                ])}
                {select("Preference", [
                  "Competing credit",
                  "Debit",
                  "Wallet / UPI",
                ])}
                {select("Funding", ["Verified subsidy", "No subsidy"])}
              </>
            ) : (
              <>
                {select("Observed use", [
                  "No recorded sale",
                  "Previously used",
                ])}
                {select("Arm", [
                  "Readiness + reward",
                  "Readiness only",
                  "Control",
                ])}
              </>
            )}
          </div>
          <div
            aria-live="polite"
            className={
              "rounded-xl p-4 space-y-3 " +
              (reason
                ? "bg-amber-50 text-amber-950"
                : "bg-emerald-50 text-emerald-950")
            }
          >
            {reason && <strong>No promotional offer · {reason}</strong>}
            {checkout ? (
              !reason && (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <p>
                      <strong>{inputs.Preference ?? "Competing credit"}</strong>
                      <br />
                      Benefits not available in dataset. Check your own card
                      terms.
                    </p>
                    {select("HSIC · choose one", perks)}
                  </div>
                  <p>
                    First perk costs up to 50 units. EMI needs approval. A
                    second qualifying HSIC purchase within 180 days may earn 25.
                    Returns may reverse benefits under approved terms.
                  </p>
                  {["Choose HSIC", "Keep current method"].map((d) => (
                    <button
                      key={d}
                      className="rounded-lg bg-slate-900 text-white p-2 mr-2"
                      onClick={() =>
                        setInputs({ ...inputs, Decision: d, Reason: "" })
                      }
                    >
                      {d}
                    </button>
                  ))}
                  {inputs.Decision === "Choose HSIC" && (
                    <div>
                      HSIC selected for this example only. No default changes.
                      {select("Would you like a reminder next time?", [
                        "No",
                        "Yes, ask again",
                      ])}
                    </div>
                  )}
                  {inputs.Decision === "Keep current method" && (
                    <div>
                      Optional reason{" "}
                      {[
                        "Benefits",
                        "Budget or preference",
                        "Card friction",
                        "No intent",
                        "Other",
                      ].map((r) => (
                        <button
                          key={r}
                          aria-pressed={inputs.Reason === r}
                          className="p-2 underline aria-pressed:font-bold"
                          onClick={() => setInputs({ ...inputs, Reason: r })}
                        >
                          {r}
                        </button>
                      ))}
                      <p>
                        {inputs.Reason === "Card friction"
                          ? "Offer issuer support on request."
                          : inputs.Reason && "Choice respected. No follow-up."}
                      </p>
                    </div>
                  )}
                </>
              )
            ) : inputs.Arm === "Control" ? (
              <p>Standard service only. No check or reward.</p>
            ) : (
              <>
                <p>
                  1. Active and linked ·{" "}
                  {ready
                    ? "Yes"
                    : status === "Unknown"
                      ? "Unknown"
                      : "Unconfirmed or unavailable"}
                </p>
                <p>
                  2. Decline or limit flag ·{" "}
                  {ready
                    ? "Clear"
                    : status === "Blocked"
                      ? "Flagged"
                      : "Unconfirmed"}
                </p>
                <p>
                  3. Tier eligibility · {reason ? "On hold" : band?.tier} ·{" "}
                  {reward || 0} units
                </p>
                <p>
                  {inputs["Observed use"] === "Previously used"
                    ? "Welcome-back check-in"
                    : "Setup guidance"}{" "}
                  · {prime ? "Priority callback" : "Standard support"} via
                  secure issuer page on request. Never enter card details here.
                </p>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
}
