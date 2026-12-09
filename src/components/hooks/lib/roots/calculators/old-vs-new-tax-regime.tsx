
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  compareTaxRegimes,
  formatINR,
  type AgeBand,
  type IncomeTaxInput,
  type TaxYear,
} from "../../Finance/calculations";
import TaxRegimeComparisonAnimation from "../../../../Rupeewise/TaxRegimeComparisonAnimation";

export const Route = createFileRoute("/calculators/old-vs-new-tax-regime")({
  component: OldVsNewTaxRegime,
});

type CompareInput = Omit<IncomeTaxInput, "regime">;

const initialValues: CompareInput = {
  salaryIncome: 1200000,
  otherIncome: 0,
  additionalDeductions: 150000,
  taxYear: "2026-27",
  ageBand: "under60",
  resident: true,
};

const glassCard =
  "rounded-3xl border border-indigo-300/20 bg-[#11182b]/55 p-5 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:border-indigo-300/40 hover:bg-[#151e35]/65 sm:p-6";

function Field({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-200">
        {label}
      </span>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
        className="w-full rounded-xl border border-indigo-200/20 bg-[#080e1b]/75 px-4 py-3 text-white outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-400/15"
      />
      {hint && (
        <span className="mt-2 block text-xs text-slate-400">{hint}</span>
      )}
    </label>
  );
}

function TaxCard({
  title,
  result,
  recommended,
  variant,
}: {
  title: string;
  result: ReturnType<typeof compareTaxRegimes>["oldRegime"];
  recommended: boolean;
  variant: "blue" | "purple";
}) {
  const blue = variant === "blue";

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border p-5 backdrop-blur-xl transition-all duration-300 ${
        blue
          ? "border-blue-400/30 bg-[#102344]/65 hover:border-blue-300/60"
          : "border-purple-400/30 bg-[#28163f]/65 hover:border-purple-300/60"
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl ${
          blue ? "bg-blue-400/15" : "bg-purple-400/15"
        }`}
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <h3
          className={`text-lg font-bold ${
            blue ? "text-blue-200" : "text-purple-200"
          }`}
        >
          {title}
        </h3>

        {recommended && (
          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold ${
              blue
                ? "border-blue-300/40 bg-blue-400/15 text-blue-200"
                : "border-purple-300/40 bg-purple-400/15 text-purple-200"
            }`}
          >
            LOWER TAX
          </span>
        )}
      </div>

      <p className="relative mt-6 text-sm text-slate-400">
        Total estimated tax
      </p>
      <p
        className={`relative mt-2 break-words text-3xl font-black tracking-tight ${
          blue ? "text-blue-300" : "text-purple-300"
        }`}
      >
        {formatINR(result.totalTax)}
      </p>

      <div className="relative mt-6 space-y-3 border-t border-white/10 pt-4">
        <TaxRow label="Taxable income" value={result.taxableIncome} />
        <TaxRow label="Tax before rebate" value={result.taxBeforeRebate} />
        <TaxRow label="Rebate" value={result.rebate} />
        <TaxRow label="Surcharge" value={result.surcharge} />
        <TaxRow label="Health & education cess" value={result.cess} />

        <div className="border-t border-white/10 pt-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-400">Effective tax rate</span>
            <strong className="text-white">
              {result.effectiveRate.toFixed(2)}%
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaxRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-slate-400">{label}</span>
      <strong className="text-slate-100">{formatINR(value)}</strong>
    </div>
  );
}

function OldVsNewTaxRegime() {
  const [values, setValues] = useState<CompareInput>(initialValues);

  const comparison = compareTaxRegimes(values);
  const savings = Math.abs(
    comparison.oldRegime.totalTax - comparison.newRegime.totalTax,
  );

  const update = <K extends keyof CompareInput>(
    key: K,
    value: CompareInput[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const reset = () => setValues(initialValues);

  const oldIsLower = comparison.lowerTax === "old";
  const newIsLower = comparison.lowerTax === "new";

  const maxTax = Math.max(
    comparison.oldRegime.totalTax,
    comparison.newRegime.totalTax,
    1,
  );

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080d19] px-4 py-8 text-white sm:px-6 lg:px-8 md:py-12">
      <TaxRegimeComparisonAnimation />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#080d19]/15 via-[#080d19]/30 to-[#080d19]/70" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        <header>
          <p className="text-sm font-bold tracking-[0.25em] text-indigo-300">
            RUPEEWISE · SMART TAX PLANNER
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">
            Old vs New{" "}
            <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
              Tax Regime
            </span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            Compare estimated income tax under both regimes and discover
            which option could leave more money in your pocket.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-xs font-bold text-blue-200">
              OLD REGIME · BLUE
            </span>
            <span className="rounded-full border border-purple-300/30 bg-purple-400/10 px-4 py-2 text-xs font-bold text-purple-200">
              NEW REGIME · PURPLE
            </span>
          </div>
        </header>

        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          <section className={glassCard}>
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-widest text-indigo-300">
                  STEP 01 · INPUTS
                </p>
                <h2 className="mt-2 text-xl font-bold">
                  Your income details
                </h2>
              </div>

              <button
                onClick={reset}
                className="rounded-xl border border-indigo-300/25 px-4 py-2 text-sm font-semibold text-indigo-200 transition hover:bg-indigo-400/10"
              >
                Reset
              </button>
            </div>

            <div className="space-y-5">
              <Field
                label="Annual salary income (₹)"
                value={values.salaryIncome}
                onChange={(v) => update("salaryIncome", v)}
                hint="Enter your annual gross salary."
              />

              <Field
                label="Other taxable income (₹)"
                value={values.otherIncome ?? 0}
                onChange={(v) => update("otherIncome", v)}
              />

              <Field
                label="Eligible deductions (₹)"
                value={values.additionalDeductions ?? 0}
                onChange={(v) => update("additionalDeductions", v)}
                hint="For example, eligible 80C, 80D and other old-regime deductions."
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Financial year
                </label>
                <select
                  value={values.taxYear}
                  onChange={(e) => update("taxYear", e.target.value as TaxYear)}
                  className="w-full rounded-xl border border-indigo-200/20 bg-[#080e1b] px-4 py-3 text-white outline-none focus:border-indigo-300"
                >
                  <option value="2026-27">2026–27</option>
                  <option value="2025-26">2025–26</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Age category
                </label>
                <select
                  value={values.ageBand ?? "under60"}
                  onChange={(e) => update("ageBand", e.target.value as AgeBand)}
                  className="w-full rounded-xl border border-indigo-200/20 bg-[#080e1b] px-4 py-3 text-white outline-none focus:border-indigo-300"
                >
                  <option value="under60">Below 60 years</option>
                  <option value="60to79">60–79 years</option>
                  <option value="80plus">80 years or above</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                <input
                  type="checkbox"
                  checked={values.resident ?? true}
                  onChange={(e) => update("resident", e.target.checked)}
                  className="h-4 w-4 accent-indigo-400"
                />
                I am a resident individual of India
              </label>
            </div>
          </section>

          <section className="space-y-5">
            <div className="relative overflow-hidden rounded-3xl border border-indigo-300/30 bg-[#131a30]/65 p-6 shadow-2xl shadow-indigo-950/30 backdrop-blur-xl sm:p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-indigo-400/10 blur-3xl" />

              <p className="relative text-xs font-bold tracking-widest text-indigo-200">
                STEP 02 · WINNER
              </p>

              <h2 className="relative mt-3 text-xl font-bold text-white">
                {oldIsLower
                  ? "Old Regime has lower estimated tax"
                  : newIsLower
                    ? "New Regime has lower estimated tax"
                    : "Both regimes have equal estimated tax"}
              </h2>

              <p className="relative mt-5 text-4xl font-black text-white sm:text-5xl">
                {formatINR(savings)}
              </p>

              <p className="relative mt-2 text-sm text-slate-400">
                Estimated annual tax difference
              </p>

              <div className="relative mt-5 inline-flex rounded-full border border-indigo-300/25 bg-indigo-400/10 px-4 py-2 text-sm font-bold text-indigo-200">
                {oldIsLower
                  ? "OLD REGIME WINS"
                  : newIsLower
                    ? "NEW REGIME WINS"
                    : "IT'S A TIE"}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <TaxCard
                title="Old Tax Regime"
                result={comparison.oldRegime}
                recommended={oldIsLower}
                variant="blue"
              />

              <TaxCard
                title="New Tax Regime"
                result={comparison.newRegime}
                recommended={newIsLower}
                variant="purple"
              />
            </div>

            <div className={glassCard}>
              <p className="text-xs font-bold tracking-widest text-indigo-300">
                STEP 03 · VISUAL COMPARISON
              </p>
              <h3 className="mb-5 mt-2 text-xl font-bold">
                Estimated tax difference
              </h3>

              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-semibold text-blue-200">
                      Old Regime
                    </span>
                    <span className="text-white">
                      {formatINR(comparison.oldRegime.totalTax)}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-300 transition-all duration-700"
                      style={{
                        width: `${(comparison.oldRegime.totalTax / maxTax) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-semibold text-purple-200">
                      New Regime
                    </span>
                    <span className="text-white">
                      {formatINR(comparison.newRegime.totalTax)}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-700 to-purple-300 transition-all duration-700"
                      style={{
                        width: `${(comparison.newRegime.totalTax / maxTax) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className={glassCard}>
          <p className="text-xs font-bold tracking-widest text-indigo-300">
            TAX KNOWLEDGE
          </p>
          <h2 className="mt-2 text-xl font-bold">
            Understanding your comparison
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The Old Regime allows eligible deductions and exemptions, while
            the New Regime generally offers different slab rates with fewer
            deductions. Your actual choice should also consider deductions
            and exemptions not included in this estimate. A lower calculated
            tax is one factor; compare your complete financial situation
            before choosing a regime.
          </p>
        </section>

        <p className="rounded-2xl border border-white/10 bg-[#11182b]/45 p-5 text-xs leading-6 text-slate-400 backdrop-blur-xl">
          <strong className="text-indigo-200">Disclaimer:</strong>{" "}
          This calculator provides an estimate based on the calculation
          rules currently implemented. It does not account for every
          exemption, special-rate income, or individual tax situation.
          Please verify applicable tax rules before filing your return.
        </p>
      </div>
    </main>
  );
}

