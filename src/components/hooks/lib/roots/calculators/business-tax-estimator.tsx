
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  Banknote,
  Calculator,
  CheckCircle2,
  Coins,
  Download,
  Landmark,
  Percent,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/business-tax-estimator")({
  component: BusinessTaxEstimator,
});

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const numberValue = (value: string) =>
  Math.max(0, Number(value) || 0);

// Simplified new-regime slab calculation for an individual proprietor.
// Special-rate income, surcharge and marginal relief are not included.
function calculateNewRegimeTax(income: number) {
  const slabs = [
    { limit: 400000, rate: 0 },
    { limit: 800000, rate: 0.05 },
    { limit: 1200000, rate: 0.1 },
    { limit: 1600000, rate: 0.15 },
    { limit: 2000000, rate: 0.2 },
    { limit: 2400000, rate: 0.25 },
    { limit: Infinity, rate: 0.3 },
  ];

  let tax = 0;
  let previous = 0;

  for (const slab of slabs) {
    const taxableInSlab = Math.max(
      0,
      Math.min(income, slab.limit) - previous,
    );
    tax += taxableInSlab * slab.rate;
    previous = slab.limit;
    if (income <= slab.limit) break;
  }

  // Simplified resident-individual rebate illustration.
  const rebate = income <= 1200000 ? Math.min(tax, 60000) : 0;
  const taxAfterRebate = Math.max(0, tax - rebate);
  const cess = taxAfterRebate * 0.04;

  return {
    baseTax: tax,
    rebate,
    taxAfterRebate,
    cess,
    total: taxAfterRebate + cess,
  };
}

function BusinessTaxEstimator() {
  const [revenue, setRevenue] = useState("3000000");
  const [expenses, setExpenses] = useState("1200000");
  const [otherIncome, setOtherIncome] = useState("0");
  const [deductions, setDeductions] = useState("0");
  const [taxPaid, setTaxPaid] = useState("0");
  const [businessType, setBusinessType] = useState("Individual proprietor");

  const result = useMemo(() => {
    const annualRevenue = numberValue(revenue);
    const annualExpenses = numberValue(expenses);
    const other = numberValue(otherIncome);
    const deduction = numberValue(deductions);
    const paid = numberValue(taxPaid);

    const profit = annualRevenue - annualExpenses;
    const grossIncome = Math.max(0, profit) + other;
    const taxableIncome = Math.max(0, grossIncome - deduction);
    const tax = calculateNewRegimeTax(taxableIncome);
    const balance = Math.max(0, tax.total - paid);
    const refundEstimate = Math.max(0, paid - tax.total);
    const effectiveRate =
      taxableIncome > 0 ? (tax.total / taxableIncome) * 100 : 0;
    const profitMargin =
      annualRevenue > 0 ? (profit / annualRevenue) * 100 : 0;

    return {
      annualRevenue,
      annualExpenses,
      other,
      deduction,
      paid,
      profit,
      grossIncome,
      taxableIncome,
      tax,
      balance,
      refundEstimate,
      effectiveRate,
      profitMargin,
    };
  }, [revenue, expenses, otherIncome, deductions, taxPaid]);

  const reset = () => {
    setRevenue("3000000");
    setExpenses("1200000");
    setOtherIncome("0");
    setDeductions("0");
    setTaxPaid("0");
    setBusinessType("Individual proprietor");
  };

  const exportCSV = () => {
    const rows = [
      ["RupeeWise Business Tax Estimate", "Amount"],
      ["Business type", businessType],
      ["Annual revenue", result.annualRevenue],
      ["Business expenses", result.annualExpenses],
      ["Business profit", result.profit],
      ["Other income", result.other],
      ["Deductions entered", result.deduction],
      ["Estimated taxable income", result.taxableIncome],
      ["Tax before rebate", result.tax.baseTax],
      ["Estimated rebate", result.tax.rebate],
      ["Health and education cess", result.tax.cess],
      ["Estimated total tax", result.tax.total],
      ["Tax already paid", result.paid],
      ["Estimated balance", result.balance],
      ["Effective tax rate (%)", result.effectiveRate.toFixed(2)],
    ];
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rupeewise-business-tax-estimate.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const taxRows = [
    { label: "Up to ₹4 lakh", rate: "0%" },
    { label: "₹4L – ₹8 lakh", rate: "5%" },
    { label: "₹8L – ₹12 lakh", rate: "10%" },
    { label: "₹12L – ₹16 lakh", rate: "15%" },
    { label: "₹16L – ₹20 lakh", rate: "20%" },
    { label: "₹20L – ₹24 lakh", rate: "25%" },
    { label: "Above ₹24 lakh", rate: "30%" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07110e] text-white">
      <style>{`
        @keyframes bt-flow {
          from { stroke-dashoffset: 800; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes bt-coin {
          0% { transform: translateY(30px) rotateY(0deg); opacity: 0; }
          20% { opacity: .8; }
          80% { opacity: .8; }
          100% { transform: translateY(-170px) rotateY(360deg); opacity: 0; }
        }
        @keyframes bt-pulse {
          0%,100% { opacity: .35; transform: scale(.95); }
          50% { opacity: .9; transform: scale(1.08); }
        }
        @keyframes bt-scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(500%); }
        }
        @keyframes bt-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bt-stream {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        .bt-glass {
          background: linear-gradient(140deg,rgba(255,255,255,.075),rgba(255,255,255,.018));
          border: 1px solid rgba(255,255,255,.1);
          backdrop-filter: blur(22px);
          box-shadow: 0 18px 60px rgba(0,0,0,.24);
        }
        .bt-grid {
          background-image: linear-gradient(rgba(52,211,153,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(52,211,153,.055) 1px,transparent 1px);
          background-size: 42px 42px;
        }
        .bt-coin { animation: bt-coin 7s ease-in infinite; }
        .bt-pulse { animation: bt-pulse 3s ease-in-out infinite; }
        .bt-scan { animation: bt-scan 8s linear infinite; }
        .bt-orbit { animation: bt-orbit 18s linear infinite; }
        .bt-flow { stroke-dasharray: 12 10; animation: bt-stream 4s linear infinite; }
      `}</style>

      <div className="bt-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-emerald-500/15 blur-[130px] bt-pulse" />
      <div className="pointer-events-none absolute -right-40 top-96 h-[480px] w-[480px] rounded-full bg-yellow-500/10 blur-[140px] bt-pulse" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[12, 27, 44, 61, 78, 91].map((left, index) => (
          <div
            key={left}
            className="bt-coin absolute bottom-0 text-emerald-300/20"
            style={{
              left: `${left}%`,
              animationDelay: `${index * 1.1}s`,
              fontSize: `${18 + (index % 3) * 9}px`,
            }}
          >
            ₹
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden opacity-30">
        <div className="bt-scan h-20 bg-gradient-to-b from-transparent via-emerald-300/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-7 lg:px-10">
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 transition hover:border-emerald-300/40 hover:text-white"
          >
            <ArrowLeft size={16} /> Business & GST
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-2 text-xs font-semibold tracking-wider text-emerald-200">
            <span className="bt-pulse h-2 w-2 rounded-full bg-emerald-300" />
            TAX ESTIMATION ENGINE
          </div>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-[32px] border border-emerald-300/15 bg-gradient-to-br from-[#10291f]/95 via-[#101c19]/95 to-[#171a13]/95 p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-12 -top-16 h-80 w-80 rounded-full border border-emerald-300/10 bt-orbit">
            <div className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-yellow-300 shadow-[0_0_25px_#facc15]" />
          </div>
          <div className="pointer-events-none absolute right-16 top-10 hidden h-64 w-64 items-center justify-center rounded-full border border-emerald-200/10 sm:flex">
            <div className="absolute inset-5 rounded-full border border-dashed border-emerald-300/20" />
            <div className="bt-pulse flex h-32 w-32 items-center justify-center rounded-full border border-yellow-300/30 bg-yellow-300/5 text-5xl font-black text-yellow-200 shadow-[0_0_70px_rgba(250,204,21,.12)]">
              ₹
            </div>
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-medium text-emerald-200">
              <Sparkles size={14} /> RUPEEWISE TAX STUDIO
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
              Business <span className="bg-gradient-to-r from-emerald-200 via-yellow-200 to-lime-300 bg-clip-text text-transparent">Tax Estimator</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Estimate your business profit, taxable income and potential income-tax liability with an interactive Indian tax planning dashboard.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <div className="bt-glass rounded-2xl px-4 py-3">
                <div className="text-[10px] uppercase tracking-[.2em] text-white/40">Calculation</div>
                <div className="mt-1 flex items-center gap-2 text-sm font-bold text-emerald-200"><Calculator size={16} /> Income tax</div>
              </div>
              <div className="bt-glass rounded-2xl px-4 py-3">
                <div className="text-[10px] uppercase tracking-[.2em] text-white/40">Tax model</div>
                <div className="mt-1 flex items-center gap-2 text-sm font-bold text-yellow-200"><ShieldCheck size={16} /> New regime</div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <section className="bt-glass rounded-[28px] p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold tracking-[.2em] text-emerald-300">BUSINESS INPUTS</div>
                <h2 className="mt-2 text-2xl font-bold">Enter your numbers</h2>
              </div>
              <div className="bt-pulse rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-3 text-emerald-200">
                <Landmark size={23} />
              </div>
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Business structure</span>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#101c18] px-3 py-3 text-sm outline-none focus:border-emerald-300/60"
                >
                  <option>Individual proprietor</option>
                  <option>Freelancer / Professional</option>
                  <option>Partnership / LLP</option>
                  <option>Private Limited Company</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Annual business revenue (₹)</span>
                <div className="flex items-center rounded-xl border border-white/10 bg-black/25 px-3 focus-within:border-emerald-300/60">
                  <Banknote size={17} className="text-emerald-300" />
                  <input type="number" min="0" value={revenue} onChange={(e) => setRevenue(e.target.value)} className="w-full bg-transparent px-3 py-3 text-lg font-semibold outline-none" />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Annual business expenses (₹)</span>
                <div className="flex items-center rounded-xl border border-white/10 bg-black/25 px-3 focus-within:border-emerald-300/60">
                  <TrendingDown size={17} className="text-emerald-300" />
                  <input type="number" min="0" value={expenses} onChange={(e) => setExpenses(e.target.value)} className="w-full bg-transparent px-3 py-3 text-lg font-semibold outline-none" />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Other annual income (₹)</span>
                <input type="number" min="0" value={otherIncome} onChange={(e) => setOtherIncome(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-sm outline-none focus:border-emerald-300/60" />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Eligible deductions entered manually (₹)</span>
                <input type="number" min="0" value={deductions} onChange={(e) => setDeductions(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-sm outline-none focus:border-emerald-300/60" />
                <span className="mt-1 block text-xs text-white/35">Enter only deductions permitted under the applicable regime.</span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Advance tax / TDS already paid (₹)</span>
                <input type="number" min="0" value={taxPaid} onChange={(e) => setTaxPaid(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-sm outline-none focus:border-emerald-300/60" />
              </label>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button onClick={reset} className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/70 transition hover:bg-white/10">
                <RefreshCw size={15} /> Reset
              </button>
              <button onClick={exportCSV} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-500 px-4 py-3 text-sm font-bold text-[#07110e] shadow-lg shadow-emerald-950/30 transition hover:brightness-110">
                <Download size={15} /> Export CSV
              </button>
            </div>
          </section>

          <section className="space-y-5">
            <div className="bt-glass relative overflow-hidden rounded-[28px] p-5 sm:p-7">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold tracking-[.2em] text-white/40">ESTIMATED TOTAL TAX</div>
                  <div className="mt-3 break-words text-4xl font-black tracking-tight text-emerald-200 sm:text-5xl">
                    {money(result.tax.total)}
                  </div>
                  <div className="mt-2 text-sm text-white/50">Illustrative new-regime calculation</div>
                </div>
                <div className="bt-pulse rounded-2xl border border-yellow-300/20 bg-yellow-300/10 p-4 text-yellow-200">
                  <Coins size={30} />
                </div>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/40">Taxable income</div>
                  <div className="mt-2 break-words text-lg font-bold text-white">{money(result.taxableIncome)}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/40">Effective tax rate</div>
                  <div className="mt-2 text-lg font-bold text-emerald-200">{result.effectiveRate.toFixed(2)}%</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Business profit", value: money(result.profit), icon: Wallet },
                { label: "Profit margin", value: `${result.profitMargin.toFixed(2)}%`, icon: Activity },
                { label: "Tax already paid", value: money(result.paid), icon: CheckCircle2 },
                { label: "Estimated balance", value: money(result.balance), icon: Percent },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="bt-glass rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/30">
                    <Icon size={18} className="text-emerald-300" />
                    <div className="mt-3 text-xs text-white/40">{item.label}</div>
                    <div className="mt-1 break-words text-lg font-bold">{item.value}</div>
                  </div>
                );
              })}
            </div>

            <div className="bt-glass rounded-[28px] p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="text-xs tracking-[.2em] text-emerald-300">TAX BREAKDOWN</div>
                  <h3 className="mt-1 text-lg font-bold">Estimated liability</h3>
                </div>
                <Activity className="text-emerald-300" />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/55">Tax before rebate</span>
                  <strong>{money(result.tax.baseTax)}</strong>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/55">Estimated rebate</span>
                  <strong className="text-emerald-300">− {money(result.tax.rebate)}</strong>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/55">Tax after rebate</span>
                  <strong>{money(result.tax.taxAfterRebate)}</strong>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/55">Health & education cess (4%)</span>
                  <strong>{money(result.tax.cess)}</strong>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold">Estimated total</span>
                    <strong className="text-xl text-yellow-200">{money(result.tax.total)}</strong>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-300/10 bg-emerald-300/[0.05] p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-200">
                  <Zap size={16} /> Tax payment position
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-yellow-300 transition-all duration-700"
                    style={{
                      width: `${result.tax.total > 0 ? Math.min(100, (result.paid / result.tax.total) * 100) : 0}%`,
                    }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-white/40">
                  <span>Paid: {money(result.paid)}</span>
                  <span>Tax: {money(result.tax.total)}</span>
                </div>
                {result.refundEstimate > 0 && (
                  <p className="mt-3 text-sm text-emerald-200">
                    Paid amount exceeds this estimate by {money(result.refundEstimate)}. Actual refund eligibility depends on your final return.
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>

        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="bt-glass rounded-[28px] p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-300/10 p-3 text-emerald-200"><Landmark size={22} /></div>
              <div>
                <div className="text-xs tracking-[.18em] text-emerald-300">NEW REGIME REFERENCE</div>
                <h3 className="text-xl font-bold">Illustrative slab rates</h3>
              </div>
            </div>
            <div className="space-y-2">
              {taxRows.map((row, index) => (
                <div key={row.label} className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/20 px-4 py-3">
                  <span className="text-sm text-white/60">{row.label}</span>
                  <span className={`font-bold ${index === 6 ? "text-yellow-200" : "text-emerald-200"}`}>{row.rate}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-white/35">
              Slabs shown are the new-regime individual rates for Tax Year 2026–27. Rebate eligibility and other provisions depend on taxpayer status and income composition.
            </p>
          </div>

          <div className="bt-glass rounded-[28px] p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-yellow-300/10 p-3 text-yellow-200"><ShieldCheck size={22} /></div>
              <div>
                <div className="text-xs tracking-[.18em] text-yellow-200">IMPORTANT NOTES</div>
                <h3 className="text-xl font-bold">Know the limitations</h3>
              </div>
            </div>
            <div className="space-y-4 text-sm leading-6 text-white/55">
              <p>• This simplified calculator estimates tax for an individual proprietor using the new-regime slab structure.</p>
              <p>• Partnership firms, LLPs and companies have different tax rules. Selecting their structure does not switch the calculation to entity-specific rates.</p>
              <p>• Surcharge, marginal relief, special-rate income, depreciation adjustments and presumptive taxation are not modelled.</p>
              <p>• Deductions must be checked for eligibility under the applicable tax regime before entering them.</p>
              <p>• Actual tax depends on the applicable law, taxpayer status, income sources and return details.</p>
            </div>
            <a
              href="https://www.incometax.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-300/15"
            >
              Official Income Tax Portal <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="max-w-2xl text-xs leading-6 text-white/35">
            RupeeWise provides an educational estimate, not tax, legal or accounting advice. Verify your tax liability with a qualified tax professional before filing or paying.
          </p>
          <Link to="/calculators/business-gst" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-400 px-5 py-3 text-sm font-bold text-[#07110e] transition hover:brightness-110">
            Business & GST Home <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
