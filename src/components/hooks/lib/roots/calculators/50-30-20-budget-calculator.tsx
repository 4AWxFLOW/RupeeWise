
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Wallet,
  Home,
  ShoppingBag,
  PiggyBank,
  TrendingUp,
  Sparkles,
  IndianRupee,
  Target,
  CircleCheck,
  Activity,
  Coins,
  Zap,
  ArrowUpRight,
  CircleDollarSign,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/50-30-20-budget-calculator",
)({
  component: FiftyThirtyTwentyPage,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function Ring({
  value,
  color,
  label,
  size = 112,
}: {
  value: number;
  color: string;
  label: string;
  size?: number;
}) {
  const radius = 43;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(value, 0), 100);
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" className="size-full -rotate-90 overflow-visible">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-current opacity-10"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${color} transition-all duration-1000 ease-out`}
          style={{
            filter: "drop-shadow(0 0 5px currentColor)",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-black tabular-nums">
          {value.toFixed(1)}%
        </span>
        <span className="mt-0.5 text-[9px] font-bold tracking-[0.16em] text-muted-foreground">
          {label}
        </span>
      </div>
    </div>
  );
}

function FiftyThirtyTwentyPage() {
  const [income, setIncome] = useState(50000);
  const [needs, setNeeds] = useState(25000);
  const [wants, setWants] = useState(15000);
  const [savings, setSavings] = useState(10000);

  const totals = useMemo(() => {
    const total = needs + wants + savings;

    return {
      total,
      remaining: income - total,
      recommendedNeeds: income * 0.5,
      recommendedWants: income * 0.3,
      recommendedSavings: income * 0.2,
      needsDifference: needs - income * 0.5,
      wantsDifference: wants - income * 0.3,
      savingsDifference: savings - income * 0.2,
      needsPercent: income > 0 ? (needs / income) * 100 : 0,
      wantsPercent: income > 0 ? (wants / income) * 100 : 0,
      savingsPercent: income > 0 ? (savings / income) * 100 : 0,
      allocatedPercent: income > 0 ? (total / income) * 100 : 0,
    };
  }, [income, needs, wants, savings]);

  const reset = () => {
    setIncome(50000);
    setNeeds(25000);
    setWants(15000);
    setSavings(10000);
  };

  const categories = [
    {
      title: "Needs",
      subtitle: "Essential monthly expenses",
      target: "50%",
      recommended: totals.recommendedNeeds,
      difference: totals.needsDifference,
      icon: Home,
      color: "text-emerald-400",
      bar: "bg-emerald-400",
      value: needs,
      setter: setNeeds,
      percent: totals.needsPercent,
      glow: "rgba(52,211,153,.18)",
    },
    {
      title: "Wants",
      subtitle: "Lifestyle and personal spending",
      target: "30%",
      recommended: totals.recommendedWants,
      difference: totals.wantsDifference,
      icon: ShoppingBag,
      color: "text-sky-400",
      bar: "bg-sky-400",
      value: wants,
      setter: setWants,
      percent: totals.wantsPercent,
      glow: "rgba(56,189,248,.18)",
    },
    {
      title: "Savings",
      subtitle: "Savings and investments",
      target: "20%",
      recommended: totals.recommendedSavings,
      difference: totals.savingsDifference,
      icon: PiggyBank,
      color: "text-violet-400",
      bar: "bg-violet-400",
      value: savings,
      setter: setSavings,
      percent: totals.savingsPercent,
      glow: "rgba(167,139,250,.2)",
    },
  ];

  const recommended = [
    {
      name: "Needs",
      percent: "50%",
      amount: totals.recommendedNeeds,
      icon: Home,
      color: "text-emerald-400",
      bar: "bg-emerald-400",
    },
    {
      name: "Wants",
      percent: "30%",
      amount: totals.recommendedWants,
      icon: ShoppingBag,
      color: "text-sky-400",
      bar: "bg-sky-400",
    },
    {
      name: "Savings",
      percent: "20%",
      amount: totals.recommendedSavings,
      icon: PiggyBank,
      color: "text-violet-400",
      bar: "bg-violet-400",
    },
  ];

  return (
    <main className="rw-page relative min-h-screen overflow-hidden bg-transparent text-foreground">
      <style>{`
        .rw-page {
          isolation: isolate;
        }

        @keyframes rw-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes rw-orbit-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes rw-float {
          0%, 100% { transform: translate3d(0,0,0) rotate(0deg); }
          50% { transform: translate3d(0,-22px,0) rotate(7deg); }
        }

        @keyframes rw-aurora {
          0%, 100% { transform: translate3d(-5%,0,0) scale(1); opacity: .35; }
          50% { transform: translate3d(7%,-5%,0) scale(1.16); opacity: .65; }
        }

        @keyframes rw-flow {
          0% { stroke-dashoffset: 900; }
          100% { stroke-dashoffset: 0; }
        }

        @keyframes rw-particle {
          0% { transform: translateY(35px) scale(.4); opacity: 0; }
          20% { opacity: .8; }
          80% { opacity: .8; }
          100% { transform: translateY(-65px) scale(1.2); opacity: 0; }
        }

        @keyframes rw-enter {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes rw-pulse {
          0%, 100% { opacity: .45; transform: scale(.96); }
          50% { opacity: 1; transform: scale(1.05); }
        }

        @keyframes rw-scan {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(220%); }
        }

        @keyframes rw-twinkle {
          0%, 100% { opacity: .2; }
          50% { opacity: .95; }
        }

        .rw-orbit { animation: rw-orbit 32s linear infinite; }
        .rw-orbit-reverse { animation: rw-orbit-reverse 25s linear infinite; }
        .rw-float { animation: rw-float 7s ease-in-out infinite; }
        .rw-aurora { animation: rw-aurora 12s ease-in-out infinite; }
        .rw-flow { stroke-dasharray: 900; animation: rw-flow 12s linear infinite; }
        .rw-particle { animation: rw-particle 7s ease-in-out infinite; }
        .rw-enter { animation: rw-enter .8s cubic-bezier(.2,.7,.2,1) both; }
        .rw-pulse { animation: rw-pulse 4s ease-in-out infinite; }
        .rw-twinkle { animation: rw-twinkle 3s ease-in-out infinite; }

        .rw-delay-1 { animation-delay: .12s; }
        .rw-delay-2 { animation-delay: .24s; }
        .rw-delay-3 { animation-delay: .36s; }
        .rw-delay-4 { animation-delay: .48s; }

        .rw-glassless {
          background: transparent !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }

        .rw-input {
          background: transparent !important;
          color: inherit;
          outline: none;
        }

        .rw-input:focus {
          box-shadow: 0 2px 0 currentColor;
        }

        .rw-hover {
          transition: transform .35s ease, filter .35s ease;
        }

        .rw-hover:hover {
          transform: translateY(-5px);
          filter: drop-shadow(0 10px 24px rgba(139,92,246,.12));
        }

        .rw-shine {
          position: relative;
          overflow: hidden;
        }

        .rw-shine::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 35%;
          pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.12), transparent);
          transform: translateX(-150%);
          animation: rw-scan 7s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .rw-orbit, .rw-orbit-reverse, .rw-float, .rw-aurora,
          .rw-flow, .rw-particle, .rw-enter, .rw-pulse,
          .rw-twinkle, .rw-shine::after {
            animation: none !important;
          }
          .rw-hover { transition: none; }
        }
      `}</style>

      {/* Cinematic background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="rw-aurora absolute -left-48 -top-40 size-[600px] rounded-full bg-emerald-500/10 blur-[130px]" />
        <div
          className="rw-aurora absolute -right-48 top-[20%] size-[650px] rounded-full bg-violet-500/10 blur-[140px]"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="rw-aurora absolute bottom-[-200px] left-[25%] size-[600px] rounded-full bg-sky-500/10 blur-[140px]"
          style={{ animationDelay: "5s" }}
        />

        <div className="rw-orbit absolute -right-48 top-20 size-[560px] rounded-full border border-dashed border-violet-400/10" />
        <div className="rw-orbit-reverse absolute -right-28 top-40 size-[400px] rounded-full border border-emerald-400/10" />
        <div className="rw-orbit absolute -left-64 top-[45%] size-[500px] rounded-full border border-dashed border-sky-400/10" />

        <svg
          className="absolute left-0 top-[18%] h-[620px] w-full opacity-40"
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-100 300 C150 50 260 500 520 300 S900 50 1120 280 S1350 480 1540 180"
            stroke="#34d399"
            strokeWidth="1.4"
            className="rw-flow"
          />
          <path
            d="M-100 340 C150 90 260 540 520 340 S900 90 1120 320 S1350 520 1540 220"
            stroke="#8b5cf6"
            strokeWidth="1.2"
            className="rw-flow"
            style={{ animationDelay: "2.5s" }}
          />
          <path
            d="M-100 260 C150 10 260 460 520 260 S900 10 1120 240 S1350 440 1540 140"
            stroke="#38bdf8"
            strokeWidth="1"
            className="rw-flow"
            style={{ animationDelay: "5s" }}
          />
        </svg>

        {Array.from({ length: 30 }).map((_, index) => (
          <span
            key={index}
            className="rw-particle absolute size-1 rounded-full bg-emerald-300 shadow-[0_0_12px_3px_rgba(52,211,153,.45)]"
            style={{
              left: `${(index * 31 + 7) % 100}%`,
              top: `${(index * 47 + 13) % 100}%`,
              animationDelay: `${(index % 8) * 0.7}s`,
              animationDuration: `${5 + (index % 5)}s`,
            }}
          />
        ))}

        <div className="rw-float absolute left-[6%] top-[28%] text-emerald-400/15">
          <IndianRupee size={65} />
        </div>
        <div className="rw-float absolute right-[9%] top-[20%] text-violet-400/15">
          <Coins size={65} />
        </div>
        <div className="rw-float absolute right-[15%] bottom-[15%] text-sky-400/15">
          <Target size={78} strokeWidth={1} />
        </div>
        <div className="rw-float absolute left-[13%] bottom-[12%] text-violet-400/15">
          <PiggyBank size={60} />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:py-14">
        <Link
          to="/calculators/budget-expenses"
          className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-emerald-400"
        >
          <ArrowLeft size={17} />
          Back to Budget & Expenses
        </Link>

        {/* Hero */}
        <section className="rw-enter mb-16">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/30 px-4 py-2 text-xs font-bold tracking-[.18em] text-violet-400">
            <Sparkles size={15} className="rw-pulse" />
            INTELLIGENT MONEY MANAGEMENT
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="mb-4 text-sm font-bold tracking-[.3em] text-emerald-400">
                CONTROL YOUR CASHFLOW
              </p>
              <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Master your
                <span className="block bg-gradient-to-r from-emerald-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                  money flow.
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                A smarter way to balance your lifestyle, manage essentials
                and build wealth. Give every rupee a direction with the
                50/30/20 rule.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  <span className="rw-pulse size-2 rounded-full bg-emerald-400" />
                  Live budget engine
                </div>
                <span className="text-muted-foreground/40">|</span>
                <span className="text-sm text-muted-foreground">
                  Real-time calculations
                </span>
              </div>
            </div>

            {/* Hero financial orbit */}
            <div className="relative mx-auto flex aspect-square w-full max-w-[350px] items-center justify-center">
              <div className="rw-orbit absolute inset-0 rounded-full border border-dashed border-emerald-400/30" />
              <div className="rw-orbit-reverse absolute inset-[9%] rounded-full border border-violet-400/25" />
              <div className="rw-orbit absolute inset-[19%] rounded-full border border-sky-400/20" />

              <div className="rw-pulse absolute inset-[24%] rounded-full bg-emerald-400/10 blur-2xl" />

              <div className="relative flex size-40 flex-col items-center justify-center rounded-full border border-emerald-400/30">
                <div className="rw-pulse absolute inset-0 rounded-full border border-emerald-400/20" />
                <CircleDollarSign size={39} className="text-emerald-400" />
                <p className="mt-2 text-2xl font-black">₹</p>
                <p className="text-[10px] font-bold tracking-[.2em] text-muted-foreground">
                  MONEY FLOW
                </p>
              </div>

              <div className="rw-float absolute left-[3%] top-[20%] flex size-12 items-center justify-center rounded-full border border-emerald-400/30 text-emerald-400">
                <Home size={20} />
              </div>
              <div
                className="rw-float absolute right-[2%] top-[28%] flex size-12 items-center justify-center rounded-full border border-sky-400/30 text-sky-400"
                style={{ animationDelay: "1.5s" }}
              >
                <ShoppingBag size={20} />
              </div>
              <div
                className="rw-float absolute bottom-[12%] left-[44%] flex size-12 items-center justify-center rounded-full border border-violet-400/30 text-violet-400"
                style={{ animationDelay: "2.5s" }}
              >
                <PiggyBank size={20} />
              </div>

              <span className="rw-twinkle absolute left-[18%] top-[45%] size-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_3px_rgba(52,211,153,.8)]" />
              <span className="rw-twinkle absolute right-[17%] bottom-[38%] size-1.5 rounded-full bg-violet-300 shadow-[0_0_12px_3px_rgba(167,139,250,.8)]" />
            </div>
          </div>
        </section>

        {/* Income */}
        <section className="rw-enter rw-delay-1 mb-14 border-y border-emerald-400/25 py-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-emerald-400/35 p-3 text-emerald-400">
                <Wallet size={27} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Your monthly income</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Take-home income after tax
                </p>
              </div>
            </div>
            <span className="text-xs font-bold tracking-[.2em] text-emerald-400">
              LIVE INPUT
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-4xl font-black text-emerald-400">₹</span>
            <input
              type="number"
              min="0"
              value={income}
              onChange={(e) => setIncome(Math.max(0, Number(e.target.value)))}
              className="rw-input w-full max-w-sm border-b-2 border-emerald-400/50 py-2 text-3xl font-black transition focus:border-emerald-400"
            />
          </div>
        </section>

        {/* Allocation */}
        <section className="rw-enter rw-delay-2 mb-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold tracking-[.25em] text-violet-400">
                THE GOLDEN FORMULA
              </p>
              <h2 className="text-3xl font-black sm:text-4xl">
                Your ideal allocation
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                A balanced approach to every rupee you earn.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Activity size={16} className="text-emerald-400" />
              Dynamic allocation
            </div>
          </div>

          <div className="grid gap-9 md:grid-cols-3">
            {recommended.map((item, index) => {
              const Icon = item.icon;
              const target = index === 0 ? 50 : index === 1 ? 30 : 20;

              return (
                <div
                  key={item.name}
                  className={`rw-hover rw-shine border-b border-current/25 py-7 ${item.color}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon size={23} />
                      <span className="font-bold">{item.name}</span>
                    </div>
                    <span className="text-2xl font-black">{item.percent}</span>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold tracking-widest text-muted-foreground">
                        RECOMMENDED
                      </p>
                      <p className="mt-3 text-2xl font-black text-foreground">
                        {formatINR(item.amount)}
                      </p>
                    </div>
                    <Ring
                      value={target}
                      color={item.color}
                      label="TARGET"
                      size={100}
                    />
                  </div>

                  <div className="mt-7 h-1 overflow-hidden rounded-full bg-current/10">
                    <div
                      className={`h-full rounded-full ${item.bar} transition-all duration-1000`}
                      style={{ width: item.percent }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Actual budget editor */}
        <section className="rw-enter rw-delay-3 border-y border-violet-400/25 py-9">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="text-xs font-bold tracking-[.25em] text-violet-400">
                PERSONAL CASHFLOW
              </p>
              <h2 className="mt-2 text-3xl font-black">
                Where does it go?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                Enter your actual monthly spending. Watch your money
                distribution update instantly.
              </p>
            </div>

            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:border-violet-400 hover:text-violet-400"
            >
              <RotateCcw size={16} />
              Reset values
            </button>
          </div>

          <div className="mt-10 space-y-12">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="rw-enter"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
                    <div>
                      <div className="flex items-center gap-3">
                        <div
                          className={`rounded-xl border border-current/30 p-3 ${category.color}`}
                          style={{ boxShadow: `0 0 25px ${category.glow}` }}
                        >
                          <Icon size={23} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">
                            {category.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <span className={`text-2xl font-black ${category.color}`}>
                          ₹
                        </span>
                        <input
                          type="number"
                          min="0"
                          value={category.value}
                          onChange={(e) =>
                            category.setter(
                              Math.max(0, Number(e.target.value)),
                            )
                          }
                          className={`rw-input w-full max-w-xs border-b border-border py-2 text-2xl font-black transition focus:border-current ${category.color}`}
                        />
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                        <span>Actual spending</span>
                        <span>{category.percent.toFixed(1)}% of income</span>
                      </div>

                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-current/10">
                        <div
                          className={`h-full rounded-full ${category.bar} transition-all duration-700 ease-out`}
                          style={{
                            width: `${Math.min(category.percent, 100)}%`,
                            boxShadow: `0 0 14px ${category.glow}`,
                          }}
                        />
                      </div>

                      <p className="mt-3 text-sm text-muted-foreground">
                        {category.difference > 0
                          ? `${formatINR(category.difference)} above recommended budget`
                          : category.difference < 0
                            ? `${formatINR(Math.abs(category.difference))} below recommended budget`
                            : "Exactly on your recommended budget"}
                      </p>
                    </div>

                    <div className="flex items-center gap-5 md:pl-8">
                      <div className="text-right">
                        <p className="text-xs font-bold tracking-wider text-muted-foreground">
                          TARGET
                        </p>
                        <p className="mt-1 text-xl font-black">
                          {category.target}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {formatINR(category.recommended)}
                        </p>
                      </div>
                      <Ring
                        value={category.percent}
                        color={category.color}
                        label="ACTUAL"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Summary */}
        <section className="rw-enter rw-delay-4 mt-16">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-[.25em] text-emerald-400">
              YOUR FINANCIAL PICTURE
            </p>
            <h2 className="mt-2 text-3xl font-black">Money snapshot</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rw-hover border-l-2 border-sky-400 py-3 pl-5">
              <div className="flex items-center gap-2 text-sky-400">
                <Wallet size={18} />
                <p className="text-xs font-bold tracking-widest">ALLOCATED</p>
              </div>
              <p className="mt-4 text-2xl font-black">
                {formatINR(totals.total)}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Total monthly distribution
              </p>
            </div>

            <div
              className={`rw-hover border-l-2 py-3 pl-5 ${totals.remaining >= 0 ? "border-emerald-400" : "border-rose-400"}`}
            >
              <div className={`flex items-center gap-2 ${totals.remaining >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                <Coins size={18} />
                <p className="text-xs font-bold tracking-widest">BALANCE</p>
              </div>
              <p className="mt-4 text-2xl font-black">
                {formatINR(totals.remaining)}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {totals.remaining >= 0 ? "Money left after allocation" : "You are over budget"}
              </p>
            </div>

            <div className="rw-hover border-l-2 border-violet-400 py-3 pl-5">
              <div className="flex items-center gap-2 text-violet-400">
                <TrendingUp size={18} />
                <p className="text-xs font-bold tracking-widest">SAVINGS RATE</p>
              </div>
              <p className="mt-4 text-2xl font-black text-violet-400">
                {income > 0 ? `${totals.savingsPercent.toFixed(1)}%` : "0%"}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Your actual savings percentage
              </p>
            </div>
          </div>
        </section>

        {/* Insight */}
        <section className="rw-enter mt-16 border-y border-violet-400/25 py-9">
          <div className="flex flex-wrap items-start gap-5">
            <div className="rounded-2xl border border-violet-400/30 p-3 text-violet-400">
              <Sparkles size={26} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold tracking-[.22em] text-violet-400">
                RUPWISE SMART INSIGHT
              </p>
              <h2 className="mt-2 text-2xl font-black">
                Your budget analysis
              </h2>
              <p className="mt-4 max-w-3xl leading-8 text-muted-foreground">
                {income <= 0
                  ? "Enter your monthly income to unlock your budget analysis."
                  : totals.remaining < 0
                    ? `Your allocations exceed your income by ${formatINR(Math.abs(totals.remaining))}. Consider reducing expenses to bring your budget within your income.`
                    : totals.savingsPercent >= 20
                      ? "Great work! Your savings allocation meets or exceeds the recommended 20% target. Keep building your financial future."
                      : `Your savings rate is ${totals.savingsPercent.toFixed(1)}%. Try increasing it towards the recommended 20% target to strengthen your financial position.`}
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <CircleCheck size={17} />
                Keep reviewing your budget every month
              </div>
            </div>
            <div className="rw-float hidden text-violet-400/50 sm:block">
              <ArrowUpRight size={40} />
            </div>
          </div>
        </section>

        {/* Footer actions */}
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/calculators/budget-expenses"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold transition hover:border-violet-400 hover:text-violet-400"
          >
            <ArrowLeft size={17} />
            All budget tools
          </Link>

          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 px-5 py-3 font-semibold text-violet-400 transition hover:border-violet-400 hover:shadow-[0_0_25px_rgba(167,139,250,.18)]"
          >
            Reset calculator
            <ArrowRight size={17} />
          </button>
        </div>

        <footer className="mt-16 border-t border-border pt-7 text-center text-xs leading-6 text-muted-foreground">
          The 50/30/20 rule is a general budgeting guideline. Adjust the
          allocation to suit your actual expenses, financial priorities and
          goals.
          <p className="mt-2">© RupeeWise · Make your money work smarter.</p>
        </footer>
      </div>
    </main>
  );
}

