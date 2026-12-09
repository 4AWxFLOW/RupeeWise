
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  Wallet,
  TrendingUp,
  Receipt,
  IndianRupee,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  BriefcaseBusiness,
} from "lucide-react";
import {
  calculateCtc,
  formatINR,
  type CtcInput,
} from "../../Finance/calculations";
import SalaryFlowAnimation from "../../../../Rupeewise/SalaryFlowAnimation";

export const Route = createFileRoute("/calculators/ctc-to-in-hand-salary")({
  component: CtcCalculator,
});

const initialValues: CtcInput = {
  annualCtc: 1200000,
  basicPercent: 40,
  hraPercent: 40,
  employeePfPercent: 12,
  employerPfPercent: 12,
  gratuityPercent: 4.81,
  employerPfIncluded: true,
  gratuityIncluded: true,
  monthlyProfessionalTax: 200,
  additionalDeductions: 0,
  regime: "new",
  taxYear: "2026-27",
};

const glass =
  "rounded-3xl border border-violet-300/20 bg-[#160d2c]/35 p-5 shadow-xl shadow-violet-950/20 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/30 hover:bg-[#1c1035]/45 md:p-7";

function CtcCalculator() {
  const [values, setValues] = useState<CtcInput>(initialValues);
  const result = calculateCtc(values);

  function update<K extends keyof CtcInput>(key: K, value: CtcInput[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function NumberField({
    label,
    field,
    suffix,
    min = 0,
    max,
    step = 1,
  }: {
    label: string;
    field: keyof CtcInput;
    suffix?: string;
    min?: number;
    max?: number;
    step?: number;
  }) {
    return (
      <label className="block space-y-2">
        <span className="text-sm font-medium text-violet-100/80">{label}</span>
        <div className="flex items-center rounded-xl border border-violet-300/20 bg-black/25 px-3 transition focus-within:border-cyan-300/60 focus-within:ring-2 focus-within:ring-cyan-400/10">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={values[field] as number}
            onChange={(event) =>
              update(
                field,
                Number(event.target.value) as CtcInput[typeof field]
              )
            }
            className="w-full bg-transparent py-3 text-sm text-white outline-none"
          />
          {suffix && (
            <span className="whitespace-nowrap text-xs text-cyan-100/50">
              {suffix}
            </span>
          )}
        </div>
      </label>
    );
  }

  function ResultRow({
    label,
    amount,
    highlight = false,
  }: {
    label: string;
    amount: number;
    highlight?: boolean;
  }) {
    return (
      <div className="flex items-center justify-between gap-3 border-b border-white/10 py-3 last:border-0">
        <span className={highlight ? "font-semibold text-cyan-200" : "text-sm text-violet-100/65"}>
          {label}
        </span>
        <span className={highlight ? "font-bold text-cyan-200" : "text-sm font-medium text-white"}>
          {formatINR(amount)}
        </span>
      </div>
    );
  }

  const deductionTotal =
    result.employeePf +
    result.annualProfessionalTax +
    result.incomeTax.totalTax;

  const takeHomePercentage =
    result.annualCtc > 0
      ? Math.max(0, Math.min(100, (result.annualTakeHome / result.annualCtc) * 100))
      : 0;

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#10091f] px-4 py-8 text-white sm:px-6 lg:px-8">
      <SalaryFlowAnimation />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#10091f]/10 via-[#10091f]/20 to-[#10091f]/45" />

      <div className="relative z-10 mx-auto max-w-7xl space-y-8">
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 rounded-xl border border-violet-300/20 bg-[#160d2c]/35 px-4 py-2 text-sm text-violet-100 backdrop-blur-md transition hover:border-cyan-300/40 hover:bg-violet-400/10"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <header className="space-y-4 py-7 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-400/10 text-cyan-300 shadow-lg shadow-violet-500/20">
            <BriefcaseBusiness size={31} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">
            Salary Intelligence Studio
          </p>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
            CTC to <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">In-hand</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-violet-100/70 md:text-base">
            Decode your salary structure. Understand your deductions, tax
            liability and estimated monthly take-home pay.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {["Salary breakdown", "PF calculation", "Income tax estimate"].map((item) => (
              <span key={item} className="rounded-full border border-cyan-300/20 bg-cyan-300/5 px-3 py-1.5 text-xs text-cyan-100/80">
                {item}
              </span>
            ))}
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className={glass}>
            <div className="mb-7 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Configure your salary</h2>
                <p className="mt-1 text-xs text-violet-100/55">
                  Enter your compensation details
                </p>
              </div>
              <div className="rounded-xl border border-violet-300/20 bg-violet-400/10 p-3 text-violet-300">
                <Wallet size={23} />
              </div>
            </div>

            <div className="space-y-6">
              <NumberField
                label="Annual CTC"
                field="annualCtc"
                suffix="₹ / year"
                step={10000}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <NumberField label="Basic salary" field="basicPercent" suffix="% of cash" max={100} step={0.5} />
                <NumberField label="HRA" field="hraPercent" suffix="% of basic" max={100} step={0.5} />
                <NumberField label="Employee PF" field="employeePfPercent" suffix="% of basic" max={100} step={0.5} />
                <NumberField label="Employer PF" field="employerPfPercent" suffix="% of basic" max={100} step={0.5} />
                <NumberField label="Gratuity" field="gratuityPercent" suffix="% of basic" max={100} step={0.01} />
                <NumberField label="Professional tax" field="monthlyProfessionalTax" suffix="₹ / month" step={50} />
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-violet-300/15 bg-black/20 p-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-violet-100">
                <ShieldCheck size={18} className="text-cyan-300" />
                CTC components
              </h3>
              <div className="space-y-4">
                <label className="flex cursor-pointer items-center gap-3 text-sm text-violet-100/80">
                  <input
                    type="checkbox"
                    checked={values.employerPfIncluded}
                    onChange={(e) => update("employerPfIncluded", e.target.checked)}
                    className="size-4 accent-cyan-400"
                  />
                  Employer PF is included in CTC
                </label>
                <label className="flex cursor-pointer items-center gap-3 text-sm text-violet-100/80">
                  <input
                    type="checkbox"
                    checked={values.gratuityIncluded}
                    onChange={(e) => update("gratuityIncluded", e.target.checked)}
                    className="size-4 accent-cyan-400"
                  />
                  Gratuity is included in CTC
                </label>
              </div>
            </div>

            <div className="mt-7 space-y-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <Receipt size={18} className="text-cyan-300" />
                Income tax settings
              </h3>

              <label className="block space-y-2">
                <span className="text-sm text-violet-100/80">Tax regime</span>
                <select
                  value={values.regime}
                  onChange={(e) => update("regime", e.target.value as CtcInput["regime"])}
                  className="w-full rounded-xl border border-violet-300/20 bg-[#160d2c]/80 px-3 py-3 text-sm text-white outline-none focus:border-cyan-300/60"
                >
                  <option value="new">New tax regime</option>
                  <option value="old">Old tax regime</option>
                </select>
              </label>

              <NumberField
                label="Additional tax deductions (Old regime)"
                field="additionalDeductions"
                suffix="₹ / year"
                step={5000}
              />
              <p className="text-xs text-violet-100/45">
                This deduction is used only under the old tax regime.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setValues(initialValues)}
              className="mt-7 inline-flex items-center gap-2 rounded-xl border border-violet-300/20 px-4 py-2.5 text-sm text-violet-200 transition hover:border-cyan-300/40 hover:bg-violet-400/10"
            >
              <RotateCcw size={15} />
              Reset calculator
            </button>
          </div>

          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-cyan-300/30 bg-[#101a35]/45 p-7 shadow-2xl shadow-cyan-950/20 backdrop-blur-md md:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-300">
                    <IndianRupee size={23} />
                  </div>
                  <p className="text-sm text-cyan-100/65">Estimated monthly in-hand</p>
                </div>
                <p className="mt-5 break-words text-4xl font-black tracking-tight text-white md:text-5xl">
                  {formatINR(result.monthlyTakeHome)}
                </p>
                <p className="mt-3 text-sm text-violet-100/65">
                  Annual take-home: {formatINR(result.annualTakeHome)}
                </p>
                <div className="mt-7">
                  <div className="mb-2 flex justify-between text-xs text-violet-100/65">
                    <span>Take-home from CTC</span>
                    <span>{takeHomePercentage.toFixed(1)}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-black/40">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-cyan-300 transition-all duration-700"
                      style={{ width: `${takeHomePercentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className={glass}>
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <TrendingUp size={20} className="text-cyan-300" />
                Annual salary breakdown
              </h2>
              <div className="mt-4">
                <ResultRow label="Annual CTC" amount={result.annualCtc} highlight />
                <ResultRow label="Cash salary" amount={result.cashSalary} />
                <ResultRow label="Basic salary" amount={result.basic} />
                <ResultRow label="HRA" amount={result.hra} />
                <ResultRow label="Special allowance" amount={result.specialAllowance} />
                <ResultRow label="Employer PF" amount={result.employerPf} />
                <ResultRow label="Gratuity" amount={result.gratuity} />
              </div>
            </div>

            <div className={glass}>
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Receipt size={20} className="text-violet-300" />
                Deductions and taxes
              </h2>
              <div className="mt-4">
                <ResultRow label="Employee PF (annual)" amount={result.employeePf} />
                <ResultRow label="Professional tax" amount={result.annualProfessionalTax} />
                <ResultRow label="Taxable income" amount={result.incomeTax.taxableIncome} />
                <ResultRow label="Income tax before rebate" amount={result.incomeTax.taxBeforeRebate} />
                <ResultRow label="Tax rebate" amount={result.incomeTax.rebate} />
                <ResultRow label="Total income tax" amount={result.incomeTax.totalTax} />
                <ResultRow label="Total deductions" amount={deductionTotal} />
                <ResultRow label="Annual take-home" amount={result.annualTakeHome} highlight />
              </div>
            </div>

            <div className="rounded-3xl border border-violet-300/20 bg-[#160d2c]/30 p-5 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <Sparkles size={19} className="mt-0.5 shrink-0 text-cyan-300" />
                <div>
                  <h3 className="font-semibold text-violet-100">Your salary snapshot</h3>
                  <p className="mt-2 text-sm leading-7 text-violet-100/65">
                    Based on the selected salary structure and tax regime,
                    your estimated monthly take-home is{" "}
                    <span className="font-bold text-cyan-200">
                      {formatINR(result.monthlyTakeHome)}
                    </span>
                    . Review your employer's actual payslip for exact deductions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={glass}>
          <h2 className="mb-5 text-2xl font-bold">Understanding your CTC</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "CTC",
                description: "Cost to Company is the total annual cost an employer incurs for employing you. It may include cash salary and employer contributions.",
              },
              {
                title: "Deductions",
                description: "Employee PF, professional tax and income tax can reduce the amount credited to your bank account.",
              },
              {
                title: "In-hand salary",
                description: "This is the estimated amount you receive after applicable deductions. Actual monthly payslips may vary.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-violet-300/15 bg-black/15 p-5">
                <h3 className="font-bold text-cyan-200">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-violet-100/65">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-2xl border border-violet-300/15 bg-black/20 p-5 text-center text-xs leading-6 text-violet-100/50 backdrop-blur-md">
          RupeeWise provides an estimate based on the assumptions and tax
          calculation rules implemented in this calculator. Actual salary may
          vary with employer salary structure, PF rules, exemptions and
          applicable tax provisions. This is not tax or financial advice.
        </footer>
      </div>
    </main>
  );
}
