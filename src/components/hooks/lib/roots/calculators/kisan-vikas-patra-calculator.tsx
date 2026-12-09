
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowUpRight, Banknote, Building2, CheckCircle2,
  Coins, Download, ExternalLink, Landmark, Leaf, LockKeyhole,
  ShieldCheck, Sparkles, TrendingUp, Wallet, ChartNoAxesCombined,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/kisan-vikas-patra-calculator"
)({
  component: KisanVikasPatraCalculator,
});

const RATE = 7.5;
const MATURITY_MONTHS = 115;

const money = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

const banks = [
  { name: "State Bank of India", short: "SBI", url: "https://sbi.co.in/", color: "#8bd5bd" },
  { name: "Punjab National Bank", short: "PNB", url: "https://www.pnbindia.in/", color: "#ffc77d" },
  { name: "Bank of Baroda", short: "BOB", url: "https://www.bankofbaroda.in/", color: "#ff9d75" },
  { name: "Canara Bank", short: "CANARA", url: "https://canarabank.com/", color: "#a9d9ff" },
  { name: "Indian Bank", short: "INDIAN", url: "https://indianbank.bank.in/", color: "#d2b2ff" },
];

function KisanVikasPatraCalculator() {
  const [investment, setInvestment] = useState(100000);
  const [rate, setRate] = useState(RATE);
  const valid = investment >= 1000 && investment <= 100000000;

  const result = useMemo(() => {
    const checkpoints = Array.from({ length: 9 }, (_, index) => {
      const year = index + 1;
      const value = investment * Math.pow(1 + rate / 100, year);
      return {
        label: `Year ${year}`,
        months: year * 12,
        value,
        interest: value - investment,
      };
    });

    checkpoints.push({
      label: "Maturity",
      months: MATURITY_MONTHS,
      value: investment * 2,
      interest: investment,
    });

    return {
      maturity: investment * 2,
      interest: investment,
      checkpoints,
    };
  }, [investment, rate]);

  const downloadCSV = () => {
    const rows = [
      ["Period", "Months", "Estimated Value", "Interest"],
      ...result.checkpoints.map((item) => [
        item.label,
        item.months,
        Math.round(item.value),
        Math.round(item.interest),
      ]),
    ];
    const blob = new Blob(
      [rows.map((row) => row.join(",")).join("\n")],
      { type: "text/csv;charset=utf-8;" }
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "RupeeWise-KVP-Projection.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071b17] text-white">
      <style>{`
        @keyframes kvp-float {
          0%,100% { transform:translateY(0) rotate(0deg); }
          50% { transform:translateY(-17px) rotate(4deg); }
        }
        @keyframes kvp-glow {
          0%,100% { opacity:.2; }
          50% { opacity:.6; }
        }
        @keyframes kvp-enter {
          from { opacity:0; transform:translateY(22px); }
          to { opacity:1; transform:translateY(0); }
        }
        .kvp-float { animation:kvp-float 7s ease-in-out infinite; }
        .kvp-glow { animation:kvp-glow 6s ease-in-out infinite; }
        .kvp-enter { animation:kvp-enter .8s ease both; }
        .kvp-glass {
          background:rgba(255,255,255,.045);
          border:1px solid rgba(174,210,160,.16);
          backdrop-filter:blur(18px);
        }
        .kvp-input {
          width:100%; border:1px solid rgba(174,210,160,.2);
          background:rgba(255,255,255,.055); color:white;
          border-radius:15px; padding:15px 17px; outline:none;
          transition:.25s;
        }
        .kvp-input:focus {
          border-color:#c9a16a;
          box-shadow:0 0 0 3px rgba(201,161,106,.12);
        }
        .kvp-range { width:100%; accent-color:#d2a46a; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="kvp-glow absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-emerald-500/20 blur-[130px]" />
        <div className="kvp-glow absolute -left-40 top-[45%] h-[450px] w-[450px] rounded-full bg-orange-500/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[.035]" style={{
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }} />
        <Leaf className="kvp-float absolute right-[15%] top-[18%] text-emerald-200/20" size={36} />
        <Coins className="kvp-float absolute left-[8%] top-[58%] text-orange-200/20" size={30} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Link
          to="/calculators/government-savings"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-sm text-slate-300 transition hover:border-orange-300/50 hover:text-orange-200"
        >
          <ArrowLeft size={16} /> Government Savings
        </Link>

        <section className="kvp-enter grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-4 py-2 text-xs font-bold tracking-[.2em] text-emerald-200">
              <Sparkles size={14} /> THE DOUBLE-WEALTH JOURNEY
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
              Plant a seed.
              <span className="block bg-gradient-to-r from-emerald-200 via-lime-200 to-orange-200 bg-clip-text text-transparent">
                Watch it double.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Discover how Kisan Vikas Patra can grow your savings over
              its prescribed maturity period. Estimate your future value
              and explore the scheme details.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="kvp-glass rounded-2xl px-5 py-4">
                <p className="text-xs text-slate-400">Interest rate</p>
                <p className="mt-1 text-2xl font-bold text-emerald-200">7.5%</p>
              </div>
              <div className="kvp-glass rounded-2xl px-5 py-4">
                <p className="text-xs text-slate-400">Maturity period</p>
                <p className="mt-1 text-2xl font-bold text-orange-200">115 months</p>
              </div>
              <div className="kvp-glass rounded-2xl px-5 py-4">
                <p className="text-xs text-slate-400">Growth target</p>
                <p className="mt-1 text-2xl font-bold text-lime-200">2×</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="kvp-float relative overflow-hidden rounded-[32px] border border-emerald-200/20 bg-gradient-to-br from-[#174b38] via-[#12382c] to-[#10291f] p-8 shadow-[0_30px_100px_rgba(0,0,0,.4)]">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-orange-200/15" />
              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-orange-200/15" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-orange-200/20 bg-orange-200/10 p-3 text-orange-200">
                    <Landmark size={28} />
                  </div>
                  <span className="rounded-full border border-emerald-200/20 bg-emerald-200/10 px-3 py-1 text-xs text-emerald-100">
                    Small Savings
                  </span>
                </div>
                <p className="mt-10 text-xs tracking-[.3em] text-emerald-100/60">
                  KISAN VIKAS PATRA
                </p>
                <h2 className="mt-3 text-6xl font-black tracking-tight">
                  KVP<span className="text-orange-300">.</span>
                </h2>
                <div className="my-8 h-px bg-gradient-to-r from-emerald-200/40 via-orange-200/50 to-transparent" />
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-emerald-100/60">Your money's journey</p>
                    <p className="mt-1 text-3xl font-bold text-orange-200">1 → 2</p>
                  </div>
                  <div className="rounded-2xl border border-orange-200/20 bg-orange-200/10 p-4 text-orange-200">
                    <TrendingUp size={30} />
                  </div>
                </div>
                <div className="mt-7 flex items-center gap-2 text-xs text-emerald-100/60">
                  <ShieldCheck size={16} className="text-orange-200" />
                  Government small savings scheme
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl border border-orange-200/20 bg-[#18382a] px-5 py-3 shadow-xl">
              <p className="text-xs text-slate-400">At maturity</p>
              <p className="font-semibold text-orange-200">Investment doubles</p>
            </div>
          </div>
        </section>

        <section className="kvp-enter mt-20 grid gap-7 lg:grid-cols-[.9fr_1.1fr]">
          <div className="kvp-glass rounded-[28px] p-6 sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[.2em] text-emerald-200">
                  BUILD YOUR PROJECTION
                </p>
                <h2 className="mt-2 text-2xl font-bold">Investment details</h2>
              </div>
              <Wallet className="text-orange-200" size={27} />
            </div>

            <label className="mb-3 block text-sm text-slate-300">
              Initial investment amount
            </label>
            <input
              className="kvp-input text-xl font-bold"
              type="number"
              min={1000}
              max={100000000}
              step={100}
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
            />
            <input
              className="kvp-range mt-5"
              type="range"
              aria-label="Investment amount slider"
              min={1000}
              max={1000000}
              step={1000}
              value={Math.min(1000000, Math.max(1000, investment))}
              onChange={(e) => setInvestment(Number(e.target.value))}
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>₹1,000</span>
              <span>₹10 lakh slider limit</span>
            </div>

            {!valid && (
              <p className="mt-3 text-sm text-red-300">
                Enter an investment between ₹1,000 and ₹10 crore.
              </p>
            )}

            <div className="my-8 h-px bg-white/10" />

            <div className="flex items-center justify-between gap-3">
              <label className="text-sm text-slate-300">Illustrative annual rate</label>
              <span className="text-xl font-bold text-emerald-200">{rate.toFixed(2)}%</span>
            </div>
            <input
              className="kvp-range mt-5"
              type="range"
              aria-label="Illustrative annual interest rate"
              min={5}
              max={10}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>5%</span><span>10%</span>
            </div>
            <p className="mt-4 rounded-xl border border-orange-200/15 bg-orange-200/[.05] p-4 text-xs leading-6 text-slate-400">
              The official KVP maturity amount is prescribed by the scheme.
              This rate slider is for an illustrative annual-compounding
              comparison; changing it does not change the official doubling
              promise or prescribed maturity period.
            </p>

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[.025] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Official maturity period</span>
                <span className="font-semibold text-orange-200">9 years 7 months</span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-slate-400">Official maturity multiplier</span>
                <span className="font-semibold text-emerald-200">2×</span>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-[28px] border border-emerald-200/25 bg-gradient-to-br from-[#1b4938] via-[#163b30] to-[#263a25] p-7 sm:p-9">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-300/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-sm font-semibold text-orange-200">
                  <Sparkles size={18} /> ESTIMATED MATURITY VALUE
                </div>
                <p className="mt-8 text-sm text-emerald-100/60">
                  After 115 months
                </p>
                <p className="mt-2 break-all text-4xl font-black tracking-tight sm:text-5xl">
                  {valid ? money(result.maturity) : "—"}
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
                    <p className="text-xs text-emerald-100/60">Invested amount</p>
                    <p className="mt-2 text-lg font-bold">
                      {valid ? money(investment) : "—"}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-orange-200/15 bg-orange-200/[.06] p-4">
                    <p className="text-xs text-emerald-100/60">Estimated gain</p>
                    <p className="mt-2 text-lg font-bold text-orange-200">
                      {valid ? money(result.interest) : "—"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="kvp-glass rounded-[26px] p-6">
              <h3 className="mb-6 flex items-center gap-2 font-bold">
                <ChartNoAxesCombined className="text-emerald-200" size={20} />
                Your money doubles
              </h3>
              <div className="flex items-center gap-3">
                <div className="flex-1 rounded-2xl border border-emerald-200/20 bg-emerald-200/[.07] p-4">
                  <p className="text-xs text-slate-400">Today</p>
                  <p className="mt-2 text-xl font-bold text-emerald-200">
                    {valid ? money(investment) : "—"}
                  </p>
                </div>
                <TrendingUp className="shrink-0 text-orange-200" size={24} />
                <div className="flex-1 rounded-2xl border border-orange-200/20 bg-orange-200/[.07] p-4">
                  <p className="text-xs text-slate-400">At maturity</p>
                  <p className="mt-2 text-xl font-bold text-orange-200">
                    {valid ? money(result.maturity) : "—"}
                  </p>
                </div>
              </div>
              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-emerald-300 to-orange-300" />
              </div>
              <div className="mt-3 flex justify-between text-xs text-slate-500">
                <span>1× principal</span>
                <span>2× maturity value</span>
              </div>
            </div>

            <div className="kvp-glass rounded-[26px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold">Growth checkpoints</h3>
                <button
                  onClick={downloadCSV}
                  disabled={!valid}
                  className="inline-flex items-center gap-2 rounded-xl border border-orange-200/20 bg-orange-200/[.06] px-3 py-2 text-xs font-semibold text-orange-100 hover:bg-orange-200/15 disabled:opacity-40"
                >
                  <Download size={15} /> Export CSV
                </button>
              </div>
              <div className="mt-5 space-y-4">
                {valid && result.checkpoints.filter((_, i) => i % 2 === 0 || i === 9).map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex justify-between gap-3 text-xs">
                      <span className="text-slate-400">{item.label}</span>
                      <span className="font-semibold text-emerald-100">{money(item.value)}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-orange-300 transition-all duration-700"
                        style={{ width: `${Math.min(100, item.value / result.maturity * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-5 text-slate-500">
                Intermediate checkpoints are illustrative annual compounding
                estimates. The final maturity amount follows the prescribed
                KVP doubling value and maturity period.
              </p>
            </div>
          </div>
        </section>

        <section className="kvp-enter mt-16">
          <div className="mb-7">
            <p className="text-xs font-bold tracking-[.2em] text-orange-200">
              BANKING DIRECTORY
            </p>
            <h2 className="mt-2 text-3xl font-bold">Explore official bank portals</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
              Explore these banks for general banking information and services.
              These links do not guarantee KVP availability at every bank.
              Confirm scheme availability before visiting.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {banks.map((bank) => (
              <a
                key={bank.short}
                href={bank.url}
                target="_blank"
                rel="noreferrer"
                className="kvp-glass group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-200/40"
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[.05] text-sm font-black"
                  style={{ color: bank.color }}
                >
                  {bank.short}
                </div>
                <h3 className="text-sm font-semibold">{bank.name}</h3>
                <p className="mt-3 flex items-center gap-2 text-xs text-orange-200">
                  Official website <ExternalLink size={13} />
                </p>
              </a>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-200/15 bg-emerald-200/[.04] p-5">
            <div className="flex items-start gap-3">
              <Landmark className="mt-1 shrink-0 text-emerald-200" size={23} />
              <div>
                <h3 className="font-semibold">Open KVP through India Post</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  India Post is the official channel for KVP. Visit an authorised
                  Post Office to check documents, account opening and current
                  scheme conditions.
                </p>
                <a
                  href="https://www.indiapost.gov.in/banking-services/savings"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-200 hover:text-white"
                >
                  India Post savings schemes <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="kvp-glass mt-12 rounded-[28px] p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Know your KVP scheme</h2>
          <div className="mt-7 grid gap-7 sm:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center gap-2 text-emerald-200">
                <Wallet size={20} />
                <h3 className="font-semibold">Deposit limits</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                Minimum deposit is ₹1,000, generally in multiples of ₹100.
                There is no maximum deposit limit under the scheme rules.
              </p>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-orange-200">
                <TrendingUp size={20} />
                <h3 className="font-semibold">Maturity benefit</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                For deposits made at the current notified terms, the amount
                doubles in 115 months. The applicable maturity period is
                determined by the rules in force on the purchase date.
              </p>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-lime-200">
                <ShieldCheck size={20} />
                <h3 className="font-semibold">Who can invest?</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                Eligible adults, joint account holders and guardians on behalf
                of eligible minors can open accounts subject to scheme rules.
                A minor above 10 years may also open an account in their own name.
              </p>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-cyan-200">
                <LockKeyhole size={20} />
                <h3 className="font-semibold">Premature closure</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                Premature closure is restricted and allowed only in specified
                circumstances, including certain cases after 2 years and
                6 months, as per scheme rules.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-white/10 py-8 text-center text-xs leading-6 text-slate-500">
          <p>
            RupeeWise provides illustrative estimates, not an official KVP
            certificate quotation or investment recommendation.
          </p>
          <p className="mt-2">
            Verify current rates, maturity period, eligibility and premature
            closure rules with India Post before investing.
          </p>
        </footer>
      </div>
    </main>
  );
}

