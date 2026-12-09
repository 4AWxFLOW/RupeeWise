
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  Banknote,
  BarChart3,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Coins,
  Download,
  Gauge,
  Landmark,
  Percent,
  PiggyBank,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/business-loan-emi-calculator")({
  component: BusinessLoanEMICalculator,
});

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const compact = (value: number) => {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)}Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
  return `₹${Math.round(value)}`;
};

const inputClass =
  "mt-2 w-full rounded-xl border border-amber-200/20 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/70 focus:bg-white/[0.07]";

function calculateEMI(principal: number, annualRate: number, months: number) {
  if (principal <= 0 || months <= 0) return 0;
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return principal * monthlyRate * factor / (factor - 1);
}

function BusinessLoanEMICalculator() {
  const [loanAmount, setLoanAmount] = useState("2500000");
  const [interestRate, setInterestRate] = useState("12");
  const [tenure, setTenure] = useState("5");
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");
  const [prepayment, setPrepayment] = useState("0");
  const [prepaymentMonth, setPrepaymentMonth] = useState("12");
  const [view, setView] = useState<"yearly" | "monthly">("yearly");

  const principal = Math.max(0, Number(loanAmount) || 0);
  const rate = Math.max(0, Number(interestRate) || 0);
  const months = Math.max(
    1,
    Math.min(600, Math.round((Number(tenure) || 1) * (tenureUnit === "years" ? 12 : 1))),
  );

  const emi = calculateEMI(principal, rate, months);
  const totalPayment = emi * months;
  const totalInterest = Math.max(0, totalPayment - principal);
  const monthlyRate = rate / 1200;

  const schedule = useMemo(() => {
    const rows: {
      month: number;
      opening: number;
      emi: number;
      principal: number;
      interest: number;
      closing: number;
    }[] = [];

    let balance = principal;
    const monthlyEMI = calculateEMI(principal, rate, months);

    for (let month = 1; month <= months && balance > 0.01; month++) {
      const interest = balance * monthlyRate;
      const principalPaid = Math.min(balance, Math.max(0, monthlyEMI - interest));
      const closing = Math.max(0, balance - principalPaid);

      rows.push({
        month,
        opening: balance,
        emi: principalPaid + interest,
        principal: principalPaid,
        interest,
        closing,
      });

      balance = closing;
    }
    return rows;
  }, [principal, rate, months, monthlyRate]);

  const prepayResult = useMemo(() => {
    const extra = Math.max(0, Number(prepayment) || 0);
    const selectedMonth = Math.max(1, Math.round(Number(prepaymentMonth) || 1));

    if (!extra || !principal || selectedMonth >= months || !schedule.length) {
      return {
        savings: 0,
        interestSaved: 0,
        monthsSaved: 0,
        revisedMonths: months,
      };
    }

    let balance = principal;
    let oldInterest = 0;
    let newInterest = 0;
    let revisedMonths = 0;

    for (const row of schedule) oldInterest += row.interest;

    for (let month = 1; month <= months && balance > 0.01; month++) {
      const interest = balance * monthlyRate;
      let payment = emi;

      if (month === selectedMonth) {
        balance = Math.max(0, balance - extra);
      }

      const principalPaid = Math.min(balance, Math.max(0, payment - interest));
      balance = Math.max(0, balance - principalPaid);
      newInterest += interest;
      revisedMonths = month;
    }

    return {
      savings: Math.max(0, oldInterest - newInterest),
      interestSaved: Math.max(0, oldInterest - newInterest),
      monthsSaved: Math.max(0, months - revisedMonths),
      revisedMonths,
    };
  }, [prepayment, prepaymentMonth, principal, months, emi, schedule, monthlyRate]);

  const yearlySchedule = useMemo(() => {
    const result: {
      period: string;
      principal: number;
      interest: number;
      closing: number;
    }[] = [];

    for (let i = 0; i < schedule.length; i += 12) {
      const group = schedule.slice(i, i + 12);
      result.push({
        period: `Year ${Math.floor(i / 12) + 1}`,
        principal: group.reduce((sum, row) => sum + row.principal, 0),
        interest: group.reduce((sum, row) => sum + row.interest, 0),
        closing: group[group.length - 1]?.closing ?? 0,
      });
    }
    return result;
  }, [schedule]);

  const displayedRows = view === "yearly"
    ? yearlySchedule
    : schedule.slice(0, 24).map((row) => ({
        period: `Month ${row.month}`,
        principal: row.principal,
        interest: row.interest,
        closing: row.closing,
      }));

  const exportSchedule = () => {
    const rows = [
      ["Month", "Opening Balance", "EMI", "Principal", "Interest", "Closing Balance"],
      ...schedule.map((row) => [
        row.month,
        row.opening.toFixed(2),
        row.emi.toFixed(2),
        row.principal.toFixed(2),
        row.interest.toFixed(2),
        row.closing.toFixed(2),
      ]),
    ];
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rupeewise-business-loan-amortization.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setLoanAmount("2500000");
    setInterestRate("12");
    setTenure("5");
    setTenureUnit("years");
    setPrepayment("0");
    setPrepaymentMonth("12");
  };

  const principalShare = totalPayment > 0 ? principal / totalPayment * 100 : 0;
  const interestShare = totalPayment > 0 ? totalInterest / totalPayment * 100 : 0;
  const maxChart = Math.max(principal, totalInterest, 1);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b15] text-white">
      <style>{`
        @keyframes gold-orbit {
          from { transform:rotate(0deg); }
          to { transform:rotate(360deg); }
        }
        @keyframes gold-reverse {
          from { transform:rotate(360deg); }
          to { transform:rotate(0deg); }
        }
        @keyframes gold-float {
          0%,100% { transform:translateY(0px); }
          50% { transform:translateY(-18px); }
        }
        @keyframes gold-scan {
          0% { transform:translateY(-100%); }
          100% { transform:translateY(500%); }
        }
        @keyframes gold-pulse {
          0%,100% { opacity:.3; filter:drop-shadow(0 0 3px #eab308); }
          50% { opacity:1; filter:drop-shadow(0 0 13px #facc15); }
        }
        @keyframes gold-flow {
          from { stroke-dashoffset:0; }
          to { stroke-dashoffset:-100; }
        }
        @keyframes gold-ticker {
          from { transform:translateX(0); }
          to { transform:translateX(-50%); }
        }
        @keyframes gold-wave {
          0%,100% { transform:scaleY(.6); opacity:.35; }
          50% { transform:scaleY(1.1); opacity:.9; }
        }
        @keyframes gold-glow {
          0%,100% { box-shadow:0 0 10px #eab30822; }
          50% { box-shadow:0 0 30px #eab30844; }
        }
        .gold-orbit { animation:gold-orbit 24s linear infinite; }
        .gold-reverse { animation:gold-reverse 17s linear infinite; }
        .gold-float { animation:gold-float 5s ease-in-out infinite; }
        .gold-scan { animation:gold-scan 9s linear infinite; }
        .gold-pulse { animation:gold-pulse 2.5s ease-in-out infinite; }
        .gold-flow { animation:gold-flow 14s linear infinite; }
        .gold-ticker { animation:gold-ticker 35s linear infinite; }
        .gold-wave { animation:gold-wave 1.4s ease-in-out infinite; transform-origin:bottom; }
        .gold-glow { animation:gold-glow 3s ease-in-out infinite; }
      `}</style>

      {/* Live holographic finance background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,#302713_0%,#111522_40%,#080b15_100%)]" />

        <div className="absolute -left-48 top-[12%] h-[480px] w-[480px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute -right-48 top-[40%] h-[480px] w-[480px] rounded-full bg-cyan-500/10 blur-[130px]" />

        {/* Rotating coin machinery */}
        <div className="absolute right-[7%] top-[13%] h-72 w-72 opacity-50 sm:h-[420px] sm:w-[420px]">
          <div className="gold-orbit absolute inset-0 rounded-full border border-amber-300/30">
            <span className="absolute left-1/2 top-0 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-amber-200/70 bg-amber-300/10 text-amber-200 shadow-[0_0_25px_#eab30866]">
              ₹
            </span>
            <span className="absolute bottom-0 left-1/2 grid h-7 w-7 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border border-amber-200/50 bg-amber-300/10 text-xs text-amber-200">₹</span>
          </div>
          <div className="gold-reverse absolute inset-8 rounded-full border border-dashed border-yellow-200/25">
            <span className="absolute right-0 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-yellow-200/60 bg-yellow-200/10 text-lg text-yellow-200">₹</span>
          </div>
          <div className="gold-orbit absolute inset-16 rounded-full border border-cyan-200/20" style={{ animationDuration: "31s" }}>
            <span className="absolute bottom-5 left-5 h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_20px_#67e8f9]" />
          </div>
          <div className="absolute inset-[35%] grid place-items-center rounded-full border border-amber-200/30 bg-amber-300/[0.04] text-5xl text-amber-200/60 gold-glow">
            ₹
          </div>
        </div>

        {/* Moving financial network */}
        <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="goldNetwork" x1="0" x2="1">
              <stop offset="0%" stopColor="#facc15" stopOpacity="0" />
              <stop offset="50%" stopColor="#facc15" stopOpacity=".9" />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-80 490 C160 320 250 630 450 420 S770 230 920 400 S1110 500 1300 270" fill="none" stroke="url(#goldNetwork)" strokeWidth="2" strokeDasharray="12 15" className="gold-flow" />
          <path d="M-60 560 C190 410 280 680 510 500 S820 340 980 510 S1150 560 1300 390" fill="none" stroke="url(#goldNetwork)" strokeWidth="1.5" strokeDasharray="7 17" className="gold-flow" style={{ animationDirection: "reverse" }} />
          {[120, 330, 550, 770, 1000].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={300 + (i % 2) * 140} r="5" fill="#facc15" className="gold-pulse" />
              <circle cx={x} cy={300 + (i % 2) * 140} r="18" fill="none" stroke="#facc15" strokeOpacity=".3" />
            </g>
          ))}
        </svg>

        {/* Moving market ticker */}
        <div className="absolute bottom-[17%] left-0 w-full overflow-hidden opacity-25">
          <div className="gold-ticker flex w-max gap-12 whitespace-nowrap text-[10px] font-bold tracking-[.35em] text-amber-200">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>₹ FINANCE NETWORK　✦　EMI MONITOR　✦　CAPITAL FLOW　✦　BUSINESS CREDIT　✦　INTEREST TRACKER　✦　</span>
            ))}
          </div>
        </div>

        {/* Scanner */}
        <div className="gold-scan absolute left-0 top-0 h-32 w-full bg-gradient-to-b from-transparent via-amber-200/[0.07] to-transparent" />

        {/* Floating coins */}
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="gold-float absolute grid h-8 w-8 place-items-center rounded-full border border-amber-200/25 bg-amber-200/[0.04] text-sm text-amber-200/50"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDelay: `${i * -0.7}s`,
              animationDuration: `${4 + (i % 4)}s`,
            }}
          >
            ₹
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-[#080b15]/10 via-[#080b15]/35 to-[#080b15]/95" />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-4 py-7 sm:px-7 lg:px-10">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/[0.025] px-4 py-2.5 text-sm text-white/65 backdrop-blur-xl transition hover:border-amber-200/60 hover:text-amber-100"
          >
            <ArrowLeft size={16} /> Business & GST
          </Link>

          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.2em] text-amber-200">
            <Activity size={17} /> RUPEEWISE / CAPITAL DESK
            <span className="rounded-full border border-emerald-300/30 px-2 py-1 text-emerald-200">LIVE</span>
          </div>
        </header>

        {/* Hero */}
        <section className="mb-10 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200/[0.04] px-4 py-2 text-[10px] font-bold tracking-[.2em] text-amber-200">
              <Sparkles size={15} /> TOOL 10 / BUSINESS FINANCE
            </div>

            <h1 className="text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Business Loan
              <span className="block bg-gradient-to-r from-yellow-200 via-amber-300 to-orange-200 bg-clip-text text-transparent">
                EMI Calculator.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              Calculate your business loan instalments, understand the true
              interest cost and explore how prepayments can reduce your debt.
            </p>
          </div>

          <div className="gold-glow rounded-3xl border border-amber-200/20 bg-white/[0.025] p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between text-amber-200">
              <span className="text-[10px] font-bold tracking-[.2em]">CAPITAL MONITOR</span>
              <Landmark size={20} />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-amber-200/30 bg-amber-200/[0.06]">
                <Coins size={24} className="text-amber-200" />
              </div>
              <div>
                <p className="font-bold">Loan engine active</p>
                <p className="mt-1 text-xs text-emerald-200">● Calculation ready</p>
              </div>
            </div>
            <div className="mt-5 flex gap-1">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} className="gold-wave h-7 flex-1 rounded-full bg-gradient-to-t from-amber-500/20 to-yellow-200/80" style={{ animationDelay: `${i * 0.07}s` }} />
              ))}
            </div>
          </div>
        </section>

        {/* Main calculator */}
        <section className="grid gap-6 xl:grid-cols-[.92fr_1.08fr]">
          <div className="rounded-3xl border border-amber-200/20 bg-white/[0.025] p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-amber-200">
                  <Calculator size={17} />
                  <span className="text-[10px] font-bold tracking-[.2em]">LOAN CONFIGURATION</span>
                </div>
                <h2 className="mt-2 text-2xl font-black">Configure your loan</h2>
              </div>
              <button onClick={reset} title="Reset values" className="rounded-xl border border-white/10 p-3 text-white/45 transition hover:border-amber-200/40 hover:text-amber-200">
                <RefreshCw size={17} />
              </button>
            </div>

            <div className="space-y-6">
              <label className="block text-xs text-white/55">
                Loan amount (₹)
                <div className="relative">
                  <Banknote size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-200/60" />
                  <input type="number" min="0" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} className={`${inputClass} pl-11 text-lg font-bold`} />
                </div>
                <input type="range" min="100000" max="10000000" step="50000" value={Math.min(10000000, Math.max(100000, principal))} onChange={(e) => setLoanAmount(e.target.value)} className="mt-4 w-full accent-amber-300" />
                <div className="flex justify-between text-[10px] text-white/30">
                  <span>₹1 Lakh</span><span>₹1 Crore</span>
                </div>
              </label>

              <label className="block text-xs text-white/55">
                Annual interest rate (%)
                <div className="relative">
                  <Percent size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-200/60" />
                  <input type="number" min="0" max="100" step="0.1" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} className={`${inputClass} pl-11 text-lg font-bold`} />
                </div>
                <input type="range" min="0" max="30" step="0.1" value={Math.min(30, rate)} onChange={(e) => setInterestRate(e.target.value)} className="mt-4 w-full accent-amber-300" />
                <div className="flex justify-between text-[10px] text-white/30">
                  <span>0%</span><span>30%</span>
                </div>
              </label>

              <div className="grid grid-cols-[1fr_120px] gap-3">
                <label className="block text-xs text-white/55">
                  Loan tenure
                  <input type="number" min="1" max={tenureUnit === "years" ? 50 : 600} value={tenure} onChange={(e) => setTenure(e.target.value)} className={inputClass} />
                </label>
                <label className="block text-xs text-white/55">
                  Unit
                  <select value={tenureUnit} onChange={(e) => setTenureUnit(e.target.value as "years" | "months")} className={inputClass}>
                    <option value="years" className="bg-[#111522]">Years</option>
                    <option value="months" className="bg-[#111522]">Months</option>
                  </select>
                </label>
              </div>

              <div className="rounded-2xl border border-amber-200/15 bg-amber-200/[0.035] p-4">
                <div className="flex items-center gap-2 text-amber-200">
                  <Clock3 size={16} />
                  <span className="text-xs font-bold">Repayment duration</span>
                </div>
                <p className="mt-2 text-2xl font-black">{months} <span className="text-sm font-medium text-white/40">months</span></p>
                <p className="mt-1 text-[10px] text-white/35">Equivalent to {(months / 12).toFixed(1)} years</p>
              </div>
            </div>
          </div>

          {/* EMI result */}
          <div className="relative overflow-hidden rounded-3xl border border-amber-200/25 bg-white/[0.025] p-5 backdrop-blur-xl sm:p-7">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-amber-200/10" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-dashed border-yellow-200/15 gold-orbit" />

            <div className="relative flex items-center gap-2 text-amber-200">
              <Gauge size={17} />
              <span className="text-[10px] font-bold tracking-[.2em]">YOUR REPAYMENT OVERVIEW</span>
            </div>

            <div className="relative mt-8 rounded-3xl border border-amber-200/20 bg-gradient-to-br from-amber-200/[0.08] to-transparent p-6">
              <p className="text-xs text-white/50">Your estimated monthly EMI</p>
              <p className="mt-3 break-all text-4xl font-black tracking-tight text-amber-100 sm:text-5xl">{money(emi)}</p>
              <p className="mt-3 text-[10px] text-white/35">For {months} months at {rate}% annual interest</p>
              <div className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-2xl border border-amber-200/20 bg-amber-200/[0.05]">
                <Wallet size={22} className="text-amber-200" />
              </div>
            </div>

            <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.015] p-4">
                <p className="text-[10px] text-white/40">Principal amount</p>
                <p className="mt-2 break-all text-xl font-black">{money(principal)}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.015] p-4">
                <p className="text-[10px] text-white/40">Total interest</p>
                <p className="mt-2 break-all text-xl font-black text-amber-200">{money(totalInterest)}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.015] p-4 sm:col-span-2">
                <p className="text-[10px] text-white/40">Total repayment</p>
                <p className="mt-2 break-all text-2xl font-black">{money(totalPayment)}</p>
              </div>
            </div>

            {/* Principal interest visual */}
            <div className="relative mt-7">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-bold">Repayment composition</span>
                <span className="text-white/35">100%</span>
              </div>
              <div className="flex h-4 overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-gradient-to-r from-yellow-200 to-amber-400 transition-all duration-700" style={{ width: `${principalShare}%` }} />
                <div className="h-full bg-gradient-to-r from-orange-400 to-rose-400 transition-all duration-700" style={{ width: `${interestShare}%` }} />
              </div>
              <div className="mt-4 flex flex-wrap gap-5 text-[10px] text-white/50">
                <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-amber-300" /> Principal {principalShare.toFixed(1)}%</span>
                <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Interest {interestShare.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Prepayment calculator */}
        <section className="mt-6 rounded-3xl border border-emerald-200/20 bg-white/[0.025] p-5 backdrop-blur-xl sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-200">
                <PiggyBank size={18} />
                <span className="text-[10px] font-bold tracking-[.2em]">SMART PREPAYMENT LAB</span>
              </div>
              <h2 className="mt-2 text-2xl font-black">Explore prepayment savings</h2>
              <p className="mt-2 text-xs text-white/40">Estimate the effect of a one-time extra principal payment.</p>
            </div>
            <div className="rounded-2xl border border-emerald-200/20 bg-emerald-200/[0.05] p-3 text-emerald-200">
              <TrendingDown size={25} />
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="block text-xs text-white/55">
              Extra payment amount (₹)
              <input type="number" min="0" value={prepayment} onChange={(e) => setPrepayment(e.target.value)} className={inputClass} placeholder="e.g. 100000" />
            </label>
            <label className="block text-xs text-white/55">
              Make payment after which month?
              <input type="number" min="1" max={months} value={prepaymentMonth} onChange={(e) => setPrepaymentMonth(e.target.value)} className={inputClass} />
            </label>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-200/15 p-4">
              <p className="text-[10px] text-white/40">Estimated interest saved</p>
              <p className="mt-2 text-2xl font-black text-emerald-200">{money(prepayResult.interestSaved)}</p>
            </div>
            <div className="rounded-2xl border border-emerald-200/15 p-4">
              <p className="text-[10px] text-white/40">Months saved</p>
              <p className="mt-2 text-2xl font-black">{prepayResult.monthsSaved}</p>
            </div>
            <div className="rounded-2xl border border-emerald-200/15 p-4">
              <p className="text-[10px] text-white/40">Revised duration estimate</p>
              <p className="mt-2 text-2xl font-black">{prepayResult.revisedMonths} <span className="text-xs text-white/40">months</span></p>
            </div>
          </div>
          <p className="mt-4 text-[10px] leading-5 text-white/35">
            Illustrative estimate assumes the regular EMI stays unchanged and the
            extra payment directly reduces principal. Actual lender prepayment
            rules, fees and revised repayment schedules may differ.
          </p>
        </section>

        {/* Amortization schedule */}
        <section className="mt-6 rounded-3xl border border-amber-200/20 bg-white/[0.025] p-5 backdrop-blur-xl sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-amber-200">
                <Activity size={17} />
                <span className="text-[10px] font-bold tracking-[.2em]">REPAYMENT TRACKER</span>
              </div>
              <h2 className="mt-2 text-2xl font-black">Amortization schedule</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button onClick={() => setView("yearly")} className={`rounded-full px-4 py-2 text-[10px] font-bold ${view === "yearly" ? "bg-amber-200 text-[#080b15]" : "border border-white/15 text-white/50"}`}>Yearly</button>
              <button onClick={() => setView("monthly")} className={`rounded-full px-4 py-2 text-[10px] font-bold ${view === "monthly" ? "bg-amber-200 text-[#080b15]" : "border border-white/15 text-white/50"}`}>Monthly</button>
              <button onClick={exportSchedule} className="inline-flex items-center gap-2 rounded-full border border-amber-200/25 px-4 py-2 text-[10px] font-bold text-amber-100 transition hover:bg-amber-200/10">
                <Download size={14} /> Export CSV
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] text-white/40">
                  <th className="px-3 py-4 font-semibold">PERIOD</th>
                  <th className="px-3 py-4 font-semibold">PRINCIPAL</th>
                  <th className="px-3 py-4 font-semibold">INTEREST</th>
                  <th className="px-3 py-4 font-semibold">BALANCE LEFT</th>
                </tr>
              </thead>
              <tbody>
                {displayedRows.map((row) => (
                  <tr key={row.period} className="border-b border-white/[0.06] transition hover:bg-amber-200/[0.035]">
                    <td className="px-3 py-4 font-bold text-white/75">{row.period}</td>
                    <td className="px-3 py-4 text-emerald-200">{money(row.principal)}</td>
                    <td className="px-3 py-4 text-amber-200">{money(row.interest)}</td>
                    <td className="px-3 py-4 font-semibold">{money(row.closing)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {view === "monthly" && schedule.length > 24 && (
            <p className="mt-4 text-[10px] text-white/35">Showing first 24 months. Export CSV for the complete schedule.</p>
          )}
        </section>

        {/* Visual comparison */}
        <section className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-amber-200/20 bg-white/[0.025] p-5 backdrop-blur-xl sm:p-7">
            <div className="flex items-center gap-2 text-amber-200">
              <BarChart3 size={17} />
              <span className="text-[10px] font-bold tracking-[.2em]">COST COMPOSITION</span>
            </div>
            <h3 className="mt-2 text-xl font-black">Principal vs interest</h3>
            <div className="mt-7 space-y-5">
              {[
                { label: "Principal", value: principal, color: "from-yellow-200 to-amber-400" },
                { label: "Interest", value: totalInterest, color: "from-orange-300 to-rose-400" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-white/55">{item.label}</span>
                    <b>{money(item.value)}</b>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`} style={{ width: `${item.value / maxChart * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-200/20 bg-white/[0.025] p-5 backdrop-blur-xl sm:p-7">
            <div className="flex items-center gap-2 text-cyan-200">
              <ShieldCheck size={17} />
              <span className="text-[10px] font-bold tracking-[.2em]">LOAN SNAPSHOT</span>
            </div>
            <h3 className="mt-2 text-xl font-black">Your finance summary</h3>
            <div className="mt-6 space-y-4 text-xs">
              <div className="flex justify-between gap-3 border-b border-white/10 pb-3">
                <span className="text-white/45">Monthly instalment</span><b>{money(emi)}</b>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/10 pb-3">
                <span className="text-white/45">Annual instalments</span><b>{money(emi * 12)}</b>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/10 pb-3">
                <span className="text-white/45">Loan-to-interest ratio</span><b>{totalInterest > 0 ? `${(principal / totalInterest).toFixed(2)} : 1` : "No interest"}</b>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-white/45">Repayment duration</span><b>{months} months</b>
              </div>
            </div>
          </div>
        </section>

        {/* Bank information links */}
        <section className="mt-6 rounded-3xl border border-amber-200/20 bg-white/[0.025] p-5 backdrop-blur-xl sm:p-7">
          <div className="flex items-center gap-2 text-amber-200">
            <Landmark size={18} />
            <span className="text-[10px] font-bold tracking-[.2em]">BANK INFORMATION DESK</span>
          </div>
          <h2 className="mt-2 text-2xl font-black">Explore business loan providers</h2>
          <p className="mt-2 text-xs text-white/40">Check current eligibility, interest rates and terms directly with the lenders.</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "SBI", description: "SME & business finance", url: "https://sbi.co.in/" },
              { name: "HDFC Bank", description: "Business loans", url: "https://www.hdfcbank.com/" },
              { name: "ICICI Bank", description: "Business banking", url: "https://www.icicibank.com/" },
              { name: "Axis Bank", description: "Business loans", url: "https://www.axisbank.com/" },
            ].map((bank) => (
              <a key={bank.name} href={bank.url} target="_blank" rel="noreferrer" className="group rounded-2xl border border-white/10 bg-white/[0.015] p-4 transition hover:border-amber-200/35 hover:bg-amber-200/[0.04]">
                <div className="flex items-center justify-between">
                  <span className="font-black">{bank.name}</span>
                  <ArrowRight size={15} className="text-amber-200 transition group-hover:translate-x-1" />
                </div>
                <p className="mt-2 text-[10px] text-white/40">{bank.description}</p>
              </a>
            ))}
          </div>
        </section>

        <footer className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7">
          <span className="text-[10px] tracking-[.2em] text-white/35">RUPEEWISE / BUSINESS CAPITAL DESK</span>
          <Link to="/calculators/business-tax-estimator" className="inline-flex items-center gap-2 rounded-xl border border-amber-200/25 px-5 py-3 text-xs font-bold text-amber-100 transition hover:bg-amber-200/10">
            Next Tool: Business Tax Estimator <ArrowRight size={15} />
          </Link>
        </footer>

        <p className="pb-5 text-center text-[10px] leading-5 text-white/30">
          This calculator provides illustrative EMI estimates using a standard
          reducing-balance method. Actual lender offers may differ due to fees,
          compounding conventions, rate changes, insurance and repayment terms.
          Verify all terms with your lender before borrowing.
        </p>
      </div>
    </main>
  );
}


