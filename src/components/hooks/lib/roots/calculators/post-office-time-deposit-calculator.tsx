
import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Coins,
  Download,
  Hourglass,
  Info,
  Landmark,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Timer,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/post-office-time-deposit-calculator"
)({
  component: PostOfficeTimeDepositCalculator,
});

const TENURES = [
  { years: 1, rate: 6.9, label: "1 Year", color: "#64d8ff" },
  { years: 2, rate: 7.0, label: "2 Years", color: "#9b9cff" },
  { years: 3, rate: 7.1, label: "3 Years", color: "#c4a5ff" },
  { years: 5, rate: 7.5, label: "5 Years", color: "#f4c36d" },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));

function PostOfficeTimeDepositCalculator() {
  const [investment, setInvestment] = useState(500000);
  const [tenure, setTenure] = useState(5);
  const [clock, setClock] = useState(new Date());
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClock(new Date());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const selected = TENURES.find((item) => item.years === tenure)!;

  const result = useMemo(() => {
    const quarterlyRate = selected.rate / 400;

    // Interest is calculated quarterly and paid annually.
    // Annual interest is not reinvested into the deposit.
    const annualInterest =
      investment * (Math.pow(1 + quarterlyRate, 4) - 1);

    const yearlyPayout = Math.round(annualInterest);
    const totalInterest = yearlyPayout * tenure;
    const maturityValue = investment + totalInterest;

    const schedule = Array.from({ length: tenure }, (_, index) => ({
      year: index + 1,
      interest: yearlyPayout,
      principal: index === tenure - 1 ? investment : 0,
      total: yearlyPayout + (index === tenure - 1 ? investment : 0),
    }));

    return {
      annualInterest: yearlyPayout,
      totalInterest,
      maturityValue,
      schedule,
      effectiveReturn: (totalInterest / investment) * 100,
    };
  }, [investment, selected.rate, tenure]);

  const exportReport = () => {
    const rows = [
      ["RupeeWise - Post Office Time Deposit Report"],
      ["Investment", investment],
      ["Tenure", `${tenure} years`],
      ["Annual Interest Rate", `${selected.rate}%`],
      ["Annual Interest Payout", result.annualInterest],
      ["Total Interest", result.totalInterest],
      ["Principal Returned", investment],
      ["Total Amount Received", result.maturityValue],
      ["Interest Method", "Quarterly calculation, annual payout"],
      [],
      ["Year", "Interest Payout", "Principal Returned", "Total Payment"],
      ...result.schedule.map((item) => [
        item.year,
        item.interest,
        item.principal,
        item.total,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rupeewise-time-deposit-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setInvestment(500000);
    setTenure(5);
    setShowDetails(false);
  };

  const dateText = clock.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const timeText = clock.toLocaleTimeString("en-IN", {
    hour12: true,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const progress = Math.min(100, (investment / 1000000) * 100);

  return (
    <main className="potd-page min-h-screen overflow-hidden text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

        .potd-page {
          font-family: 'Manrope', sans-serif;
          background:
            radial-gradient(ellipse at 50% -15%, rgba(67, 151, 255, .18), transparent 42%),
            radial-gradient(ellipse at 100% 55%, rgba(237, 185, 96, .09), transparent 34%),
            #080b14;
        }

        .potd-mono {
          font-family: 'DM Mono', monospace;
        }

        .potd-glass {
          background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.018));
          border: 1px solid rgba(255,255,255,.105);
          backdrop-filter: blur(18px);
          box-shadow: 0 20px 70px rgba(0,0,0,.2);
        }

        .potd-clock {
          text-shadow: 0 0 28px rgba(95,180,255,.45);
          animation: potd-clock 2.5s ease-in-out infinite;
        }

        @keyframes potd-clock {
          0%, 100% { text-shadow: 0 0 18px rgba(95,180,255,.3); }
          50% { text-shadow: 0 0 35px rgba(95,180,255,.75); }
        }

        .potd-orbit {
          position: absolute;
          border: 1px solid rgba(95,180,255,.23);
          border-radius: 50%;
          animation: potd-spin 22s linear infinite;
        }

        .potd-orbit.reverse {
          border-style: dashed;
          border-color: rgba(244,195,109,.3);
          animation-direction: reverse;
          animation-duration: 31s;
        }

        @keyframes potd-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .potd-vault {
          animation: potd-vault 4s ease-in-out infinite;
        }

        @keyframes potd-vault {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-9px) rotate(1deg); }
        }

        .potd-scan {
          position: absolute;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #66c5ff, transparent);
          box-shadow: 0 0 15px #66c5ff;
          animation: potd-scan 4s ease-in-out infinite;
        }

        @keyframes potd-scan {
          0% { top: 5%; opacity: 0; }
          20% { opacity: .8; }
          80% { opacity: .8; }
          100% { top: 95%; opacity: 0; }
        }

        .potd-particle {
          position: absolute;
          bottom: -20px;
          color: #8ecbff;
          opacity: 0;
          animation: potd-rise 6s linear infinite;
          pointer-events: none;
        }

        @keyframes potd-rise {
          0% { transform: translateY(0) scale(.7); opacity: 0; }
          15% { opacity: .75; }
          85% { opacity: .45; }
          100% { transform: translateY(-350px) scale(1.3); opacity: 0; }
        }

        .potd-pulse {
          animation: potd-pulse 2.5s ease-in-out infinite;
        }

        @keyframes potd-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(92,173,255,.12); }
          50% { box-shadow: 0 0 45px rgba(92,173,255,.28); }
        }

        .potd-bar {
          background: linear-gradient(90deg, #479dff, #9acbff, #479dff);
          background-size: 200% 100%;
          animation: potd-bar 3s linear infinite;
        }

        @keyframes potd-bar {
          from { background-position: 0 0; }
          to { background-position: 200% 0; }
        }

        .potd-btn {
          transition: all .25s ease;
        }

        .potd-btn:hover {
          transform: translateY(-3px);
        }

        .potd-number {
          animation: potd-number .4s ease-out;
        }

        @keyframes potd-number {
          from { opacity: .3; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .potd-slider {
          appearance: none;
          height: 6px;
          border-radius: 20px;
          outline: none;
          background: linear-gradient(90deg, #58b5ff var(--progress), rgba(255,255,255,.12) var(--progress));
        }

        .potd-slider::-webkit-slider-thumb {
          appearance: none;
          width: 19px;
          height: 19px;
          border-radius: 50%;
          background: #a3d7ff;
          border: 4px solid #19314b;
          box-shadow: 0 0 18px rgba(91,174,255,.7);
          cursor: pointer;
        }

        .potd-slider::-moz-range-thumb {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: #a3d7ff;
          border: 4px solid #19314b;
          box-shadow: 0 0 18px rgba(91,174,255,.7);
          cursor: pointer;
        }

        @media (prefers-reduced-motion: reduce) {
          .potd-page *, .potd-page *::before, .potd-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-7 lg:px-10">
        {/* TOP NAVIGATION */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/government-savings"
            className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-[#8bcaff]"
          >
            <ArrowLeft size={17} />
            Government Savings
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-[#65baff]/20 bg-[#65baff]/[0.07] px-3 py-1.5 text-xs text-[#9bd3ff]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#75c4ff]" />
            TIME VAULT ONLINE
          </div>
        </div>

        {/* HERO */}
        <section className="relative mb-12 mt-10 grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#65baff]/20 bg-[#65baff]/[0.07] px-3 py-2 text-[11px] font-bold tracking-[.2em] text-[#9bd3ff]">
              <Hourglass size={14} />
              RUPEEWISE / TIME DEPOSIT SERIES
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Lock your money.
              <br />
              <span className="bg-gradient-to-r from-[#6abaff] via-[#c2e4ff] to-[#f4c36d] bg-clip-text text-transparent">
                Let time grow it.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Explore Post Office Time Deposit returns across four fixed
              tenures. See your annual interest payouts and maturity amount
              before you invest.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <p className="text-[10px] tracking-widest text-white/40">RATE RANGE</p>
                <p className="mt-1 text-2xl font-bold text-[#9bd3ff]">6.9â€“7.5%</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <p className="text-[10px] tracking-widest text-white/40">TENURES</p>
                <p className="mt-1 text-2xl font-bold">1â€“5 Years</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <p className="text-[10px] tracking-widest text-white/40">INTEREST</p>
                <p className="mt-1 text-2xl font-bold">Annual Payout</p>
              </div>
            </div>
          </div>

          {/* LIVE TIME VAULT */}
          <div className="relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden rounded-[32px] border border-white/[0.07] bg-[#0d1422]/80">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(72,157,255,.15),transparent_65%)]" />

            {Array.from({ length: 13 }, (_, index) => (
              <span
                key={index}
                className="potd-particle"
                style={{
                  left: `${5 + index * 7}%`,
                  animationDelay: `${index * 0.42}s`,
                  animationDuration: `${4 + (index % 4)}s`,
                }}
              >
                {index % 2 === 0 ? "âœ¦" : "â‚¹"}
              </span>
            ))}

            <div className="relative flex h-[280px] w-[280px] items-center justify-center">
              <div className="potd-orbit h-[280px] w-[280px]" />
              <div className="potd-orbit reverse h-[230px] w-[230px]" />

              <div className="potd-vault potd-pulse relative z-10 flex h-36 w-36 flex-col items-center justify-center overflow-hidden rounded-[36px] border border-[#75c4ff]/40 bg-gradient-to-br from-[#1d4771] via-[#102c49] to-[#101a2d] shadow-2xl">
                <div className="potd-scan" />
                <div className="mb-2 rounded-full bg-[#8bcaff]/10 p-3 text-[#9bd3ff]">
                  <Landmark size={30} />
                </div>
                <span className="text-[10px] tracking-[.2em] text-[#c7e5ff]/60">TIME VAULT</span>
                <span className="mt-1 text-xs font-bold text-[#9bd3ff]">SECURED</span>
              </div>

              <div className="absolute left-0 top-10 rounded-xl border border-white/10 bg-[#17243a] p-3 shadow-xl">
                <Clock3 size={21} className="text-[#9bd3ff]" />
              </div>
              <div className="absolute right-0 top-14 rounded-xl border border-white/10 bg-[#17243a] p-3 shadow-xl">
                <Coins size={21} className="text-amber-200" />
              </div>
              <div className="absolute bottom-8 left-5 rounded-xl border border-white/10 bg-[#17243a] p-3 shadow-xl">
                <ShieldCheck size={21} className="text-[#9bd3ff]" />
              </div>
              <div className="absolute bottom-5 right-5 rounded-xl border border-white/10 bg-[#17243a] p-3 shadow-xl">
                <TrendingUp size={21} className="text-amber-200" />
              </div>
            </div>

            <div className="relative z-10 mt-1 text-center">
              <p className="text-[10px] tracking-[.25em] text-white/35">
                LIVE SYSTEM CLOCK
              </p>
              <p className="potd-clock potd-mono mt-2 text-3xl font-medium tracking-wider text-[#a8d8ff]">
                {timeText}
              </p>
              <p className="mt-2 text-xs text-white/35">{dateText}</p>
            </div>
          </div>
        </section>

        {/* LIVE MATURITY RESULT */}
        <section className="potd-glass relative mb-8 overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#57aaff]/[0.09] blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[.2em] text-[#9bd3ff]">
                <Zap size={15} />
                ESTIMATED MATURITY VALUE
              </div>

              <div className="potd-number potd-mono mt-4 text-5xl font-medium tracking-tight text-white sm:text-6xl">
                {money(result.maturityValue)}
              </div>

              <p className="mt-3 text-sm text-white/45">
                Principal plus total annual interest payouts over {tenure} years
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full border border-[#68bdff]/20 bg-[#68bdff]/[0.07] px-3 py-2 text-[#a8d8ff]">
                  {tenure}-Year Deposit
                </span>
                <span className="rounded-full border border-amber-200/20 bg-amber-200/[0.07] px-3 py-2 text-amber-200">
                  {selected.rate}% p.a.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-[10px] tracking-wider text-white/40">YEARLY PAYOUT</p>
                <p className="potd-mono mt-3 text-xl font-medium text-[#9bd3ff]">
                  {money(result.annualInterest)}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-[10px] tracking-wider text-white/40">TOTAL INTEREST</p>
                <p className="potd-mono mt-3 text-xl font-medium text-amber-200">
                  {money(result.totalInterest)}
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-[10px] tracking-wider text-white/40">PRINCIPAL RETURNED AT MATURITY</p>
                <p className="potd-mono mt-2 text-2xl font-medium text-white">
                  {money(investment)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CALCULATOR */}
        <section className="grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <div className="potd-glass rounded-[28px] p-6 sm:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[.2em] text-[#9bd3ff]">
                  CONFIGURE YOUR DEPOSIT
                </p>
                <h2 className="mt-2 text-2xl font-bold">Time deposit setup</h2>
              </div>
              <div className="rounded-xl bg-[#68bdff]/10 p-3 text-[#9bd3ff]">
                <CalendarClock size={25} />
              </div>
            </div>

            <div className="mb-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm text-white/55">Deposit amount</label>
                <span className="potd-mono text-lg font-medium text-[#9bd3ff]">
                  {money(investment)}
                </span>
              </div>

              <input
                type="range"
                min={1000}
                max={10000000}
                step={1000}
                value={investment}
                onChange={(event) => setInvestment(Number(event.target.value))}
                className="potd-slider w-full"
                style={{
                  "--progress": `${progress}%`,
                } as React.CSSProperties}
              />

              <div className="mt-3 flex justify-between text-[11px] text-white/35">
                <span>â‚¹1,000</span>
                <span>â‚¹1 Crore</span>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                <Wallet size={16} className="text-[#9bd3ff]" />
                <input
                  type="number"
                  min={1000}
                  step={100}
                  value={investment}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    if (Number.isFinite(value) && value >= 1000) {
                      setInvestment(Math.round(value / 100) * 100);
                    }
                  }}
                  className="w-full bg-transparent text-lg font-semibold outline-none"
                />
              </div>
              <p className="mt-2 text-[11px] text-white/35">
                Minimum deposit â‚¹1,000. No maximum deposit limit under the scheme.
              </p>
            </div>

            <div className="mb-8">
              <p className="mb-4 text-sm text-white/55">Choose your time period</p>

              <div className="grid grid-cols-2 gap-3">
                {TENURES.map((item) => (
                  <button
                    key={item.years}
                    onClick={() => setTenure(item.years)}
                    className={`potd-btn rounded-xl border p-4 text-left ${
                      tenure === item.years
                        ? "border-[#72c2ff]/50 bg-[#68bdff]/10"
                        : "border-white/10 bg-white/[0.025]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Timer
                        size={20}
                        style={{ color: item.color }}
                      />
                      {tenure === item.years && (
                        <CheckCircle2 size={16} className="text-[#9bd3ff]" />
                      )}
                    </div>
                    <p className="mt-3 text-sm font-bold">{item.label}</p>
                    <p
                      className="potd-mono mt-1 text-lg"
                      style={{ color: item.color }}
                    >
                      {item.rate}%
                    </p>
                    <p className="mt-1 text-[10px] text-white/35">Annual rate</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#68bdff]/15 bg-[#68bdff]/[0.045] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#9bd3ff]">
                <LockKeyhole size={15} />
                RATE LOCK EXPLAINED
              </div>
              <p className="mt-2 text-xs leading-6 text-white/45">
                The applicable rate is fixed for your deposit when the account
                is opened. This calculator uses the Octoberâ€“December 2026
                reference rates.
              </p>
            </div>

            <button
              onClick={reset}
              className="potd-btn mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm text-white/60 hover:border-[#72c2ff]/40 hover:text-[#9bd3ff]"
            >
              <RefreshCw size={15} />
              Reset calculator
            </button>
          </div>

          {/* MATURITY BREAKDOWN */}
          <div className="potd-glass relative overflow-hidden rounded-[28px] p-6 sm:p-8">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/[0.07] blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-[.2em] text-amber-200/80">
                    GROWTH BREAKDOWN
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">Your money timeline</h2>
                </div>
                <div className="rounded-xl bg-amber-200/10 p-3 text-amber-200">
                  <Hourglass size={24} />
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] tracking-widest text-white/40">PRINCIPAL</p>
                    <p className="potd-mono mt-2 text-xl">{money(investment)}</p>
                  </div>
                  <div className="rounded-full bg-[#68bdff]/10 p-3 text-[#9bd3ff]">
                    <Wallet size={22} />
                  </div>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="potd-bar h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(investment / result.maturityValue) * 100}%`,
                    }}
                  />
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] tracking-widest text-white/40">TOTAL INTEREST</p>
                    <p className="potd-mono mt-2 text-xl text-amber-200">
                      {money(result.totalInterest)}
                    </p>
                  </div>
                  <div className="rounded-full bg-amber-200/10 p-3 text-amber-200">
                    <Coins size={22} />
                  </div>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-300 to-orange-200 transition-all duration-700"
                    style={{
                      width: `${(result.totalInterest / result.maturityValue) * 100}%`,
                    }}
                  />
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold">Total value received</span>
                    <strong className="potd-mono text-xl text-[#9bd3ff]">
                      {money(result.maturityValue)}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-white/40">Annual payout estimate</p>
                  <p className="potd-mono mt-1 text-2xl text-[#9bd3ff]">
                    {money(result.annualInterest)}
                  </p>
                </div>
                <div className="rounded-xl border border-[#68bdff]/20 bg-[#68bdff]/[0.07] px-3 py-2 text-xs text-[#9bd3ff]">
                  Every year
                </div>
              </div>

              <button
                onClick={exportReport}
                className="potd-btn mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4a9ff0] to-[#8bcaff] py-4 text-sm font-extrabold text-[#071425] shadow-lg shadow-blue-500/10"
              >
                <Download size={17} />
                Download calculation report
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* YEAR-BY-YEAR PAYOUT TIMELINE */}
        <section className="potd-glass relative mt-8 overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[.2em] text-[#9bd3ff]">
                DEPOSIT JOURNEY
              </p>
              <h2 className="mt-2 text-2xl font-bold">Your annual payout timeline</h2>
              <p className="mt-2 text-sm text-white/45">
                Follow your interest payouts from the first year to maturity.
              </p>
            </div>

            <div className="rounded-xl border border-[#68bdff]/20 bg-[#68bdff]/[0.07] px-4 py-3">
              <p className="text-[10px] tracking-widest text-white/40">SELECTED TENURE</p>
              <p className="potd-mono mt-1 text-xl text-[#9bd3ff]">{tenure} Years</p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {result.schedule.map((item) => (
              <div
                key={item.year}
                className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-black/20 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#68bdff]/20 bg-[#68bdff]/10 text-sm font-bold text-[#9bd3ff]">
                      {String(item.year).padStart(2, "0")}
                    </div>
                    <div>
                      <p className="text-sm font-bold">Year {item.year}</p>
                      <p className="mt-1 text-[10px] text-white/40">
                        {item.year === tenure
                          ? "Final year Â· Principal returned"
                          : "Annual interest payout"}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="potd-mono text-base font-medium text-[#9bd3ff]">
                      {money(item.total)}
                    </p>
                    <p className="mt-1 text-[10px] text-white/40">
                      {item.year === tenure
                        ? "Interest + principal"
                        : "Interest payment"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="potd-bar h-full rounded-full"
                    style={{
                      width: `${(item.interest / Math.max(result.annualInterest, investment)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-white/40">
            <span>Account opening</span>
            <span className="flex items-center gap-2 text-[#9bd3ff]">
              <CheckCircle2 size={14} />
              Maturity after {tenure} years
            </span>
          </div>
        </section>

        {/* SCHEME INFORMATION */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="potd-glass rounded-2xl p-5">
            <ShieldCheck className="mb-4 text-[#9bd3ff]" size={23} />
            <h3 className="font-bold">Government-backed</h3>
            <p className="mt-2 text-xs leading-6 text-white/45">
              A Post Office small savings deposit scheme governed by applicable
              government rules.
            </p>
          </div>

          <div className="potd-glass rounded-2xl p-5">
            <CalendarDays className="mb-4 text-amber-200" size={23} />
            <h3 className="font-bold">Annual payout</h3>
            <p className="mt-2 text-xs leading-6 text-white/45">
              Interest is calculated quarterly and paid annually. Unwithdrawn
              interest does not earn additional interest under this estimate.
            </p>
          </div>

          <div className="potd-glass rounded-2xl p-5">
            <LockKeyhole className="mb-4 text-[#9bd3ff]" size={23} />
            <h3 className="font-bold">Five-year tax benefit</h3>
            <p className="mt-2 text-xs leading-6 text-white/45">
              Eligible five-year deposits may qualify for Section 80C deduction,
              subject to applicable tax rules and regime.
            </p>
          </div>
        </section>

        {/* IMPORTANT NOTES */}
        <section className="potd-glass mt-8 rounded-2xl p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-1 shrink-0 text-amber-200" size={19} />
            <div>
              <h3 className="font-bold">Important scheme information</h3>

              <ul className="mt-3 space-y-2 text-xs leading-6 text-white/50">
                <li>â€¢ Minimum deposit: â‚¹1,000, in multiples of â‚¹100.</li>
                <li>â€¢ Available tenures: 1, 2, 3 and 5 years.</li>
                <li>â€¢ Interest is calculated quarterly and paid annually.</li>
                <li>â€¢ The rate applicable at account opening remains fixed for that deposit's tenure.</li>
                <li>â€¢ Only the five-year deposit may qualify for Section 80C deduction, subject to eligibility and tax regime.</li>
                <li>â€¢ Interest is taxable according to applicable income-tax rules.</li>
                <li>â€¢ Premature closure is subject to scheme rules and prescribed interest reductions.</li>
                <li>â€¢ These are reference rates for 1 October to 31 December 2026. Verify the applicable rate before opening a deposit.</li>
              </ul>

              <button
                onClick={() => setShowDetails((current) => !current)}
                className="potd-btn mt-5 inline-flex items-center gap-2 rounded-lg border border-[#68bdff]/25 bg-[#68bdff]/[0.07] px-4 py-3 text-xs font-bold text-[#9bd3ff]"
              >
                <Info size={15} />
                {showDetails ? "Hide calculation method" : "View calculation method"}
              </button>

              {showDetails && (
                <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs font-bold text-[#9bd3ff]">
                    How the calculator works
                  </p>
                  <p className="mt-2 text-xs leading-6 text-white/50">
                    Quarterly interest factor = (1 + annual rate / 400)^4.
                    Annual interest = principal Ã— (quarterly interest factor âˆ’ 1).
                    Total interest = rounded annual payout Ã— number of years.
                    Estimated maturity receipts = principal + total interest
                    paid over the tenure.
                  </p>
                  <p className="mt-2 text-xs text-white/40">
                    This is an estimate. Actual payout rounding and payment dates
                    are governed by Post Office rules.
                  </p>
                </div>
              )}

              <a
                href="https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
                target="_blank"
                rel="noreferrer"
                className="potd-btn mt-5 inline-flex items-center gap-2 rounded-lg border border-[#68bdff]/25 bg-[#68bdff]/[0.07] px-4 py-3 text-xs font-bold text-[#9bd3ff]"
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
            RUPEEWISE Â· MAKE YOUR MONEY WORK SMARTER
          </p>
          <p className="mt-2 text-[10px] text-white/20">
            Illustrative calculations only. Not financial advice.
          </p>
        </footer>
      </div>
    </main>
  );
}

