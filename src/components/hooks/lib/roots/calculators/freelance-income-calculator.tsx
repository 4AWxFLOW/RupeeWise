
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowRight, BriefcaseBusiness, Calculator, CalendarDays,
  CheckCircle2, Clock, Code2, IndianRupee, Laptop, RefreshCw,
  Sparkles, TrendingUp, Wallet, Zap, Receipt, Target, Activity,
  CircleDollarSign, FileText, CreditCard,
} from "lucide-react";

export const Route = createFileRoute("/calculators/freelance-income-calculator")({
  component: FreelanceIncomeCalculator,
});

const money = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);

const number = (n: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(n);

function FreelanceIncomeCalculator() {
  const [mode, setMode] = useState<"hourly" | "daily" | "project">("project");
  const [rate, setRate] = useState("5000");
  const [hours, setHours] = useState("5");
  const [days, setDays] = useState("20");
  const [projects, setProjects] = useState("4");
  const [platformFee, setPlatformFee] = useState("10");
  const [expenses, setExpenses] = useState("5000");
  const [taxReserve, setTaxReserve] = useState("10");
  const [paidPercentage, setPaidPercentage] = useState("75");

  const result = useMemo(() => {
    const r = Math.max(0, Number(rate) || 0);
    const h = Math.max(0, Number(hours) || 0);
    const d = Math.max(0, Number(days) || 0);
    const p = Math.max(0, Number(projects) || 0);
    const fee = Math.min(100, Math.max(0, Number(platformFee) || 0));
    const expense = Math.max(0, Number(expenses) || 0);
    const tax = Math.min(100, Math.max(0, Number(taxReserve) || 0));
    const paid = Math.min(100, Math.max(0, Number(paidPercentage) || 0));

    let gross = 0;
    if (mode === "hourly") gross = r * h * d;
    if (mode === "daily") gross = r * d;
    if (mode === "project") gross = r * p;

    const platformCost = gross * fee / 100;
    const afterFee = gross - platformCost;
    const netBeforeTax = afterFee - expense;
    const reserve = Math.max(0, netBeforeTax) * tax / 100;
    const takeHome = netBeforeTax - reserve;
    const received = gross * paid / 100;
    const pending = gross - received;

    return {
      gross,
      platformCost,
      afterFee,
      expense,
      netBeforeTax,
      reserve,
      takeHome,
      received,
      pending,
      annualGross: gross * 12,
      annualTakeHome: takeHome * 12,
      quarterlyGross: gross * 3,
      effectiveRate: gross > 0 ? takeHome / gross * 100 : 0,
    };
  }, [mode, rate, hours, days, projects, platformFee, expenses, taxReserve, paidPercentage]);

  const reset = () => {
    setMode("project");
    setRate("5000");
    setHours("5");
    setDays("20");
    setProjects("4");
    setPlatformFee("10");
    setExpenses("5000");
    setTaxReserve("10");
    setPaidPercentage("75");
  };

  const modeLabel =
    mode === "hourly" ? "Hourly" : mode === "daily" ? "Daily" : "Project";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#061510] text-white">
      <style>{`
        @keyframes freelancer-grid {
          from { background-position: 0 0; }
          to { background-position: 70px 70px; }
        }
        @keyframes freelancer-float {
          0%,100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-18px) rotate(2deg); }
        }
        @keyframes freelancer-slide {
          from { transform: translateX(110vw); }
          to { transform: translateX(-220px); }
        }
        @keyframes freelancer-progress {
          from { stroke-dashoffset: 400; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes freelancer-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes freelancer-glow {
          0%,100% { opacity: .25; }
          50% { opacity: .75; }
        }
        @keyframes freelancer-scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(700%); }
        }
        @keyframes freelancer-pulse {
          0%,100% { transform: scale(.9); opacity:.65; }
          50% { transform: scale(1.15); opacity:1; }
        }
        @keyframes freelancer-data {
          0% { width: 10%; }
          50% { width: 90%; }
          100% { width: 35%; }
        }
        .freelancer-grid {
          background-image: linear-gradient(rgba(52,211,153,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(52,211,153,.08) 1px,transparent 1px);
          background-size: 35px 35px;
          animation: freelancer-grid 9s linear infinite;
        }
        .freelancer-float { animation: freelancer-float 5s ease-in-out infinite; }
        .freelancer-slide { animation: freelancer-slide 20s linear infinite; }
        .freelancer-orbit { animation: freelancer-orbit 18s linear infinite; }
        .freelancer-glow { animation: freelancer-glow 4s ease-in-out infinite; }
        .freelancer-scan { animation: freelancer-scan 8s linear infinite; }
        .freelancer-pulse { animation: freelancer-pulse 2s ease-in-out infinite; }
        .freelancer-data { animation: freelancer-data 6s ease-in-out infinite; }
        .freelancer-progress { stroke-dasharray:400; animation: freelancer-progress 7s linear infinite; }
      `}</style>

      {/* LIVE FREELANCER WORKSPACE BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#104b38_0%,#09271e_42%,#061510_100%)]" />
        <div className="freelancer-grid absolute inset-0 opacity-60" />

        <div className="freelancer-glow absolute -left-32 top-[15%] h-96 w-96 rounded-full bg-emerald-400/20 blur-[100px]" />
        <div className="freelancer-glow absolute -right-32 top-[45%] h-96 w-96 rounded-full bg-teal-400/20 blur-[110px]" />

        {/* Moving project pipeline */}
        <div className="absolute left-0 right-0 top-[35%] h-24 -rotate-3 border-y border-emerald-300/10 bg-black/15 opacity-50">
          <div className="freelancer-slide absolute left-0 top-3 flex gap-12">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex h-14 w-40 items-center gap-3 rounded-xl border border-emerald-300/25 bg-emerald-300/[0.05] px-3">
                <FileText size={22} className="text-emerald-200" />
                <div>
                  <div className="h-1.5 w-16 rounded bg-emerald-200/40" />
                  <div className="mt-2 h-1 w-10 rounded bg-white/15" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating workspace cards */}
        <div className="freelancer-float absolute left-[7%] top-[17%] rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.05] p-4 text-emerald-100/50 backdrop-blur-sm">
          <Code2 size={25} />
          <p className="mt-2 text-[10px] tracking-widest">PROJECT ACTIVE</p>
          <div className="mt-3 h-1 w-24 overflow-hidden rounded-full bg-white/10">
            <div className="freelancer-data h-full rounded-full bg-emerald-300/70" />
          </div>
        </div>

        <div className="freelancer-float absolute bottom-[20%] right-[8%] rounded-2xl border border-teal-300/20 bg-teal-300/[0.05] p-4 text-teal-100/50 backdrop-blur-sm [animation-delay:-2s]">
          <CreditCard size={25} />
          <p className="mt-2 text-[10px] tracking-widest">PAYMENT RECEIVED</p>
          <p className="mt-2 font-mono text-lg">₹ + INCOME</p>
        </div>

        {/* Rotating orbit */}
        <div className="absolute right-[15%] top-[13%] h-40 w-40 rounded-full border border-emerald-300/15">
          <div className="freelancer-orbit absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_25px_#6ee7b7]">
            <div className="absolute -left-1 -top-1 h-5 w-5 rounded-full border border-emerald-200/40" />
          </div>
          <div className="absolute inset-6 rounded-full border border-teal-300/15" />
        </div>

        {/* Live chart lines */}
        <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path className="freelancer-progress" d="M-30 650 C180 610 230 450 400 520 S650 350 830 410 S1120 220 1480 170" fill="none" stroke="#34d399" strokeWidth="3" />
          <path className="freelancer-progress" d="M-30 730 C170 680 320 750 490 620 S800 590 1000 510 S1260 480 1480 360" fill="none" stroke="#2dd4bf" strokeWidth="2" style={{ animationDelay: "-3s" }} />
        </svg>

        <div className="freelancer-scan absolute left-0 top-0 h-24 w-full bg-gradient-to-b from-transparent via-emerald-300/[0.06] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061510]/25 via-transparent to-[#061510]/95" />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-4 py-7 sm:px-7 lg:px-10">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link to="/calculators/business-gst" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/70 backdrop-blur-xl transition hover:border-emerald-300/50 hover:text-emerald-200">
            <ArrowLeft size={16} /> Business & GST
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.25em] text-emerald-200/80">
            <span className="freelancer-pulse h-2 w-2 rounded-full bg-emerald-300" />
            RUPEEWISE / FREELANCER HUB
          </div>
        </header>

        {/* HERO */}
        <section className="mb-12 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 px-4 py-2 text-xs font-bold tracking-[.18em] text-emerald-200 backdrop-blur-xl">
              <BriefcaseBusiness size={15} /> TOOL 07 / CREATOR ECONOMY
            </div>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Freelance
              <span className="block bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-200 bg-clip-text text-transparent">
                Income Planner.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/55">
              Calculate your freelance earnings, track platform fees,
              account for business expenses and estimate your take-home income.
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-200/20 bg-transparent p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between text-emerald-200">
              <span className="text-[10px] font-bold tracking-[.2em]">WORKSPACE STATUS</span>
              <Activity size={19} />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-emerald-200/25 text-emerald-200">
                <Laptop size={24} />
              </div>
              <div>
                <p className="font-bold">Freelancer workspace</p>
                <p className="mt-1 text-xs text-white/40">Income engine running</p>
              </div>
            </div>
            <div className="mt-5 h-px bg-gradient-to-r from-emerald-300/50 to-transparent" />
            <p className="mt-4 text-xs text-white/40">● Live earnings calculations active</p>
          </div>
        </section>

        {/* MAIN KPIs */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Gross monthly income", value: money(result.gross), icon: CircleDollarSign, color: "text-emerald-200" },
            { label: "Platform fees", value: money(result.platformCost), icon: Receipt, color: "text-orange-200" },
            { label: "Estimated take-home", value: money(result.takeHome), icon: Wallet, color: "text-teal-200" },
            { label: "Effective take-home rate", value: `${result.effectiveRate.toFixed(1)}%`, icon: TrendingUp, color: "text-cyan-200" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-emerald-200/40">
                <div className="flex items-center justify-between text-xs text-white/45">
                  {item.label}
                  <Icon size={19} className={item.color} />
                </div>
                <p className="mt-5 break-all text-2xl font-black sm:text-3xl">{item.value}</p>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" />
                </div>
              </div>
            );
          })}
        </section>

        {/* CALCULATOR */}
        <section className="mb-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className="rounded-3xl border border-emerald-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-emerald-200">
                  <Calculator size={17} />
                  <span className="text-[10px] font-bold tracking-[.2em]">INCOME CONTROLS</span>
                </div>
                <h2 className="mt-2 text-2xl font-black">Configure your work</h2>
              </div>
              <button onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs text-white/55 transition hover:border-emerald-300/50 hover:text-emerald-200">
                <RefreshCw size={14} /> Reset
              </button>
            </div>

            <div className="mb-7 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 p-1">
              {([
                ["hourly", "Hourly"],
                ["daily", "Daily"],
                ["project", "Project"],
              ] as const).map(([value, label]) => (
                <button key={value} onClick={() => setMode(value)} className={`rounded-xl px-2 py-3 text-xs font-bold transition ${mode === value ? "bg-emerald-300/15 text-emerald-100 ring-1 ring-emerald-300/30" : "text-white/45 hover:text-white"}`}>
                  {label}
                </button>
              ))}
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs text-white/60">
                  {mode === "hourly" ? "Hourly rate (₹)" : mode === "daily" ? "Daily rate (₹)" : "Price per project (₹)"}
                </span>
                <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-emerald-300/60">
                  <IndianRupee size={17} className="text-emerald-200" />
                  <input type="number" min="0" value={rate} onChange={(e) => setRate(e.target.value)} className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none" />
                </div>
              </label>

              {mode === "hourly" && (
                <label className="block">
                  <span className="mb-2 block text-xs text-white/60">Billable hours per working day</span>
                  <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-emerald-300/60">
                    <Clock size={17} className="text-emerald-200" />
                    <input type="number" min="0" value={hours} onChange={(e) => setHours(e.target.value)} className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none" />
                  </div>
                </label>
              )}

              {mode === "project" && (
                <label className="block">
                  <span className="mb-2 block text-xs text-white/60">Projects completed per month</span>
                  <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-emerald-300/60">
                    <BriefcaseBusiness size={17} className="text-emerald-200" />
                    <input type="number" min="0" value={projects} onChange={(e) => setProjects(e.target.value)} className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none" />
                  </div>
                </label>
              )}

              <label className="block">
                <span className="mb-2 block text-xs text-white/60">
                  {mode === "project" ? "Working days per month (for reference)" : "Working days per month"}
                </span>
                <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-emerald-300/60">
                  <CalendarDays size={17} className="text-emerald-200" />
                  <input type="number" min="0" value={days} onChange={(e) => setDays(e.target.value)} className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none" />
                </div>
              </label>
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <h3 className="mb-5 text-sm font-bold text-emerald-100">Deductions & reserves</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Platform fee (%)</span>
                  <input type="number" min="0" max="100" value={platformFee} onChange={(e) => setPlatformFee(e.target.value)} className="w-full rounded-xl border border-white/15 bg-transparent px-3 py-3.5 text-sm text-white outline-none focus:border-emerald-300/60" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Monthly expenses (₹)</span>
                  <input type="number" min="0" value={expenses} onChange={(e) => setExpenses(e.target.value)} className="w-full rounded-xl border border-white/15 bg-transparent px-3 py-3.5 text-sm text-white outline-none focus:border-emerald-300/60" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Tax reserve (%)</span>
                  <input type="number" min="0" max="100" value={taxReserve} onChange={(e) => setTaxReserve(e.target.value)} className="w-full rounded-xl border border-white/15 bg-transparent px-3 py-3.5 text-sm text-white outline-none focus:border-emerald-300/60" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Client payments received (%)</span>
                  <input type="number" min="0" max="100" value={paidPercentage} onChange={(e) => setPaidPercentage(e.target.value)} className="w-full rounded-xl border border-white/15 bg-transparent px-3 py-3.5 text-sm text-white outline-none focus:border-emerald-300/60" />
                </label>
              </div>
            </div>
          </div>

          {/* LIVE INCOME DISPLAY */}
          <div className="relative overflow-hidden rounded-3xl border border-teal-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2 text-teal-200">
                <Sparkles size={17} />
                <span className="text-[10px] font-bold tracking-[.2em]">LIVE EARNING PIPELINE</span>
              </div>
              <h2 className="mt-2 text-2xl font-black">Your money flow</h2>

              <div className="my-8 space-y-4">
                {[
                  { label: "Gross earnings", value: result.gross, icon: BriefcaseBusiness, color: "text-emerald-200", width: "100%" },
                  { label: "After platform fees", value: result.afterFee, icon: CreditCard, color: "text-teal-200", width: `${result.gross > 0 ? result.afterFee / result.gross * 100 : 0}%` },
                  { label: "After expenses", value: result.netBeforeTax, icon: Receipt, color: "text-cyan-200", width: `${result.gross > 0 ? Math.max(0, result.netBeforeTax) / result.gross * 100 : 0}%` },
                  { label: "Take-home estimate", value: result.takeHome, icon: Wallet, color: "text-emerald-100", width: `${result.gross > 0 ? Math.max(0, result.takeHome) / result.gross * 100 : 0}%` },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-2xl border border-white/10 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-white/55">
                          <Icon size={15} className={item.color} /> {item.label}
                        </div>
                        <b className={`text-sm ${item.color}`}>{money(item.value)}</b>
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-700" style={{ width: item.width }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="freelancer-float rounded-2xl border border-emerald-200/25 bg-emerald-300/[0.06] p-5">
                <div className="flex items-center justify-between text-emerald-200">
                  <span className="text-[10px] font-bold tracking-[.2em]">ESTIMATED TAKE-HOME</span>
                  <CheckCircle2 size={18} />
                </div>
                <p className="mt-3 break-all text-3xl font-black">{money(result.takeHome)}</p>
                <p className="mt-2 text-xs text-white/40">After estimated fees, expenses and tax reserve</p>
              </div>
            </div>
          </div>
        </section>

        {/* PAYMENT TRACKER */}
        <section className="mb-8 rounded-3xl border border-emerald-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-200">
                <CreditCard size={17} />
                <span className="text-[10px] font-bold tracking-[.2em]">CLIENT PAYMENT TRACKER</span>
              </div>
              <h2 className="mt-2 text-2xl font-black">Received vs pending</h2>
            </div>
            <span className="rounded-full border border-emerald-300/20 px-3 py-2 text-[10px] text-emerald-100/70">PAYMENT OVERVIEW</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200/15 p-5">
              <p className="text-xs text-white/45">Amount received</p>
              <p className="mt-3 text-2xl font-black text-emerald-200">{money(result.received)}</p>
            </div>
            <div className="rounded-2xl border border-orange-200/15 p-5">
              <p className="text-xs text-white/45">Pending amount</p>
              <p className="mt-3 text-2xl font-black text-orange-200">{money(result.pending)}</p>
            </div>
          </div>

          <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-white/10">
            <div className="bg-emerald-300 transition-all duration-700" style={{ width: `${Math.max(0, Math.min(100, Number(paidPercentage) || 0))}%` }} />
            <div className="flex-1 bg-orange-300/60" />
          </div>
          <div className="mt-3 flex justify-between text-[10px] text-white/40">
            <span>Received: {Math.min(100, Math.max(0, Number(paidPercentage) || 0))}%</span>
            <span>Pending: {100 - Math.min(100, Math.max(0, Number(paidPercentage) || 0))}%</span>
          </div>
        </section>

        {/* PROJECTIONS */}
        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Monthly gross", value: money(result.gross), icon: CalendarDays },
            { label: "Quarterly gross", value: money(result.quarterlyGross), icon: TrendingUp },
            { label: "Annual gross", value: money(result.annualGross), icon: Target },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between text-xs text-white/45">
                  {item.label}
                  <Icon size={19} className="text-emerald-200" />
                </div>
                <p className="mt-4 break-all text-2xl font-black">{item.value}</p>
                <p className="mt-2 text-[10px] text-white/35">Based on your current monthly estimate</p>
              </div>
            );
          })}
        </section>

        {/* DEDUCTION SUMMARY */}
        <section className="mb-8 rounded-3xl border border-teal-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
          <div className="flex items-center gap-2 text-teal-200">
            <Receipt size={18} />
            <span className="text-[10px] font-bold tracking-[.2em]">MONTHLY INCOME BREAKDOWN</span>
          </div>
          <h2 className="mt-3 text-2xl font-black">Where your earnings go</h2>
          <div className="mt-6 space-y-4">
            {[
              ["Gross income", result.gross],
              ["Platform fees", -result.platformCost],
              ["Business expenses", -result.expense],
              ["Estimated tax reserve", -result.reserve],
              ["Take-home estimate", result.takeHome],
            ].map(([label, amount]) => (
              <div key={String(label)} className="flex items-center justify-between gap-4 border-b border-white/[0.07] pb-3 text-sm last:border-0">
                <span className="text-white/55">{label}</span>
                <b className={Number(amount) < 0 ? "text-orange-200" : "text-emerald-200"}>
                  {Number(amount) < 0 ? "− " : ""}{money(Math.abs(Number(amount)))}
                </b>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7">
          <div className="flex items-center gap-2 text-[10px] tracking-[.2em] text-white/35">
            <BriefcaseBusiness size={16} /> RUPEEWISE / FREELANCER HUB
          </div>
          <Link to="/calculators/business-cash-flow-planner" className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/25 px-5 py-3 text-xs font-bold text-emerald-100 transition hover:bg-emerald-300/10">
            Next tool: Cash Flow Planner <ArrowRight size={15} />
          </Link>
        </footer>

        <p className="pb-5 text-center text-[10px] leading-5 text-white/30">
          Estimates only. The tax reserve is a user-selected planning percentage,
          not a calculation of actual income tax liability. GST, TDS, applicable
          deductions and statutory obligations are not automatically calculated.
        </p>
      </div>
    </main>
  );
}
