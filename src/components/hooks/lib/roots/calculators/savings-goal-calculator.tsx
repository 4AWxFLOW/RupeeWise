
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock3,
  Gem,
  Goal,
  PiggyBank,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/savings-goal-calculator")({
  component: SavingsGoalCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const getFutureDate = (months: number) => {
  const date = new Date();
  date.setMonth(date.getMonth() + months);
  return date.toISOString().slice(0, 10);
};

const getMonthsRemaining = (dateValue: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(target.getTime()) || target <= today) return 0;

  const months =
    (target.getFullYear() - today.getFullYear()) * 12 +
    target.getMonth() -
    today.getMonth();

  const extraMonth = target.getDate() > today.getDate() ? 1 : 0;
  return Math.max(1, months + extraMonth);
};

function SavingsGoalCalculator() {
  const [goalName, setGoalName] = useState("My Dream Goal");
  const [goalAmount, setGoalAmount] = useState(500000);
  const [savedAmount, setSavedAmount] = useState(125000);
  const [monthlySaving, setMonthlySaving] = useState(15000);
  const [targetDate, setTargetDate] = useState(getFutureDate(12));

  const result = useMemo(() => {
    const goal = Math.max(0, goalAmount);
    const saved = Math.max(0, savedAmount);
    const monthly = Math.max(0, monthlySaving);

    const remaining = Math.max(0, goal - saved);
    const progress =
      goal > 0 ? Math.min(100, (saved / goal) * 100) : 0;

    const months = getMonthsRemaining(targetDate);
    const requiredMonthly = months > 0 ? remaining / months : remaining;
    const difference = monthly - requiredMonthly;

    const estimatedMonths =
      remaining <= 0
        ? 0
        : monthly > 0
          ? Math.ceil(remaining / monthly)
          : null;

    const estimatedDate =
      estimatedMonths !== null
        ? new Date(
            new Date().getFullYear(),
            new Date().getMonth() + estimatedMonths,
            1,
          )
        : null;

    return {
      remaining,
      progress,
      months,
      requiredMonthly,
      difference,
      estimatedMonths,
      estimatedDate,
    };
  }, [goalAmount, savedAmount, monthlySaving, targetDate]);

  const resetCalculator = () => {
    setGoalName("My Dream Goal");
    setGoalAmount(500000);
    setSavedAmount(125000);
    setMonthlySaving(15000);
    setTargetDate(getFutureDate(12));
  };

  const updateNumber = (
    value: string,
    setter: (value: number) => void,
  ) => {
    setter(Math.max(0, Number(value) || 0));
  };

  const moneyInput = (
    label: string,
    value: number,
    setter: (value: number) => void,
    description: string,
    icon: React.ReactNode,
  ) => (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-white/85">
        <span className="text-cyan-300">{icon}</span>
        {label}
      </span>
      <div className="flex items-center rounded-2xl border border-white/15 bg-white/[0.035] px-4 transition-all duration-300 focus-within:border-cyan-300/70 focus-within:shadow-[0_0_25px_rgba(34,211,238,0.10)]">
        <span className="mr-2 text-lg font-semibold text-purple-300">₹</span>
        <input
          type="number"
          min="0"
          value={value}
          onChange={(event) => updateNumber(event.target.value, setter)}
          className="w-full bg-transparent py-4 text-lg font-bold text-white outline-none"
        />
      </div>
      <span className="mt-2 block text-xs text-white/40">{description}</span>
    </label>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080817] text-white">
      <style>{`
        @keyframes vaultFloat {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        @keyframes orbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbitReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: .35; transform: scale(.95); }
          50% { opacity: .8; transform: scale(1.08); }
        }
        @keyframes lightTravel {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(250%); }
        }
        @keyframes particleRise {
          0% { transform: translateY(30px); opacity: 0; }
          30% { opacity: .7; }
          100% { transform: translateY(-100px); opacity: 0; }
        }
        .vault-float { animation: vaultFloat 6s ease-in-out infinite; }
        .orbit-spin { animation: orbitSpin 22s linear infinite; }
        .orbit-reverse { animation: orbitReverse 16s linear infinite; }
        .pulse-glow { animation: pulseGlow 4s ease-in-out infinite; }
        .light-travel { animation: lightTravel 5s ease-in-out infinite; }
        .particle-rise { animation: particleRise 6s ease-in-out infinite; }
        .glass-line {
          background: linear-gradient(90deg, transparent, rgba(192,132,252,.8), rgba(34,211,238,.8), transparent);
        }
      `}</style>

      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-purple-700/20 blur-[130px]" />
        <div className="absolute -right-40 top-[30%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute bottom-0 left-[35%] h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.12]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }} />

        {Array.from({ length: 14 }).map((_, index) => (
          <span
            key={index}
            className="particle-rise absolute h-1 w-1 rounded-full bg-cyan-200"
            style={{
              left: `${(index * 37 + 8) % 100}%`,
              top: `${(index * 19 + 35) % 100}%`,
              animationDelay: `${index * 0.45}s`,
              opacity: 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8">
        {/* Navigation */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/55 transition hover:text-cyan-300"
          >
            <ArrowLeft size={17} />
            Back to calculators
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-purple-400/25 px-4 py-2 text-xs font-semibold tracking-widest text-purple-200">
            <Sparkles size={14} className="text-cyan-300" />
            RUPEEWISE · TOOL 04
          </div>
        </div>

        {/* Hero */}
        <section className="mb-16 grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 px-4 py-2 text-xs font-semibold tracking-wider text-cyan-200">
              <Target size={14} />
              TURN YOUR DREAM INTO A PLAN
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.12] tracking-tight sm:text-6xl">
              Every big dream
              <br />
              starts with a{" "}
              <span className="bg-gradient-to-r from-purple-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                savings goal.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/55">
              Set your target, track your progress and discover exactly how
              much you need to save every month to make it happen.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/65">
              <span className="flex items-center gap-2">
                <Check size={15} className="text-cyan-300" />
                Goal tracking
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-cyan-300" />
                Monthly planning
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-cyan-300" />
                Progress insights
              </span>
            </div>
          </div>

          {/* Animated savings vault */}
          <div className="relative mx-auto flex h-[330px] w-full max-w-[390px] items-center justify-center">
            <div className="pulse-glow absolute h-64 w-64 rounded-full bg-purple-500/20 blur-[65px]" />

            <div className="orbit-spin absolute h-[300px] w-[300px] rounded-full border border-dashed border-purple-300/25">
              <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_25px_#67e8f9]" />
            </div>

            <div className="orbit-reverse absolute h-[245px] w-[245px] rounded-full border border-cyan-300/20">
              <span className="absolute -right-1 top-1/2 h-3 w-3 rounded-full bg-purple-300 shadow-[0_0_20px_#c084fc]" />
            </div>

            <div className="vault-float relative flex h-48 w-48 items-center justify-center rounded-full border border-purple-300/40 bg-gradient-to-br from-purple-500/20 via-[#17152e] to-cyan-500/10 shadow-[0_0_80px_rgba(139,92,246,.25)]">
              <div className="absolute inset-3 rounded-full border border-white/10" />
              <div className="absolute inset-7 rounded-full border border-cyan-300/20" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-200/30 bg-gradient-to-br from-purple-500/30 to-cyan-500/20 shadow-[0_0_45px_rgba(34,211,238,.25)]">
                <PiggyBank size={48} strokeWidth={1.3} className="text-cyan-200" />
              </div>
              <span className="absolute -right-2 top-7 rounded-xl border border-cyan-300/30 bg-[#101027] p-2 text-cyan-200">
                <Gem size={19} />
              </span>
              <span className="absolute -bottom-1 left-4 rounded-xl border border-purple-300/30 bg-[#101027] p-2 text-purple-200">
                <Zap size={17} />
              </span>
            </div>

            <div className="absolute bottom-0 rounded-full border border-white/10 px-5 py-2 text-xs tracking-[0.2em] text-white/45">
              DREAMS IN PROGRESS
            </div>
          </div>
        </section>

        {/* Main calculator */}
        <section className="grid gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div className="relative">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-purple-300">
                  YOUR PERSONAL PLAN
                </p>
                <h2 className="mt-2 text-2xl font-bold">Set your savings goal</h2>
              </div>
              <button
                onClick={resetCalculator}
                className="flex items-center gap-2 text-sm text-white/45 transition hover:text-cyan-300"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            <div className="space-y-7">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-white/85">
                  <Goal size={15} className="mr-2 inline text-purple-300" />
                  What are you saving for?
                </span>
                <input
                  value={goalName}
                  onChange={(event) => setGoalName(event.target.value)}
                  placeholder="e.g. New car, dream vacation..."
                  className="w-full border-b border-white/20 bg-transparent py-3 text-lg font-semibold text-white outline-none transition focus:border-cyan-300"
                />
              </label>

              {moneyInput(
                "Your target amount",
                goalAmount,
                setGoalAmount,
                "The total amount you want to save",
                <Target size={17} />,
              )}

              {moneyInput(
                "Already saved",
                savedAmount,
                setSavedAmount,
                "Your current savings towards this goal",
                <Wallet size={17} />,
              )}

              {moneyInput(
                "Monthly savings",
                monthlySaving,
                setMonthlySaving,
                "How much you can put aside every month",
                <TrendingUp size={17} />,
              )}

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-white/85">
                  <CalendarDays size={17} className="text-purple-300" />
                  When do you want to achieve this goal?
                </span>
                <input
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={targetDate}
                  onChange={(event) => setTargetDate(event.target.value)}
                  className="w-full rounded-2xl border border-white/15 bg-transparent px-4 py-4 text-white outline-none transition focus:border-cyan-300 [color-scheme:dark]"
                />
                <span className="mt-2 block text-xs text-white/40">
                  Choose your target completion date
                </span>
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="relative border-l border-white/10 pl-0 lg:pl-10">
            <div className="mb-8">
              <p className="text-xs font-bold tracking-[0.25em] text-cyan-300">
                YOUR GOAL DASHBOARD
              </p>
              <h2 className="mt-2 text-2xl font-bold">Your savings journey</h2>
            </div>

            {/* Progress ring */}
            <div className="mb-9 flex flex-col items-center justify-center">
              <div className="relative flex h-64 w-64 items-center justify-center">
                <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full -rotate-90">
                  <circle
                    cx="110"
                    cy="110"
                    r="91"
                    fill="none"
                    stroke="rgba(255,255,255,.08)"
                    strokeWidth="9"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="91"
                    fill="none"
                    stroke="url(#savingsGradient)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 91}`}
                    strokeDashoffset={`${2 * Math.PI * 91 * (1 - result.progress / 100)}`}
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="savingsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#c084fc" />
                      <stop offset="55%" stopColor="#818cf8" />
                      <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="text-center">
                  <p className="text-xs font-semibold tracking-[0.2em] text-white/40">
                    COMPLETED
                  </p>
                  <p className="mt-2 text-5xl font-black tracking-tight text-white">
                    {result.progress.toFixed(1)}
                    <span className="text-2xl text-cyan-300">%</span>
                  </p>
                  <p className="mt-2 text-sm text-white/45">of your dream goal</p>
                </div>
              </div>

              <p className="mt-1 text-sm text-white/55">
                {formatINR(savedAmount)} saved of {formatINR(goalAmount)}
              </p>
            </div>

            {/* Key numbers */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-7">
              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/45">
                  <CircleDollarSign size={15} className="text-purple-300" />
                  REMAINING
                </div>
                <p className="text-2xl font-bold text-white">
                  {formatINR(result.remaining)}
                </p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/45">
                  <CalendarDays size={15} className="text-cyan-300" />
                  TIME LEFT
                </div>
                <p className="text-2xl font-bold text-white">
                  {result.months > 0 ? `${result.months} months` : "Due"}
                </p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/45">
                  <TrendingUp size={15} className="text-cyan-300" />
                  REQUIRED / MONTH
                </div>
                <p className="text-2xl font-bold text-cyan-200">
                  {formatINR(result.requiredMonthly)}
                </p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/45">
                  <Clock3 size={15} className="text-purple-300" />
                  AT YOUR CURRENT PACE
                </div>
                <p className="text-2xl font-bold text-purple-200">
                  {result.estimatedMonths === null
                    ? "Not set"
                    : result.estimatedMonths === 0
                      ? "Achieved!"
                      : `${result.estimatedMonths} months`}
                </p>
              </div>
            </div>

            {/* Insight */}
            <div className="relative mt-9 overflow-hidden border-y border-purple-300/20 py-6">
              <div className="light-travel absolute left-0 top-0 h-px w-1/3 glass-line" />
              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-purple-300/25 p-3 text-purple-200">
                  <Sparkles size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-white">Your savings insight</h3>
                  <p className="mt-2 text-sm leading-7 text-white/55">
                    {result.remaining <= 0
                      ? "Amazing! You have already reached your savings target. Time to celebrate your achievement!"
                      : result.months <= 0
                        ? "Your target date has arrived or passed. Choose a future date to calculate a monthly savings plan."
                        : monthlySaving >= result.requiredMonthly
                          ? `You're on track! Saving ${formatINR(monthlySaving)} per month is enough to reach your goal on time.`
                          : `You need ${formatINR(Math.max(0, result.requiredMonthly - monthlySaving))} more per month to reach your target by your chosen date.`}
                  </p>
                </div>
              </div>
            </div>

            {result.estimatedDate && result.remaining > 0 && monthlySaving > 0 && (
              <div className="mt-5 flex items-center gap-3 text-sm text-white/50">
                <ArrowUpRight size={17} className="text-cyan-300" />
                Estimated completion:{" "}
                <span className="font-semibold text-cyan-200">
                  {result.estimatedDate.toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Bottom motivation */}
        <section className="relative mt-20 overflow-hidden border-y border-white/10 py-10 text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.04] via-cyan-500/[0.06] to-blue-500/[0.04]" />
          <div className="relative">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full border border-cyan-300/25 p-3 text-cyan-200">
                <Gem size={25} />
              </div>
            </div>
            <h2 className="text-2xl font-black sm:text-3xl">
              Small savings.{" "}
              <span className="bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
                Big possibilities.
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/45">
              Consistency is more powerful than perfection. Keep saving,
              keep progressing and make your next big dream a reality.
            </p>
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-white/30">
          <span>© RupeeWise · Plan smarter, save better.</span>
          <span>Calculations are estimates and exclude interest or investment returns.</span>
        </footer>
      </div>
    </main>
  );
}
