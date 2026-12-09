
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeIndianRupee,
  Calculator,
  Check,
  ChevronDown,
  CircleHelp,
  Download,
  FileSpreadsheet,
  Landmark,
  LockKeyhole,
  PiggyBank,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/government-savings-tax-planner"
)({
  component: GovernmentSavingsTaxPlanner,
});

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value || 0));

const number = (value: number) =>
  new Intl.NumberFormat("en-IN").format(Math.round(value || 0));

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

type AgeGroup = "below60" | "senior" | "superSenior";

function calculateSlabTax(income: number, slabs: [number, number][]) {
  let tax = 0;
  let previousLimit = 0;

  for (const [limit, rate] of slabs) {
    if (income <= previousLimit) break;

    const taxableInSlab = Math.min(income, limit) - previousLimit;
    tax += taxableInSlab * rate;
    previousLimit = limit;

    if (income <= limit) break;
  }

  return tax;
}

function calculateNewTax(income: number, resident: boolean) {
  const slabs: [number, number][] = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3],
  ];

  const basicTax = calculateSlabTax(income, slabs);

  let rebate = 0;
  if (resident) {
    if (income <= 1200000) {
      rebate = Math.min(basicTax, 60000);
    } else {
      const excessIncome = income - 1200000;
      rebate = Math.min(basicTax, Math.max(0, basicTax - excessIncome));
    }
  }

  const taxAfterRebate = Math.max(0, basicTax - rebate);
  const cess = taxAfterRebate * 0.04;

  return {
    basicTax,
    rebate,
    taxAfterRebate,
    cess,
    total: taxAfterRebate + cess,
  };
}

function calculateOldTax(
  income: number,
  age: AgeGroup,
  resident: boolean
) {
  let slabs: [number, number][];

  if (age === "superSenior" && resident) {
    slabs = [
      [500000, 0],
      [1000000, 0.2],
      [Infinity, 0.3],
    ];
  } else if (age === "senior" && resident) {
    slabs = [
      [300000, 0],
      [500000, 0.05],
      [1000000, 0.2],
      [Infinity, 0.3],
    ];
  } else {
    slabs = [
      [250000, 0],
      [500000, 0.05],
      [1000000, 0.2],
      [Infinity, 0.3],
    ];
  }

  const basicTax = calculateSlabTax(income, slabs);
  const rebate = resident && income <= 500000
    ? Math.min(basicTax, 12500)
    : 0;

  const taxAfterRebate = Math.max(0, basicTax - rebate);
  const cess = taxAfterRebate * 0.04;

  return {
    basicTax,
    rebate,
    taxAfterRebate,
    cess,
    total: taxAfterRebate + cess,
  };
}

function Field({
  label,
  value,
  onChange,
  hint,
  max,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
  max?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-white/75">
        {label}
      </span>
      <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.045] transition focus-within:border-lime-300/60 focus-within:bg-white/[0.07]">
        <span className="pl-4 text-sm text-lime-300">₹</span>
        <input
          type="number"
          min="0"
          max={max}
          value={value}
          onChange={(event) =>
            onChange(Math.max(0, Number(event.target.value) || 0))
          }
          className="w-full min-w-0 bg-transparent px-3 py-3 text-base font-semibold text-white outline-none"
        />
      </div>
      {hint && (
        <span className="mt-1.5 block text-xs text-white/35">{hint}</span>
      )}
    </label>
  );
}

function TaxCard({
  title,
  value,
  description,
  accent,
  icon: Icon,
}: {
  title: string;
  value: string;
  description: string;
  accent: string;
  icon: React.ElementType;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5">
      <div
        className="absolute -right-8 -top-10 h-28 w-28 rounded-full opacity-10 blur-2xl"
        style={{ background: accent }}
      />
      <div className="relative">
        <div
          className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ background: `${accent}18`, color: accent }}
        >
          <Icon size={20} />
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/45">
          {title}
        </p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-white">
          {value}
        </p>
        <p className="mt-1 text-xs text-white/40">{description}</p>
      </div>
    </div>
  );
}

function GovernmentSavingsTaxPlanner() {
  const [salary, setSalary] = useState(1200000);
  const [otherIncome, setOtherIncome] = useState(0);
  const [deduction80C, setDeduction80C] = useState(100000);
  const [deduction80D, setDeduction80D] = useState(25000);
  const [deductionNps, setDeductionNps] = useState(0);
  const [age, setAge] = useState<AgeGroup>("below60");
  const [resident, setResident] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  const result = useMemo(() => {
    const standardNew = Math.min(salary, 75000);
    const standardOld = Math.min(salary, 50000);

    const eligible80C = Math.min(deduction80C, 150000);
    const eligible80D = Math.min(
      deduction80D,
      age === "below60" ? 25000 : 50000
    );
    const eligibleNps = Math.min(deductionNps, 50000);

    const newIncome = Math.max(
      0,
      salary + otherIncome - standardNew
    );

    const oldIncome = Math.max(
      0,
      salary +
        otherIncome -
        standardOld -
        eligible80C -
        eligible80D -
        eligibleNps
    );

    const newTax = calculateNewTax(newIncome, resident);
    const oldTax = calculateOldTax(oldIncome, age, resident);

    const saving = oldTax.total - newTax.total;
    const better = saving > 0 ? "new" : saving < 0 ? "old" : "equal";

    return {
      standardNew,
      standardOld,
      eligible80C,
      eligible80D,
      eligibleNps,
      newIncome,
      oldIncome,
      newTax,
      oldTax,
      saving: Math.abs(saving),
      better,
    };
  }, [
    salary,
    otherIncome,
    deduction80C,
    deduction80D,
    deductionNps,
    age,
    resident,
  ]);

  const selectedTax =
    result.better === "old" ? result.oldTax.total : result.newTax.total;

  const selectedIncome =
    result.better === "old" ? result.oldIncome : result.newIncome;

  const taxPercentage =
    selectedIncome > 0
      ? Math.min(100, (selectedTax / selectedIncome) * 100)
      : 0;

  const exportReport = () => {
    const rows = [
      ["Government Savings Tax Planner", "Tax Year 2026-27"],
      ["Annual salary income", salary],
      ["Other taxable income", otherIncome],
      ["Age category", age],
      ["Resident individual", resident ? "Yes" : "No"],
      ["80C entered", deduction80C],
      ["80C eligible", result.eligible80C],
      ["80D entered", deduction80D],
      ["80D eligible", result.eligible80D],
      ["NPS entered", deductionNps],
      ["NPS eligible", result.eligibleNps],
      ["New regime taxable income", result.newIncome],
      ["New regime estimated tax", Math.round(result.newTax.total)],
      ["New regime rebate", Math.round(result.newTax.rebate)],
      ["Old regime taxable income", result.oldIncome],
      ["Old regime estimated tax", Math.round(result.oldTax.total)],
      ["Old regime rebate", Math.round(result.oldTax.rebate)],
      ["Lower estimated tax", result.better],
      ["Estimated difference", Math.round(result.saving)],
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "RupeeWise-Government-Savings-Tax-Report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setSalary(1200000);
    setOtherIncome(0);
    setDeduction80C(100000);
    setDeduction80D(25000);
    setDeductionNps(0);
    setAge("below60");
    setResident(true);
  };

  return (
    <main className="rw-tax min-h-screen overflow-hidden bg-[#090d0a] text-white">
      <style>{`
        @keyframes taxFloat {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-13px) rotate(4deg); }
        }
        @keyframes taxPulse {
          0%,100% { opacity:.25; transform:scale(.92); }
          50% { opacity:.7; transform:scale(1.08); }
        }
        @keyframes taxSweep {
          0% { transform:translateX(-120%); }
          100% { transform:translateX(220%); }
        }
        @keyframes taxSpin {
          to { transform:rotate(360deg); }
        }
        @keyframes taxReveal {
          from { opacity:0; transform:translateY(15px); }
          to { opacity:1; transform:translateY(0); }
        }
        .tax-float { animation:taxFloat 6s ease-in-out infinite; }
        .tax-pulse { animation:taxPulse 4s ease-in-out infinite; }
        .tax-reveal { animation:taxReveal .65s ease both; }
        .tax-sweep { animation:taxSweep 5s ease-in-out infinite; }
        .tax-grid {
          background-image:linear-gradient(rgba(190,255,110,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(190,255,110,.045) 1px,transparent 1px);
          background-size:42px 42px;
        }
        .tax-range {
          accent-color:#b8f36b;
        }
        .tax-glow {
          box-shadow:0 0 45px rgba(172,255,91,.09), inset 0 0 35px rgba(172,255,91,.025);
        }
        .tax-glass {
          background:rgba(255,255,255,.025);
          border:1px solid rgba(255,255,255,.09);
          backdrop-filter:blur(16px);
        }
      `}</style>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[650px] overflow-hidden">
        <div className="tax-grid absolute inset-0 opacity-60" />
        <div className="tax-pulse absolute -left-32 -top-40 h-[480px] w-[480px] rounded-full bg-lime-400/10 blur-[120px]" />
        <div className="tax-pulse absolute -right-40 top-20 h-[400px] w-[400px] rounded-full bg-emerald-400/10 blur-[120px]" />
        <div className="tax-float absolute right-[12%] top-32 hidden text-lime-300/15 md:block">
          <BadgeIndianRupee size={100} strokeWidth={0.7} />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/government-savings"
            className="group inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-lime-300"
          >
            <ArrowLeft size={17} className="transition group-hover:-translate-x-1" />
            Government Savings
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[0.07] px-3 py-1.5 text-xs font-semibold tracking-wide text-lime-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-300" />
            </span>
            LIVE TAX ENGINE
          </div>
        </div>

        <section className="relative mb-12 grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div className="tax-reveal">
            <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-lime-300">
              <Sparkles size={14} />
              RupeeWise Intelligence
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Your savings.
              <br />
              <span className="bg-gradient-to-r from-lime-200 via-lime-400 to-emerald-400 bg-clip-text text-transparent">
                Smarter tax decisions.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/50">
              Understand how government savings schemes affect your taxes.
              Compare tax regimes, explore eligible deductions and see your
              estimated tax position update instantly.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/60">
                <ShieldCheck size={15} className="text-lime-300" />
                Tax Year 2026–27
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/60">
                <Zap size={15} className="text-lime-300" />
                Instant recalculation
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="tax-pulse absolute inset-8 rounded-full bg-lime-300/10 blur-3xl" />
            <div className="tax-glass tax-glow relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-lime-300/10 blur-3xl" />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    Tax overview
                  </p>
                  <p className="mt-1 text-sm text-white/75">
                    Your estimated position
                  </p>
                </div>
                <div className="rounded-xl border border-lime-300/20 bg-lime-300/10 p-3 text-lime-300">
                  <LockKeyhole size={21} />
                </div>
              </div>

              <div className="relative my-8 flex justify-center">
                <svg viewBox="0 0 240 240" className="w-60 max-w-full">
                  <defs>
                    <linearGradient id="taxRing" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#d9ff9a" />
                      <stop offset="55%" stopColor="#a6ed55" />
                      <stop offset="100%" stopColor="#21c77a" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="120"
                    cy="120"
                    r="91"
                    fill="none"
                    stroke="rgba(255,255,255,.07)"
                    strokeWidth="13"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="91"
                    fill="none"
                    stroke="url(#taxRing)"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeDasharray={`${(taxPercentage / 100) * 571.8} 571.8`}
                    transform="rotate(-90 120 120)"
                    className="transition-all duration-700"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="72"
                    fill="rgba(184,243,107,.035)"
                    stroke="rgba(184,243,107,.12)"
                    strokeDasharray="3 7"
                  />
                  <text
                    x="120"
                    y="108"
                    fill="rgba(255,255,255,.5)"
                    textAnchor="middle"
                    fontSize="11"
                    letterSpacing="2"
                  >
                    TAX RATE
                  </text>
                  <text
                    x="120"
                    y="140"
                    fill="#d9ff9a"
                    textAnchor="middle"
                    fontSize="31"
                    fontWeight="800"
                  >
                    {taxPercentage.toFixed(1)}%
                  </text>
                </svg>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="mt-16 h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_20px_5px_rgba(184,243,107,.4)]" />
                </div>
              </div>

              <div className="relative grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-white/40">
                    Estimated tax
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {money(selectedTax)}
                  </p>
                </div>
                <div className="rounded-xl border border-lime-300/15 bg-lime-300/[0.06] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-lime-200/60">
                    Better estimate
                  </p>
                  <p className="mt-1 text-lg font-bold text-lime-200">
                    {result.better === "equal"
                      ? "Both equal"
                      : result.better === "new"
                        ? "New regime"
                        : "Old regime"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
                01 / Your numbers
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Build your tax profile
              </h2>
              <p className="mt-2 text-sm text-white/40">
                Change any value to update your tax comparison live.
              </p>
            </div>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/60 transition hover:border-lime-300/30 hover:text-lime-200"
            >
              <RefreshCw size={14} />
              Reset values
            </button>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
            <div className="tax-glass rounded-2xl p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-lime-300/10 p-3 text-lime-300">
                  <Wallet size={21} />
                </div>
                <div>
                  <h3 className="font-bold">Income details</h3>
                  <p className="text-xs text-white/40">
                    Annual amounts in Indian rupees
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Annual salary income"
                  value={salary}
                  onChange={setSalary}
                  hint="Before standard deduction"
                />
                <Field
                  label="Other taxable income"
                  value={otherIncome}
                  onChange={setOtherIncome}
                  hint="Include taxable interest and other income"
                />
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-sm font-semibold text-white/75">
                  Age category
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "below60", label: "Below 60" },
                    { value: "senior", label: "60–79 years" },
                    { value: "superSenior", label: "80+ years" },
                  ].map((item) => (
                    <button
                      key={item.value}
                      onClick={() => setAge(item.value as AgeGroup)}
                      className={`rounded-xl border px-2 py-3 text-xs font-semibold transition ${
                        age === item.value
                          ? "border-lime-300/60 bg-lime-300/10 text-lime-200"
                          : "border-white/10 bg-white/[0.025] text-white/45 hover:border-white/20"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
                <span>
                  <span className="block text-sm font-semibold text-white/80">
                    Resident individual
                  </span>
                  <span className="mt-1 block text-xs text-white/35">
                    Used for the eligible tax rebate calculation
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={resident}
                  onChange={(event) => setResident(event.target.checked)}
                  className="tax-range h-5 w-5"
                />
              </label>
            </div>

            <div className="tax-glass rounded-2xl p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-emerald-300/10 p-3 text-emerald-300">
                  <PiggyBank size={21} />
                </div>
                <div>
                  <h3 className="font-bold">Your deductions</h3>
                  <p className="text-xs text-white/40">
                    Enter eligible old-regime deductions
                  </p>
                </div>
              </div>

              <div className="grid gap-5">
                <Field
                  label="80C eligible investments"
                  value={deduction80C}
                  onChange={setDeduction80C}
                  max={150000}
                  hint="Maximum eligible deduction ₹1,50,000"
                />
                <Field
                  label="80D health insurance"
                  value={deduction80D}
                  onChange={setDeduction80D}
                  hint={`Eligible limit: ${age === "below60" ? "₹25,000" : "₹50,000"} (subject to conditions)`}
                />
                <Field
                  label="Additional NPS contribution"
                  value={deductionNps}
                  onChange={setDeductionNps}
                  max={50000}
                  hint="Additional eligible contribution limit ₹50,000"
                />
              </div>

              <div className="mt-5 rounded-xl border border-lime-300/10 bg-lime-300/[0.045] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/45">Total eligible deductions</span>
                  <span className="font-bold text-lime-200">
                    {money(
                      result.eligible80C +
                        result.eligible80D +
                        result.eligibleNps
                    )}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-5 text-white/35">
                  Limits and eligibility conditions apply. These deductions
                  are not included in the new-regime estimate.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
              02 / Regime comparison
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Two regimes. One smarter decision.
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className={`relative overflow-hidden rounded-2xl border p-6 transition ${
              result.better === "new"
                ? "border-lime-300/45 bg-lime-300/[0.055] tax-glow"
                : "border-white/10 bg-white/[0.025]"
            }`}>
              {result.better === "new" && (
                <div className="absolute right-5 top-5 rounded-full bg-lime-300 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#14200b]">
                  Lower estimate
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-lime-300/10 p-3 text-lime-300">
                  <Zap size={21} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40">
                    Default regime
                  </p>
                  <h3 className="text-xl font-bold">New tax regime</h3>
                </div>
              </div>

              <p className="mt-6 text-xs text-white/40">Estimated tax payable</p>
              <p className="mt-1 text-4xl font-black tracking-tight text-lime-200">
                {money(result.newTax.total)}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Taxable income</span>
                  <span className="font-semibold">{money(result.newIncome)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Standard deduction</span>
                  <span className="font-semibold">{money(result.standardNew)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Eligible rebate</span>
                  <span className="font-semibold text-lime-200">
                    − {money(result.newTax.rebate)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Health & education cess</span>
                  <span className="font-semibold">{money(result.newTax.cess)}</span>
                </div>
              </div>
              <div className="mt-5 rounded-xl bg-black/20 p-3 text-xs leading-5 text-white/45">
                Most Chapter VI-A deductions are not available under this
                regime. Eligible standard deduction is included.
              </div>
            </div>

            <div className={`relative overflow-hidden rounded-2xl border p-6 transition ${
              result.better === "old"
                ? "border-emerald-300/45 bg-emerald-300/[0.055]"
                : "border-white/10 bg-white/[0.025]"
            }`}>
              {result.better === "old" && (
                <div className="absolute right-5 top-5 rounded-full bg-emerald-300 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#092016]">
                  Lower estimate
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-300/10 p-3 text-emerald-300">
                  <Landmark size={21} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40">
                    Deduction-focused
                  </p>
                  <h3 className="text-xl font-bold">Old tax regime</h3>
                </div>
              </div>

              <p className="mt-6 text-xs text-white/40">Estimated tax payable</p>
              <p className="mt-1 text-4xl font-black tracking-tight text-emerald-200">
                {money(result.oldTax.total)}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Taxable income</span>
                  <span className="font-semibold">{money(result.oldIncome)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Standard deduction</span>
                  <span className="font-semibold">{money(result.standardOld)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Eligible deductions</span>
                  <span className="font-semibold text-emerald-200">
                    − {money(
                      result.eligible80C +
                        result.eligible80D +
                        result.eligibleNps
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Eligible rebate</span>
                  <span className="font-semibold text-emerald-200">
                    − {money(result.oldTax.rebate)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/45">Health & education cess</span>
                  <span className="font-semibold">{money(result.oldTax.cess)}</span>
                </div>
              </div>
              <div className="mt-5 rounded-xl bg-black/20 p-3 text-xs leading-5 text-white/45">
                Eligible deductions can reduce taxable income. Actual
                eligibility depends on the applicable conditions.
              </div>
            </div>
          </div>

          <div className="tax-glass mt-5 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Estimated difference
                </p>
                <p className="mt-2 text-3xl font-black text-lime-200">
                  {money(result.saving)}
                </p>
                <p className="mt-1 text-xs text-white/40">
                  {result.better === "equal"
                    ? "Both regimes produce the same estimated tax."
                    : `Estimated lower tax under the ${result.better} regime.`}
                </p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-300/20 bg-lime-300/10 text-lime-300">
                {result.better === "equal" ? (
                  <Calculator size={25} />
                ) : (
                  <TrendingDown size={26} />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
              03 / Government savings
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Know how your schemes are taxed
            </h2>
            <p className="mt-2 text-sm text-white/40">
              A quick guide to common government-backed savings products.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "PPF",
                tag: "EEE treatment",
                color: "#a7ed72",
                status: "Generally tax-exempt",
                detail:
                  "Eligible contributions may qualify under 80C in the old regime. Interest and qualifying maturity proceeds are generally exempt.",
              },
              {
                name: "Sukanya Samriddhi",
                tag: "EEE treatment",
                color: "#f0c77b",
                status: "Generally tax-exempt",
                detail:
                  "Eligible deposits may qualify under 80C in the old regime. Interest and qualifying withdrawals are generally exempt.",
              },
              {
                name: "NSC",
                tag: "Taxable interest",
                color: "#9cbbff",
                status: "Interest generally taxable",
                detail:
                  "Eligible purchase may qualify under 80C in the old regime. Accrued interest is generally taxable; reinvested interest may qualify subject to conditions.",
              },
              {
                name: "SCSS",
                tag: "Interest income",
                color: "#ffbd83",
                status: "Interest generally taxable",
                detail:
                  "Interest is generally taxable. The deposit itself does not qualify for 80C merely because it is in SCSS.",
              },
              {
                name: "Post Office MIS",
                tag: "Interest income",
                color: "#d5a7ff",
                status: "Interest generally taxable",
                detail:
                  "Monthly interest is generally taxable under income from other sources. The deposit does not qualify for 80C.",
              },
              {
                name: "5-Year Time Deposit",
                tag: "Eligible deposit",
                color: "#75dfce",
                status: "Conditional 80C benefit",
                detail:
                  "A qualifying 5-year Post Office Time Deposit may be eligible for 80C under the old regime. Interest is generally taxable.",
              },
            ].map((scheme) => (
              <div
                key={scheme.name}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-lime-300/25 hover:bg-white/[0.045]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      background: scheme.color,
                      boxShadow: `0 0 15px ${scheme.color}80`,
                    }}
                  />
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/45">
                    {scheme.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold">{scheme.name}</h3>
                <p className="mt-2 text-sm font-semibold" style={{ color: scheme.color }}>
                  {scheme.status}
                </p>
                <p className="mt-3 text-xs leading-6 text-white/45">
                  {scheme.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-left transition hover:border-lime-300/25"
          >
            <span className="flex items-center gap-3">
              <span className="rounded-xl bg-lime-300/10 p-3 text-lime-300">
                <CircleHelp size={20} />
              </span>
              <span>
                <span className="block font-bold">How this calculator works</span>
                <span className="mt-1 block text-xs text-white/40">
                  Calculation assumptions and important limitations
                </span>
              </span>
            </span>
            <ChevronDown
              size={20}
              className={`text-white/45 transition ${showDetails ? "rotate-180" : ""}`}
            />
          </button>

          {showDetails && (
            <div className="tax-reveal mt-3 rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-sm leading-7 text-white/55">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  This estimate uses the general slab rates for Tax Year
                  2026–27 and assumes ordinary income, not special-rate income.
                </li>
                <li>
                  New regime standard deduction is modelled at ₹75,000 and old
                  regime standard deduction at ₹50,000 for salary income.
                </li>
                <li>
                  The new-regime resident rebate is modelled up to ₹12 lakh,
                  including simplified marginal relief just above that limit.
                </li>
                <li>
                  Old-regime resident rebate is modelled up to ₹5 lakh,
                  subject to a maximum rebate of ₹12,500.
                </li>
                <li>
                  80C, 80D and additional NPS deduction inputs are capped at
                  simplified limits. Detailed eligibility and payment
                  conditions are not individually verified.
                </li>
                <li>
                  Surcharge, capital gains, lottery income, special-rate
                  income, house-property adjustments, business income,
                  exemptions and other tax credits are not included.
                </li>
                <li>
                  Scheme tax treatment can depend on the account holder,
                  investment date, withdrawal conditions and applicable law.
                  Enter taxable interest in the other-income field.
                </li>
              </ul>
            </div>
          )}
        </section>

        <section className="relative overflow-hidden rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-300/[0.09] via-emerald-300/[0.035] to-transparent p-6 sm:p-9">
          <div className="tax-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-lime-200/[0.06] to-transparent" />
          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-lime-300">
                <FileSpreadsheet size={16} />
                Your tax report
              </div>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                Keep your numbers organised.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/45">
                Export your current inputs and estimated regime comparison
                into a CSV report.
              </p>
            </div>
            <button
              onClick={exportReport}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-lime-300 px-5 py-3.5 text-sm font-black text-[#12200b] transition hover:bg-lime-200 hover:shadow-[0_0_30px_rgba(184,243,107,.2)]"
            >
              <Download size={17} />
              Export report
              <ArrowUpRight size={16} />
            </button>
          </div>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-6">
          <div className="flex flex-col justify-between gap-4 text-xs text-white/35 sm:flex-row sm:items-center">
            <p>RupeeWise · Government Savings Tax Planner</p>
            <a
              href="https://www.incometax.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-lime-300/75 transition hover:text-lime-200"
            >
              Official Income Tax Portal
              <ArrowUpRight size={13} />
            </a>
          </div>
          <p className="mt-4 max-w-4xl text-[11px] leading-5 text-white/30">
            This calculator provides an educational estimate, not tax advice
            or a tax filing computation. Verify current law, eligibility,
            exemptions and your complete income details with the official
            Income Tax Department or a qualified tax professional before
            making a tax decision.
          </p>
        </footer>
      </div>
    </main>
  );
}
