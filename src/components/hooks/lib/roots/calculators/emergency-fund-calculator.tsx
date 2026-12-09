
import { useMemo, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  HeartPulse,
  Info,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/emergency-fund-calculator")({
  component: EmergencyFundCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

function EmergencyFundCalculator() {
  const [monthlyExpenses, setMonthlyExpenses] = useState(30000);
  const [coverageMonths, setCoverageMonths] = useState(6);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(10000);

  const result = useMemo(() => {
    const expenses = Math.max(0, monthlyExpenses);
    const savings = Math.max(0, currentSavings);
    const contribution = Math.max(0, monthlyContribution);

    const target = expenses * coverageMonths;
    const remaining = Math.max(0, target - savings);
    const progress =
      target > 0 ? Math.min(100, (savings / target) * 100) : 0;

    const monthsToGoal =
      remaining <= 0
        ? 0
        : contribution > 0
          ? Math.ceil(remaining / contribution)
          : null;

    const coverage =
      expenses > 0 ? savings / expenses : 0;

    const completionDate =
      monthsToGoal !== null && monthsToGoal > 0
        ? new Date(
            new Date().getFullYear(),
            new Date().getMonth() + monthsToGoal,
            1,
          )
        : null;

    return {
      target,
      remaining,
      progress,
      monthsToGoal,
      coverage,
      completionDate,
    };
  }, [
    monthlyExpenses,
    coverageMonths,
    currentSavings,
    monthlyContribution,
  ]);

  const reset = () => {
    setMonthlyExpenses(30000);
    setCoverageMonths(6);
    setCurrentSavings(50000);
    setMonthlyContribution(10000);
  };

  const numberInput = (
    label: string,
    value: number,
    setter: (value: number) => void,
    description: string,
    icon: ReactNode,
  ) => (
    <label className="block">
      <span className="mb-3 flex items-center gap-2 text-sm font-semibold text-white/85">
        <span className="text-amber-300">{icon}</span>
        {label}
      </span>
      <div className="flex items-center rounded-2xl border border-white/15 bg-white/[0.025] px-4 transition-all duration-300 focus-within:border-amber-400/70 focus-within:shadow-[0_0_28px_rgba(245,158,11,.10)]">
        <span className="mr-3 text-lg font-bold text-amber-300">₹</span>
        <input
          type="number"
          min="0"
          value={value}
          onChange={(event) =>
            setter(Math.max(0, Number(event.target.value) || 0))
          }
          className="w-full bg-transparent py-4 text-lg font-bold text-white outline-none"
        />
      </div>
      <p className="mt-2 text-xs text-white/40">{description}</p>
    </label>
  );

  const status =
    result.progress >= 100
      ? {
          label: "FULLY PROTECTED",
          color: "text-emerald-300",
          message: "Your emergency fund target is complete. Great work!",
        }
      : result.progress >= 50
        ? {
            label: "GOOD PROGRESS",
            color: "text-amber-300",
            message: "You're building a strong safety net. Keep contributing consistently.",
          }
        : {
            label: "BUILDING YOUR SAFETY NET",
            color: "text-orange-300",
            message: "Your emergency fund is still growing. Keep building your financial protection.",
          };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0c0b0a] text-white">
      <style>{`
        @keyframes efRadar {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes efReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes efPulse {
          0%,100% { transform:scale(.92); opacity:.3; }
          50% { transform:scale(1.12); opacity:.8; }
        }
        @keyframes efFloat {
          0%,100% { transform:translateY(0) rotate(-2deg); }
          50% { transform:translateY(-13px) rotate(2deg); }
        }
        @keyframes efScan {
          0% { transform:translateY(-120%); opacity:0; }
          20%,80% { opacity:.8; }
          100% { transform:translateY(350%); opacity:0; }
        }
        @keyframes efBlink {
          0%,100% { opacity:.35; }
          50% { opacity:1; }
        }
        @keyframes efDash {
          to { stroke-dashoffset:-100; }
        }
        @keyframes efShine {
          0% { transform:translateX(-150%); }
          100% { transform:translateX(250%); }
        }
        .ef-radar { animation:efRadar 18s linear infinite; }
        .ef-reverse { animation:efReverse 25s linear infinite; }
        .ef-pulse { animation:efPulse 4s ease-in-out infinite; }
        .ef-float { animation:efFloat 6s ease-in-out infinite; }
        .ef-scan { animation:efScan 5s ease-in-out infinite; }
        .ef-blink { animation:efBlink 2s ease-in-out infinite; }
        .ef-shine { animation:efShine 4s ease-in-out infinite; }
        .ef-grid {
          background-image:
            linear-gradient(rgba(251,191,36,.055) 1px,transparent 1px),
            linear-gradient(90deg,rgba(251,191,36,.055) 1px,transparent 1px);
          background-size:55px 55px;
          mask-image:linear-gradient(to bottom,black,transparent 90%);
        }
        .ef-range {
          accent-color:#f59e0b;
        }
        @media(prefers-reduced-motion:reduce) {
          .ef-radar,.ef-reverse,.ef-pulse,.ef-float,.ef-scan,.ef-blink,.ef-shine {
            animation:none!important;
          }
        }
      `}</style>

      {/* Ambient emergency atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ef-grid absolute inset-0 opacity-80" />
        <div className="ef-pulse absolute -left-40 top-20 h-[440px] w-[440px] rounded-full bg-orange-600/15 blur-[130px]" />
        <div className="ef-pulse absolute -right-40 top-[30%] h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-[35%] h-[350px] w-[350px] rounded-full bg-red-600/[0.08] blur-[130px]" />

        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="ef-blink absolute h-1 w-1 rounded-full bg-amber-300"
            style={{
              left: `${(i * 31 + 9) % 100}%`,
              top: `${(i * 23 + 12) % 100}%`,
              animationDelay: `${i * 0.27}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8">
        {/* Top navigation */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/budget-expenses"
            className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-amber-300"
          >
            <ArrowLeft size={17} />
            Back to Budget & Expenses
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-orange-400/25 px-4 py-2 text-xs font-bold tracking-[0.18em] text-orange-200">
            <Activity size={14} className="ef-blink text-amber-300" />
            RUPEEWISE · TOOL 05
          </div>
        </div>

        {/* Hero section */}
        <section className="mb-20 grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/25 px-4 py-2 text-xs font-bold tracking-widest text-orange-200">
              <ShieldAlert size={15} />
              YOUR FINANCIAL SAFETY SYSTEM
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.12] tracking-tight sm:text-6xl">
              Be ready for
              <br />
              the{" "}
              <span className="bg-gradient-to-r from-orange-300 via-amber-200 to-yellow-400 bg-clip-text text-transparent">
                unexpected.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/50">
              Life is unpredictable. Your finances don't have to be.
              Build an emergency fund that protects your future when
              unexpected expenses arrive.
            </p>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-300" />
                Financial protection
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-300" />
                Smart savings target
              </span>
            </div>
          </div>

          {/* Animated radar shield */}
          <div className="relative mx-auto flex h-[350px] w-full max-w-[400px] items-center justify-center">
            <div className="ef-pulse absolute h-64 w-64 rounded-full bg-orange-500/20 blur-[75px]" />

            <div className="ef-radar absolute h-[310px] w-[310px] rounded-full border border-dashed border-amber-300/25">
              <span className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_25px_#fbbf24]" />
            </div>

            <div className="ef-reverse absolute h-[250px] w-[250px] rounded-full border border-orange-300/20">
              <span className="absolute -right-1 top-1/2 h-3 w-3 rounded-full bg-orange-300 shadow-[0_0_20px_#fb923c]" />
            </div>

            <div className="absolute h-[205px] w-[205px] rounded-full border border-amber-300/15" />

            <div className="ef-float relative flex h-44 w-44 items-center justify-center rounded-full border border-amber-300/40 bg-gradient-to-br from-orange-500/20 via-[#24170e] to-amber-400/10 shadow-[0_0_90px_rgba(245,158,11,.15)]">
              <div className="absolute inset-3 rounded-full border border-white/10" />
              <div className="absolute inset-7 rounded-full border border-amber-300/20" />
              <ShieldCheck
                size={84}
                strokeWidth={1.15}
                className="relative text-amber-200 drop-shadow-[0_0_18px_rgba(251,191,36,.5)]"
              />
              <span className="ef-blink absolute right-1 top-8 h-3 w-3 rounded-full bg-orange-300 shadow-[0_0_20px_#fb923c]" />
            </div>

            <div className="absolute left-0 top-12 rounded-xl border border-amber-300/20 bg-[#17120d] p-3 text-amber-200">
              <HeartPulse size={20} />
            </div>

            <div className="absolute bottom-12 right-0 rounded-xl border border-orange-300/20 bg-[#17120d] p-3 text-orange-200">
              <Zap size={20} />
            </div>

            <div className="absolute bottom-0 rounded-full border border-white/10 px-5 py-2 text-[10px] font-bold tracking-[0.3em] text-white/40">
              PROTECTION MODE ACTIVE
            </div>
          </div>
        </section>

        {/* Main calculator */}
        <section className="grid gap-14 lg:grid-cols-[1fr_.95fr]">
          <div>
            <div className="mb-9 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-orange-300">
                  CONFIGURE YOUR SAFETY NET
                </p>
                <h2 className="mt-2 text-2xl font-black">
                  Emergency fund planner
                </h2>
              </div>

              <button
                onClick={reset}
                className="flex items-center gap-2 text-sm text-white/45 transition hover:text-amber-300"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            <div className="space-y-9">
              {numberInput(
                "Monthly essential expenses",
                monthlyExpenses,
                setMonthlyExpenses,
                "Rent, groceries, utilities, EMIs and other necessary costs",
                <Wallet size={17} />,
              )}

              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-sm font-semibold text-white/85">
                    <Shield size={17} className="text-amber-300" />
                    Emergency coverage period
                  </label>
                  <span className="rounded-lg border border-amber-300/25 px-3 py-1.5 text-sm font-bold text-amber-200">
                    {coverageMonths} months
                  </span>
                </div>

                <input
                  type="range"
                  min="3"
                  max="12"
                  step="1"
                  value={coverageMonths}
                  onChange={(event) => setCoverageMonths(Number(event.target.value))}
                  className="ef-range w-full cursor-pointer"
                />

                <div className="mt-3 flex justify-between text-xs text-white/40">
                  <span>3 months</span>
                  <span>6 months</span>
                  <span>9 months</span>
                  <span>12 months</span>
                </div>

                <p className="mt-3 text-xs leading-6 text-white/40">
                  Choose how many months of essential expenses you want your
                  emergency fund to cover.
                </p>
              </div>

              {numberInput(
                "Current emergency savings",
                currentSavings,
                setCurrentSavings,
                "Money already set aside for emergencies",
                <ShieldCheck size={17} />,
              )}

              {numberInput(
                "Monthly contribution",
                monthlyContribution,
                setMonthlyContribution,
                "How much you plan to add to your fund each month",
                <TrendingUp size={17} />,
              )}
            </div>

            <div className="mt-10 flex items-start gap-3 border-t border-white/10 pt-6 text-xs leading-6 text-white/40">
              <Info size={17} className="mt-0.5 shrink-0 text-amber-300" />
              This calculator uses your selected monthly expenses and
              coverage period. It does not assume investment returns
              or interest.
            </div>
          </div>

          {/* Results dashboard */}
          <div className="relative border-l border-white/10 pl-0 lg:pl-10">
            <div className="mb-9">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-300">
                LIVE SAFETY DASHBOARD
              </p>
              <h2 className="mt-2 text-2xl font-black">
                Your protection status
              </h2>
            </div>

            {/* Progress circle */}
            <div className="mb-9 flex flex-col items-center">
              <div className="relative flex h-64 w-64 items-center justify-center">
                <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full -rotate-90">
                  <circle
                    cx="110"
                    cy="110"
                    r="91"
                    fill="none"
                    stroke="rgba(255,255,255,.07)"
                    strokeWidth="10"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="91"
                    fill="none"
                    stroke="url(#efGradient)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 91}
                    strokeDashoffset={2 * Math.PI * 91 * (1 - result.progress / 100)}
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="efGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="55%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#fde68a" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="text-center">
                  <p className="text-[10px] font-bold tracking-[0.25em] text-white/40">
                    FUND READY
                  </p>
                  <p className="mt-2 text-5xl font-black">
                    {result.progress.toFixed(1)}
                    <span className="text-2xl text-amber-300">%</span>
                  </p>
                  <p className="mt-2 text-xs text-white/40">
                    Target completion
                  </p>
                </div>
              </div>

              <div className={`mt-1 flex items-center gap-2 text-xs font-bold tracking-[0.15em] ${status.color}`}>
                <span className="ef-blink h-2 w-2 rounded-full bg-current" />
                {status.label}
              </div>
            </div>

            {/* Main target */}
            <div className="mb-8 border-y border-amber-300/20 py-6">
              <p className="text-xs font-bold tracking-widest text-white/40">
                YOUR EMERGENCY FUND TARGET
              </p>
              <p className="mt-2 text-3xl font-black text-amber-200 sm:text-4xl">
                {formatINR(result.target)}
              </p>
              <p className="mt-2 text-xs text-white/40">
                {coverageMonths} months × {formatINR(monthlyExpenses)} monthly expenses
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-x-7 gap-y-7">
              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/40">
                  <Target size={15} className="text-orange-300" />
                  FUND SHORTFALL
                </div>
                <p className="text-2xl font-black">
                  {formatINR(result.remaining)}
                </p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/40">
                  <Clock3 size={15} className="text-amber-300" />
                  CURRENT COVERAGE
                </div>
                <p className="text-2xl font-black">
                  {result.coverage.toFixed(1)} months
                </p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/40">
                  <CalendarDays size={15} className="text-amber-300" />
                  MONTHS TO GOAL
                </div>
                <p className="text-2xl font-black text-amber-200">
                  {result.monthsToGoal === null
                    ? "Not set"
                    : result.monthsToGoal === 0
                      ? "Complete"
                      : `${result.monthsToGoal} months`}
                </p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/40">
                  <Wallet size={15} className="text-orange-300" />
                  ALREADY SAVED
                </div>
                <p className="text-2xl font-black">
                  {formatINR(currentSavings)}
                </p>
              </div>
            </div>

            {/* Insight */}
            <div className="relative mt-9 overflow-hidden border-y border-orange-300/20 py-6">
              <div className="ef-shine absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-amber-300 to-transparent" />

              <div className="flex items-start gap-4">
                <div className="rounded-xl border border-amber-300/25 p-3 text-amber-200">
                  <Sparkles size={22} />
                </div>

                <div>
                  <h3 className="font-bold">Emergency readiness insight</h3>
                  <p className="mt-2 text-sm leading-7 text-white/50">
                    {result.remaining === 0
                      ? "Your emergency fund has reached your selected target. Keep it available for genuine unexpected expenses."
                      : monthlyContribution === 0
                        ? "Set a monthly contribution to estimate how long it will take to reach your emergency fund target."
                        : `At your current contribution of ${formatINR(monthlyContribution)} per month, you can build the remaining fund in approximately ${result.monthsToGoal} months.`}
                  </p>
                </div>
              </div>
            </div>

            {result.completionDate && (
              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-white/45">
                <ArrowUpRight size={17} className="text-amber-300" />
                Estimated target completion:
                <span className="font-bold text-amber-200">
                  {result.completionDate.toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Bottom section */}
        <section className="relative mt-24 overflow-hidden border-y border-white/10 py-12 text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/[0.04] via-amber-400/[0.07] to-red-500/[0.04]" />

          <div className="relative">
            <div className="mb-5 flex justify-center">
              <div className="rounded-2xl border border-amber-300/25 p-4 text-amber-200">
                <ShieldCheck size={30} />
              </div>
            </div>

            <h2 className="text-2xl font-black sm:text-3xl">
              Prepare today.
              <span className="text-amber-300"> Protect tomorrow.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/45">
              An emergency fund gives you financial breathing room when
              life doesn't go according to plan. Start small, stay
              consistent and build your safety net.
            </p>
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap justify-between gap-3 text-xs text-white/30">
          <span>© RupeeWise · Your financial safety starts here.</span>
          <span>Estimates exclude interest and investment returns.</span>
        </footer>
      </div>
    </main>
  );
}
