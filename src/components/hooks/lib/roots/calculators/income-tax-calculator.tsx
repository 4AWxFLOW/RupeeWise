
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  calculateIncomeTax,
  formatINR,
  type IncomeTaxInput,
  type AgeBand,
  type TaxRegime,
} from "../../Finance/calculations";
import TaxSlabAnimation from "../../../../Rupeewise/TaxSlabAnimation";

export const Route = createFileRoute("/calculators/income-tax-calculator")({
  component: IncomeTaxCalculator,
});

const initialValues: IncomeTaxInput = {
  salaryIncome: 1200000,
  otherIncome: 0,
  additionalDeductions: 150000,
  regime: "new",
  taxYear: "2026-27",
  ageBand: "under60",
  resident: true,
};

const glassCard =
  "rounded-3xl border border-amber-300/20 bg-[#111b2b]/55 p-6 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:border-amber-300/40 hover:bg-[#152238]/65 md:p-8";

function IncomeTaxCalculator() {
  const [values, setValues] = useState<IncomeTaxInput>(initialValues);
  const result = calculateIncomeTax(values);

  function updateNumber(
    field: "salaryIncome" | "otherIncome" | "additionalDeductions",
    value: string,
  ) {
    setValues((prev) => ({
      ...prev,
      [field]: Math.max(0, Number(value) || 0),
    }));
  }

  function resetCalculator() {
    setValues(initialValues);
  }

  const taxBreakdown = [
    { label: "Tax before rebate", value: result.taxBeforeRebate },
    { label: "Rebate", value: -result.rebate },
    { label: "Income tax after rebate", value: result.incomeTax },
    { label: "Surcharge", value: result.surcharge },
    { label: "Health & education cess (4%)", value: result.cess },
  ];

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080f1c] px-4 py-8 text-white sm:px-8 md:py-12">
      <TaxSlabAnimation />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#080f1c]/15 via-[#080f1c]/30 to-[#080f1c]/65" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        <header className="mb-10">
          <p className="mb-3 text-sm font-bold tracking-[0.25em] text-amber-300">
            RUPEEWISE · TAX INTELLIGENCE
          </p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
            Income Tax <span className="text-amber-300">Calculator</span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Calculate your estimated income tax, rebate, surcharge and cess
            under India's old and new tax regimes.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs font-semibold text-amber-200">
              FINANCIAL YEAR 2026–27
            </span>
            <span className="rounded-full border border-blue-300/30 bg-blue-300/10 px-4 py-2 text-xs font-semibold text-blue-200">
              LIVE TAX ESTIMATE
            </span>
          </div>
        </header>

        <div className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr]">
          <section className={glassCard}>
            <div className="mb-7">
              <p className="text-xs font-bold tracking-widest text-amber-300">
                STEP 01 · YOUR DETAILS
              </p>
              <h2 className="mt-2 text-2xl font-bold">Income details</h2>
              <p className="mt-2 text-sm text-slate-300">
                Enter your annual income and applicable deductions.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Annual salary income (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.salaryIncome}
                  onChange={(e) => updateNumber("salaryIncome", e.target.value)}
                  className="w-full rounded-xl border border-amber-200/20 bg-[#080f1c]/70 px-4 py-3 text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/15"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Other annual income (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.otherIncome ?? 0}
                  onChange={(e) => updateNumber("otherIncome", e.target.value)}
                  className="w-full rounded-xl border border-amber-200/20 bg-[#080f1c]/70 px-4 py-3 text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/15"
                />
                <p className="mt-2 text-xs text-slate-400">
                  Interest, rental income and other taxable income.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Additional deductions (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.additionalDeductions ?? 0}
                  disabled={values.regime === "new"}
                  onChange={(e) =>
                    updateNumber("additionalDeductions", e.target.value)
                  }
                  className="w-full rounded-xl border border-amber-200/20 bg-[#080f1c]/70 px-4 py-3 text-white outline-none transition focus:border-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
                />
                <p className="mt-2 text-xs text-slate-400">
                  Mainly applicable to the old regime. Enter eligible
                  deductions such as 80C and 80D combined.
                </p>
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-200">
                  Select tax regime
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(["new", "old"] as TaxRegime[]).map((regime) => (
                    <button
                      key={regime}
                      type="button"
                      onClick={() => setValues((prev) => ({ ...prev, regime }))}
                      className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                        values.regime === regime
                          ? "border-amber-300 bg-amber-300/15 shadow-lg shadow-amber-400/10"
                          : "border-white/10 bg-white/5 hover:border-amber-300/40"
                      }`}
                    >
                      <span className="block font-bold text-white">
                        {regime === "new" ? "New regime" : "Old regime"}
                      </span>
                      <span className="mt-2 block text-xs text-slate-400">
                        {values.regime === regime ? "Currently selected" : "Select regime"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Age group
                </label>
                <select
                  value={values.ageBand}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      ageBand: e.target.value as AgeBand,
                    }))
                  }
                  className="w-full rounded-xl border border-amber-200/20 bg-[#080f1c] px-4 py-3 text-white outline-none focus:border-amber-300"
                >
                  <option value="under60">Below 60 years</option>
                  <option value="60to79">60 to 79 years</option>
                  <option value="80plus">80 years and above</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                <input
                  type="checkbox"
                  checked={values.resident ?? true}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      resident: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-amber-400"
                />
                I am a resident taxpayer in India
              </label>

              <button
                onClick={resetCalculator}
                className="w-full rounded-xl border border-amber-200/25 px-5 py-3 font-semibold text-amber-200 transition hover:bg-amber-300/10"
              >
                Reset calculator
              </button>
            </div>
          </section>

          <section className="space-y-5">
            <div className="relative overflow-hidden rounded-3xl border border-amber-300/35 bg-gradient-to-br from-[#382b16]/75 via-[#1b2230]/85 to-[#101b2b]/90 p-7 shadow-2xl shadow-amber-950/20 backdrop-blur-xl">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl" />
              <p className="relative text-sm font-semibold text-amber-200">
                YOUR ESTIMATED TOTAL TAX
              </p>
              <p className="relative mt-4 text-4xl font-black tracking-tight text-amber-300 sm:text-5xl">
                {formatINR(result.totalTax)}
              </p>
              <p className="relative mt-3 text-sm text-slate-300">
                {values.regime === "new" ? "New" : "Old"} tax regime
              </p>
              <div className="relative mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-200 transition-all duration-700"
                  style={{
                    width: `${Math.min(100, Math.max(0, result.effectiveRate * 100))}%`,
                  }}
                />
              </div>
              <p className="relative mt-2 text-xs text-slate-400">
                Effective tax rate: {(result.effectiveRate * 100).toFixed(2)}%
              </p>
            </div>

            <div className={glassCard}>
              <p className="text-xs font-bold tracking-widest text-amber-300">
                STEP 02 · BREAKDOWN
              </p>
              <h2 className="mb-5 mt-2 text-xl font-bold">Tax summary</h2>

              <div className="space-y-3">
                <ResultRow label="Gross annual income" value={result.grossIncome} />
                <ResultRow label="Standard deduction" value={result.standardDeduction} />
                <ResultRow label="Additional deductions" value={result.additionalDeductions} />
                <ResultRow label="Taxable income" value={result.taxableIncome} highlight />

                <div className="my-4 border-t border-amber-200/20 pt-3">
                  {taxBreakdown.map((item) => (
                    <ResultRow
                      key={item.label}
                      label={item.label}
                      value={item.value}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className={glassCard}>
              <p className="text-xs font-bold tracking-widest text-amber-300">
                STEP 03 · QUICK INSIGHTS
              </p>
              <h2 className="mb-5 mt-2 text-xl font-bold">Tax at a glance</h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-amber-200/15 bg-amber-300/5 p-4">
                  <p className="text-xs text-slate-400">Monthly tax average</p>
                  <p className="mt-3 text-xl font-bold text-amber-200">
                    {formatINR(result.totalTax / 12)}
                  </p>
                </div>
                <div className="rounded-2xl border border-blue-200/15 bg-blue-300/5 p-4">
                  <p className="text-xs text-slate-400">Effective tax rate</p>
                  <p className="mt-3 text-xl font-bold text-blue-200">
                    {(result.effectiveRate * 100).toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="rounded-2xl border border-amber-200/15 bg-[#111b2b]/45 p-5 text-xs leading-6 text-slate-400 backdrop-blur-xl">
          <span className="font-bold text-amber-200">Disclaimer:</span>{" "}
          This calculator provides an estimate based on the tax calculation
          rules currently implemented in RupeeWise. Actual tax liability may
          vary based on applicable tax laws, exemptions, income types and
          individual circumstances. Verify the applicable financial-year
          rules before relying on the result.
        </div>
      </div>
    </main>
  );
}

function ResultRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
      <span className={highlight ? "font-semibold text-amber-200" : "text-slate-300"}>
        {label}
      </span>
      <span className={`font-bold tabular-nums ${highlight ? "text-amber-200" : "text-white"}`}>
        {formatINR(value)}
      </span>
    </div>
  );
}
