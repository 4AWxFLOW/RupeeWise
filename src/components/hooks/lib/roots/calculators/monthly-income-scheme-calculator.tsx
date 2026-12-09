
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Banknote,
  CalendarDays,
  CheckCircle2,
  Coins,
  Download,
  IndianRupee,
  Info,
  Landmark,
  LockKeyhole,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/monthly-income-scheme-calculator"
)({
  component: MonthlyIncomeSchemeCalculator,
});

const RATE = 7.4;
const TENURE = 5;

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));

function MonthlyIncomeSchemeCalculator() {
  const [investment, setInvestment] = useState(500000);
  const [accountType, setAccountType] = useState<"single" | "joint">("single");
  const [rate, setRate] = useState(RATE);

  const maxInvestment = accountType === "single" ? 900000 : 1500000;

  const result = useMemo(() => {
    const monthlyIncome = (investment * rate) / 1200;
    const totalInterest = monthlyIncome * 60;
    const totalReturn = investment + totalInterest;

    return {
      monthlyIncome,
      annualIncome: monthlyIncome * 12,
      totalInterest,
      totalReturn,
      principal: investment,
    };
  }, [investment, rate]);

  const progress = Math.min(
    100,
    (investment / maxInvestment) * 100
  );

  const updateAccountType = (type: "single" | "joint") => {
    setAccountType(type);
    setInvestment((current) =>
      Math.min(current, type === "single" ? 900000 : 1500000)
    );
  };

  const exportReport = () => {
    const rows = [
      ["Monthly Income Scheme Calculator", "RupeeWise"],
      ["Account Type", accountType],
      ["Investment", investment],
      ["Interest Rate", `${rate}%`],
      ["Tenure", "5 Years"],
      ["Monthly Interest", Math.round(result.monthlyIncome)],
      ["Annual Interest", Math.round(result.annualIncome)],
      ["Total Interest over 5 years", Math.round(result.totalInterest)],
      ["Principal returned at maturity", investment],
      ["Total value received", Math.round(result.totalReturn)],
      ["Note", "Illustrative estimate before tax"],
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
    anchor.download = "rupeewise-monthly-income-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="mis-page min-h-screen overflow-hidden text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

        .mis-page {
          font-family: 'Manrope', sans-serif;
          background:
            radial-gradient(ellipse at 50% -15%, rgba(0, 218, 190, .16), transparent 45%),
            radial-gradient(ellipse at 100% 55%, rgba(255, 177, 83, .08), transparent 32%),
            #070b12;
        }

        .mis-mono { font-family: 'DM Mono', monospace; }

        .mis-glass {
          background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.018));
          border: 1px solid rgba(255,255,255,.11);
          backdrop-filter: blur(18px);
          box-shadow: 0 20px 70px rgba(0,0,0,.2);
        }

        .mis-glow {
          box-shadow: 0 0 35px rgba(0, 226, 193, .16), inset 0 0 30px rgba(0,226,193,.035);
        }

        .mis-orbit {
          position: absolute;
          border: 1px solid rgba(0, 232, 200, .17);
          border-radius: 50%;
          animation: mis-orbit 18s linear infinite;
        }

        .mis-orbit.two {
          animation-direction: reverse;
          animation-duration: 25s;
          border-style: dashed;
          border-color: rgba(255, 185, 97, .25);
        }

        @keyframes mis-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .mis-particle {
          position: absolute;
          bottom: -30px;
          color: #42f4d4;
          opacity: 0;
          animation: mis-rise 5s linear infinite;
          pointer-events: none;
        }

        @keyframes mis-rise {
          0% { transform: translateY(0) scale(.6) rotate(0deg); opacity: 0; }
          15% { opacity: .8; }
          85% { opacity: .5; }
          100% { transform: translateY(-330px) scale(1.2) rotate(160deg); opacity: 0; }
        }

        .mis-pulse {
          animation: mis-pulse 2.8s ease-in-out infinite;
        }

        @keyframes mis-pulse {
          0%, 100% { box-shadow: 0 0 18px rgba(0, 226, 193, .12); }
          50% { box-shadow: 0 0 42px rgba(0, 226, 193, .3); }
        }

        .mis-number {
          animation: mis-number .45s ease-out;
        }

        @keyframes mis-number {
          from { opacity: .3; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .mis-flow {
          background: linear-gradient(90deg, #00d9b5, #c4ffe9, #00d9b5);
          background-size: 200% 100%;
          animation: mis-flow 3s linear infinite;
        }

        @keyframes mis-flow {
          from { background-position: 0% 0; }
          to { background-position: 200% 0; }
        }

        .mis-slider {
          appearance: none;
          height: 6px;
          border-radius: 20px;
          outline: none;
          background: linear-gradient(90deg, #00d9b5 var(--progress), rgba(255,255,255,.12) var(--progress));
        }

        .mis-slider::-webkit-slider-thumb {
          appearance: none;
          width: 19px;
          height: 19px;
          border-radius: 50%;
          background: #6affdf;
          border: 4px solid #102b2b;
          box-shadow: 0 0 18px rgba(0,226,193,.7);
          cursor: pointer;
        }

        .mis-slider::-moz-range-thumb {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: #6affdf;
          border: 4px solid #102b2b;
          box-shadow: 0 0 18px rgba(0,226,193,.7);
          cursor: pointer;
        }

        .mis-btn {
          transition: all .25s ease;
        }

        .mis-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0,226,193,.13);
        }

        .mis-ring {
          transform: rotate(-90deg);
        }

        .mis-ring circle {
          transition: stroke-dashoffset .8s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .mis-page *, .mis-page *::before, .mis-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-7 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/government-savings"
            className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-[#61f5d6]"
          >
            <ArrowLeft size={17} />
            Government Savings
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-[#35e9c7]/20 bg-[#35e9c7]/[0.07] px-3 py-1.5 text-xs text-[#6df5d9]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#48f5d5]" />
            LIVE CALCULATOR
          </div>
        </div>

        {/* HERO */}
        <section className="relative mb-12 mt-10 grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4cebd1]/20 bg-[#4cebd1]/[0.07] px-3 py-2 text-[11px] font-bold tracking-[.2em] text-[#6af4d9]">
              <Sparkles size={14} />
              RUPEEWISE / INCOME SERIES
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Your savings.
              <br />
              <span className="bg-gradient-to-r from-[#57f2d4] via-[#a2ffe7] to-[#f8c47e] bg-clip-text text-transparent">
                Monthly income.
              </span>
              <br />
              On repeat.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Turn a one-time investment into a predictable monthly interest
              payout with the Post Office Monthly Income Scheme.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <p className="text-[10px] tracking-widest text-white/40">CURRENT RATE</p>
                <p className="mt-1 text-2xl font-bold text-[#6af4d9]">{RATE}%</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <p className="text-[10px] tracking-widest text-white/40">TENURE</p>
                <p className="mt-1 text-2xl font-bold">5 Years</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <p className="text-[10px] tracking-widest text-white/40">PAYOUT</p>
                <p className="mt-1 text-2xl font-bold">Monthly</p>
              </div>
            </div>
          </div>

          {/* ANIMATED INCOME ENGINE */}
          <div className="relative flex min-h-[370px] items-center justify-center overflow-hidden rounded-[32px] border border-white/[0.07] bg-[#0a141c]/70">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,226,193,.11),transparent_65%)]" />

            {[...Array(12)].map((_, index) => (
              <span
                key={index}
                className="mis-particle"
                style={{
                  left: `${8 + index * 8}%`,
                  animationDelay: `${index * 0.43}s`,
                  animationDuration: `${4 + (index % 4)}s`,
                }}
              >
                ₹
              </span>
            ))}

            <div className="relative flex h-[300px] w-[300px] items-center justify-center">
              <div className="mis-orbit h-[285px] w-[285px]" />
              <div className="mis-orbit two h-[235px] w-[235px]" />

              <div className="mis-pulse relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-[38px] border border-[#5ff3d5]/30 bg-gradient-to-br from-[#163e3b] to-[#0c2229] shadow-2xl">
                <div className="mb-2 rounded-full bg-[#60f5d5]/10 p-3 text-[#6af4d9]">
                  <Landmark size={30} />
                </div>
                <span className="text-[10px] tracking-[.22em] text-[#a0eadd]/65">INCOME VAULT</span>
                <span className="mt-1 text-xs font-bold text-[#6af4d9]">ACTIVE</span>
              </div>

              <div className="absolute left-0 top-14 rounded-xl border border-white/10 bg-[#12212a] p-3 shadow-xl">
                <Coins className="text-amber-300" size={20} />
              </div>
              <div className="absolute right-0 top-20 rounded-xl border border-white/10 bg-[#12212a] p-3 shadow-xl">
                <IndianRupee className="text-[#62f4d6]" size={20} />
              </div>
              <div className="absolute bottom-7 left-10 rounded-xl border border-white/10 bg-[#12212a] p-3 shadow-xl">
                <Wallet className="text-amber-300" size={20} />
              </div>
              <div className="absolute bottom-4 right-10 rounded-xl border border-white/10 bg-[#12212a] p-3 shadow-xl">
                <TrendingUp className="text-[#62f4d6]" size={20} />
              </div>
            </div>

            <div className="absolute bottom-5 left-0 right-0 text-center">
              <p className="text-xs tracking-[.25em] text-white/35">
                ONE INVESTMENT · 60 MONTHLY PAYOUTS
              </p>
            </div>
          </div>
        </section>

        {/* LIVE RESULT STRIP */}
        <section className="mis-glass mis-glow relative mb-8 overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#00dfbd]/[0.08] blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[.2em] text-[#6af4d9]">
                <Zap size={15} />
                YOUR LIVE MONTHLY PAYOUT
              </div>

              <div className="mis-number mis-mono mt-4 text-5xl font-medium tracking-tight text-white sm:text-6xl">
                {money(result.monthlyIncome)}
              </div>

              <p className="mt-3 text-sm text-white/45">
                Estimated interest credited every month
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs text-[#8bf8df]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#5df2d3]" />
                Your payout updates as you adjust your investment
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-[10px] tracking-wider text-white/40">YEARLY INTEREST</p>
                <p className="mis-mono mt-3 text-xl font-medium text-[#6af4d9]">
                  {money(result.annualIncome)}
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-[10px] tracking-wider text-white/40">TOTAL INTEREST</p>
                <p className="mis-mono mt-3 text-xl font-medium text-amber-200">
                  {money(result.totalInterest)}
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-[10px] tracking-wider text-white/40">PRINCIPAL RETURNED AT MATURITY</p>
                <p className="mis-mono mt-2 text-2xl font-medium text-white">
                  {money(investment)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CALCULATOR */}
        <section className="grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <div className="mis-glass rounded-[28px] p-6 sm:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[.2em] text-[#6af4d9]">
                  CONFIGURE YOUR DEPOSIT
                </p>
                <h2 className="mt-2 text-2xl font-bold">Investment setup</h2>
              </div>
              <div className="rounded-xl bg-[#42eacb]/10 p-3 text-[#6af4d9]">
                <Banknote size={25} />
              </div>
            </div>

            <div className="mb-7">
              <p className="mb-3 text-sm text-white/55">Choose account type</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => updateAccountType("single")}
                  className={`mis-btn rounded-xl border p-4 text-left ${
                    accountType === "single"
                      ? "border-[#55edcf]/50 bg-[#40e8c7]/10"
                      : "border-white/10 bg-white/[0.025]"
                  }`}
                >
                  <Wallet
                    size={20}
                    className={accountType === "single" ? "text-[#62f4d6]" : "text-white/40"}
                  />
                  <p className="mt-3 text-sm font-bold">Single</p>
                  <p className="mt-1 text-xs text-white/40">Up to ₹9 lakh</p>
                </button>

                <button
                  onClick={() => updateAccountType("joint")}
                  className={`mis-btn rounded-xl border p-4 text-left ${
                    accountType === "joint"
                      ? "border-[#55edcf]/50 bg-[#40e8c7]/10"
                      : "border-white/10 bg-white/[0.025]"
                  }`}
                >
                  <Landmark
                    size={20}
                    className={accountType === "joint" ? "text-[#62f4d6]" : "text-white/40"}
                  />
                  <p className="mt-3 text-sm font-bold">Joint</p>
                  <p className="mt-1 text-xs text-white/40">Up to ₹15 lakh</p>
                </button>
              </div>
            </div>

            <div className="mb-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm text-white/55">Investment amount</label>
                <span className="mis-mono text-lg font-medium text-[#6af4d9]">
                  {money(investment)}
                </span>
              </div>

              <input
                type="range"
                min={1000}
                max={maxInvestment}
                step={1000}
                value={investment}
                onChange={(event) => setInvestment(Number(event.target.value))}
                className="mis-slider w-full"
                style={{ "--progress": `${progress}%` } as React.CSSProperties}
              />

              <div className="mt-3 flex justify-between text-[11px] text-white/35">
                <span>₹1,000</span>
                <span>{money(maxInvestment)}</span>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                <IndianRupee size={16} className="text-[#6af4d9]" />
                <input
                  type="number"
                  min={1000}
                  max={maxInvestment}
                  step={1000}
                  value={investment}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    if (Number.isFinite(value)) {
                      setInvestment(
                        Math.max(1000, Math.min(maxInvestment, Math.round(value / 1000) * 1000))
                      );
                    }
                  }}
                  className="w-full bg-transparent text-lg font-semibold outline-none"
                />
              </div>
            </div>

            <div className="mb-7">
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm text-white/55">Annual interest rate</label>
                <span className="mis-mono text-lg text-[#6af4d9]">{rate.toFixed(2)}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={10}
                step={0.05}
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                className="mis-slider w-full"
                style={{
                  "--progress": `${((rate - 5) / 5) * 100}%`,
                } as React.CSSProperties}
              />
              <p className="mt-2 text-[11px] text-white/35">
                Adjust the rate to explore different scenarios. Official reference: 7.4%.
              </p>
            </div>

            <button
              onClick={() => {
                setInvestment(500000);
                setRate(RATE);
                setAccountType("single");
              }}
              className="mis-btn flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm text-white/60 hover:border-[#5cefd0]/40 hover:text-[#6af4d9]"
            >
              <RefreshCw size={15} />
              Reset calculator
            </button>
          </div>

          {/* RESULTS PANEL */}
          <div className="mis-glass relative overflow-hidden rounded-[28px] p-6 sm:p-8">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/[0.07] blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-[.2em] text-amber-200/80">
                    MATURITY BREAKDOWN
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">Your 5-year journey</h2>
                </div>
                <div className="rounded-xl bg-amber-200/10 p-3 text-amber-200">
                  <CalendarDays size={24} />
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-white/[0.07] bg-black/20 py-8">
                <div className="relative flex h-48 w-48 items-center justify-center">
                  <svg className="mis-ring absolute inset-0 h-full w-full" viewBox="0 0 200 200">
                    <circle
                      cx="100"
                      cy="100"
                      r="83"
                      fill="none"
                      stroke="rgba(255,255,255,.08)"
                      strokeWidth="12"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="83"
                      fill="none"
                      stroke="#56efd0"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="522"
                      strokeDashoffset={522 * 0.34}
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="83"
                      fill="none"
                      stroke="#eabf79"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="522"
                      strokeDashoffset={522 * 0.76}
                      opacity=".9"
                    />
                  </svg>

                  <div className="text-center">
                    <p className="text-[10px] tracking-[.2em] text-white/40">TOTAL VALUE</p>
                    <p className="mis-mono mt-2 text-2xl font-medium">
                      {money(result.totalReturn)}
                    </p>
                    <p className="mt-2 text-[10px] text-[#6af4d9]">After 5 years</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-5 text-xs">
                  <span className="flex items-center gap-2 text-white/55">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#56efd0]" />
                    Principal
                  </span>
                  <span className="flex items-center gap-2 text-white/55">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#eabf79]" />
                    Interest
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-sm text-white/55">
                    <Wallet size={16} />
                    Your deposit
                  </span>
                  <strong className="mis-mono text-sm">{money(investment)}</strong>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="mis-flow h-full rounded-full" style={{ width: "75%" }} />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-sm text-white/55">
                    <Coins size={16} />
                    Total interest
                  </span>
                  <strong className="mis-mono text-sm text-amber-200">
                    {money(result.totalInterest)}
                  </strong>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-300 to-orange-200 transition-all duration-700"
                    style={{
                      width: `${Math.max(2, (result.totalInterest / result.totalReturn) * 100)}%`,
                    }}
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-bold">Total received</span>
                    <strong className="mis-mono text-xl text-[#6af4d9]">
                      {money(result.totalReturn)}
                    </strong>
                  </div>
                </div>
              </div>

              <button
                onClick={exportReport}
                className="mis-btn mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#24c9aa] to-[#51e9c9] py-4 text-sm font-extrabold text-[#071b1a]"
              >
                <Download size={17} />
                Download calculation report
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* MONTHLY FLOW VISUAL */}
        <section className="mis-glass relative mt-8 overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[.2em] text-[#6af4d9]">
                THE PAYOUT CYCLE
              </p>
              <h2 className="mt-2 text-2xl font-bold">60 months. Monthly income.</h2>
              <p className="mt-2 text-sm text-white/45">
                Your estimated interest payout repeats throughout the five-year tenure.
              </p>
            </div>
            <div className="rounded-xl border border-[#4cebd1]/20 bg-[#4cebd1]/[0.07] px-4 py-3">
              <p className="text-[10px] tracking-widest text-white/40">MONTHLY PAYOUT</p>
              <p className="mis-mono mt-1 text-xl text-[#6af4d9]">
                {money(result.monthlyIncome)}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-5 gap-2 sm:grid-cols-10">
            {Array.from({ length: 60 }, (_, index) => (
              <div
                key={index}
                className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-[#5cefd0]/15 bg-[#2be3c0]/[0.055] transition hover:border-[#5cefd0]/50 hover:bg-[#2be3c0]/20"
                title={`Month ${index + 1}: ${money(result.monthlyIncome)}`}
              >
                <span
                  className="absolute inset-0 origin-bottom bg-gradient-to-t from-[#2ce5c1]/25 to-transparent"
                  style={{
                    animation: `mis-rise 4s ease-in-out ${index * 0.06}s infinite`,
                  }}
                />
                <span className="relative text-[9px] text-[#80f6dc]/70 sm:text-[10px]">
                  {index + 1}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-white/40">
            <span>Month 01</span>
            <span className="flex items-center gap-2 text-[#6af4d9]">
              <CheckCircle2 size={14} />
              60 estimated payouts
            </span>
            <span>Month 60</span>
          </div>
        </section>

        {/* SCHEME INFORMATION */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="mis-glass rounded-2xl p-5">
            <LockKeyhole className="mb-4 text-[#6af4d9]" size={23} />
            <h3 className="font-bold">Government-backed</h3>
            <p className="mt-2 text-xs leading-6 text-white/45">
              A Post Office small savings scheme governed by applicable government rules.
            </p>
          </div>

          <div className="mis-glass rounded-2xl p-5">
            <CalendarDays className="mb-4 text-amber-200" size={23} />
            <h3 className="font-bold">Fixed tenure</h3>
            <p className="mt-2 text-xs leading-6 text-white/45">
              The standard account maturity period is five years.
            </p>
          </div>

          <div className="mis-glass rounded-2xl p-5">
            <IndianRupee className="mb-4 text-[#6af4d9]" size={23} />
            <h3 className="font-bold">Monthly interest</h3>
            <p className="mt-2 text-xs leading-6 text-white/45">
              Interest is payable monthly. The original deposit is returned separately at maturity.
            </p>
          </div>
        </section>

        <section className="mis-glass mt-8 rounded-2xl p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <Info className="mt-1 shrink-0 text-amber-200" size={19} />
            <div>
              <h3 className="font-bold">Important scheme notes</h3>
              <ul className="mt-3 space-y-2 text-xs leading-6 text-white/50">
                <li>• Minimum deposit: ₹1,000, in multiples of ₹1,000.</li>
                <li>• Maximum deposit: ₹9 lakh for a single account and ₹15 lakh for a joint account.</li>
                <li>• Joint accounts can have up to three adults, subject to scheme rules.</li>
                <li>• Interest is taxable according to the investor's applicable tax rules.</li>
                <li>• Premature closure is subject to scheme conditions and applicable deductions.</li>
                <li>• The rate shown is the October–December 2026 reference rate. The rate applicable to a new account should be verified before opening.</li>
                <li>• This calculator provides an illustrative estimate before tax and does not guarantee a payout for every account circumstance.</li>
              </ul>

              <a
                href="https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
                target="_blank"
                rel="noreferrer"
                className="mis-btn mt-5 inline-flex items-center gap-2 rounded-lg border border-[#5cefd0]/25 bg-[#5cefd0]/[0.07] px-4 py-3 text-xs font-bold text-[#6af4d9]"
              >
                <Landmark size={15} />
                India Post official scheme information
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <footer className="py-10 text-center">
          <p className="text-xs tracking-widest text-white/25">
            RUPEEWISE · MAKE YOUR MONEY WORK SMARTER
          </p>
          <p className="mt-2 text-[10px] text-white/20">
            Calculations are estimates and are not financial advice.
          </p>
        </footer>
      </div>
    </main>
  );
}
