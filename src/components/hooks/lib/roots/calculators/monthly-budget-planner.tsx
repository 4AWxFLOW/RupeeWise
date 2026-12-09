import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Wallet,
  House,
  ShoppingBasket,
  Lightbulb,
  Car,
  ShoppingBag,
  HeartPulse,
  GraduationCap,
  CircleDollarSign,
  PiggyBank,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Sparkles,
  IndianRupee,
  ArrowUpRight,
  Coins,
} from "lucide-react";

export const Route = createFileRoute("/calculators/monthly-budget-planner")({
  component: MonthlyBudgetPlanner,
});

const initialExpenses = [
  { id: "rent", name: "Rent & Housing", icon: House, amount: 0, color: "text-emerald-400" },
  { id: "groceries", name: "Groceries & Food", icon: ShoppingBasket, amount: 0, color: "text-amber-400" },
  { id: "utilities", name: "Bills & Utilities", icon: Lightbulb, amount: 0, color: "text-cyan-400" },
  { id: "travel", name: "Travel & Transport", icon: Car, amount: 0, color: "text-sky-400" },
  { id: "shopping", name: "Shopping & Lifestyle", icon: ShoppingBag, amount: 0, color: "text-pink-400" },
  { id: "health", name: "Health & Medical", icon: HeartPulse, amount: 0, color: "text-rose-400" },
  { id: "education", name: "Education", icon: GraduationCap, amount: 0, color: "text-violet-400" },
  { id: "other", name: "Other Expenses", icon: CircleDollarSign, amount: 0, color: "text-orange-400" },
];

const particles = [
  { x: "8%", y: "12%", delay: "0s", size: "5px" },
  { x: "22%", y: "32%", delay: "1s", size: "4px" },
  { x: "40%", y: "18%", delay: "2s", size: "6px" },
  { x: "62%", y: "35%", delay: "0.5s", size: "4px" },
  { x: "78%", y: "14%", delay: "1.5s", size: "5px" },
  { x: "91%", y: "48%", delay: "2.5s", size: "6px" },
  { x: "14%", y: "72%", delay: "1.2s", size: "5px" },
  { x: "35%", y: "85%", delay: "0.8s", size: "4px" },
  { x: "68%", y: "78%", delay: "1.8s", size: "5px" },
  { x: "86%", y: "91%", delay: "2.2s", size: "4px" },
];

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function MonthlyBudgetPlanner() {
  const [income, setIncome] = useState("50000");
  const [expenses, setExpenses] = useState(initialExpenses);

  const totalIncome = Math.max(0, Number(income) || 0);

  const totalExpenses = useMemo(
    () => expenses.reduce((total, item) => total + item.amount, 0),
    [expenses]
  );

  const remaining = totalIncome - totalExpenses;
  const savingsPercentage =
    totalIncome > 0 ? (remaining / totalIncome) * 100 : 0;
  const spendingPercentage =
    totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;

  const updateExpense = (id: string, value: string) => {
    const amount = Math.max(0, Number(value) || 0);

    setExpenses((current) =>
      current.map((item) =>
        item.id === id ? { ...item, amount } : item
      )
    );
  };

  const resetPlanner = () => {
    setIncome("50000");
    setExpenses(initialExpenses);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <style>{`
        @keyframes rw-orbit-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes rw-orbit-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes rw-coin-float {
          0%, 100% {
            transform: translateY(0) rotate(-12deg);
          }
          50% {
            transform: translateY(-35px) rotate(12deg);
          }
        }

        @keyframes rw-coin-float-two {
          0%, 100% {
            transform: translateY(0) rotate(10deg);
          }
          50% {
            transform: translateY(28px) rotate(-10deg);
          }
        }

        @keyframes rw-particle {
          0%, 100% {
            opacity: .12;
            transform: translateY(0) scale(.7);
          }
          50% {
            opacity: .9;
            transform: translateY(-35px) scale(1.4);
          }
        }

        @keyframes rw-wave {
          0% {
            transform: translateX(-8%) translateY(0);
          }
          50% {
            transform: translateX(5%) translateY(-15px);
          }
          100% {
            transform: translateX(-8%) translateY(0);
          }
        }

        @keyframes rw-glow-breathe {
          0%, 100% {
            opacity: .12;
            transform: scale(.9);
          }
          50% {
            opacity: .3;
            transform: scale(1.15);
          }
        }

        @keyframes rw-ring-pulse {
          0%, 100% {
            opacity: .2;
            scale: .96;
          }
          50% {
            opacity: .55;
            scale: 1.04;
          }
        }

        @keyframes rw-symbol-pulse {
          0%, 100% {
            opacity: .18;
          }
          50% {
            opacity: .55;
          }
        }

        .rw-orbit {
          animation: rw-orbit-rotate 35s linear infinite;
          transform-origin: center;
        }

        .rw-orbit-reverse {
          animation: rw-orbit-reverse 45s linear infinite;
          transform-origin: center;
        }

        .rw-coin-float {
          animation: rw-coin-float 7s ease-in-out infinite;
        }

        .rw-coin-float-two {
          animation: rw-coin-float-two 9s ease-in-out infinite;
        }

        .rw-particle {
          animation: rw-particle 5s ease-in-out infinite;
        }

        .rw-wave {
          animation: rw-wave 12s ease-in-out infinite;
        }

        .rw-glow {
          animation: rw-glow-breathe 9s ease-in-out infinite;
        }

        .rw-ring-pulse {
          animation: rw-ring-pulse 6s ease-in-out infinite;
        }

        .rw-symbol {
          animation: rw-symbol-pulse 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .rw-orbit,
          .rw-orbit-reverse,
          .rw-coin-float,
          .rw-coin-float-two,
          .rw-particle,
          .rw-wave,
          .rw-glow,
          .rw-ring-pulse,
          .rw-symbol {
            animation: none !important;
          }
        }
      `}</style>

      {/* New animated financial background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

        {/* Deep ambient glow */}
        <div className="rw-glow absolute -left-40 top-10 size-[500px] rounded-full bg-emerald-500/10 blur-[130px]" />
        <div className="rw-glow absolute -right-40 top-[35%] size-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="rw-glow absolute bottom-0 left-[35%] size-[400px] rounded-full bg-violet-500/10 blur-[130px]" />

        {/* Rotating financial rings */}
        <div className="absolute left-[5%] top-[12%] size-[340px] opacity-25 sm:left-[12%]">
          <div className="rw-orbit absolute inset-0 rounded-full border border-dashed border-emerald-400/50" />
          <div className="rw-orbit-reverse absolute inset-7 rounded-full border border-cyan-400/30" />
          <div className="rw-ring-pulse absolute inset-14 rounded-full border border-dotted border-emerald-300/50" />

          <div className="rw-coin-float absolute -right-3 top-[45%] grid size-12 place-items-center rounded-full border border-emerald-400/40 text-emerald-400">
            <IndianRupee size={23} />
          </div>
        </div>

        <div className="absolute -right-20 top-[40%] size-[390px] opacity-25 sm:right-[4%]">
          <div className="rw-orbit-reverse absolute inset-0 rounded-full border border-dashed border-cyan-400/50" />
          <div className="rw-orbit absolute inset-10 rounded-full border border-violet-400/30" />
          <div className="rw-ring-pulse absolute inset-20 rounded-full border border-dotted border-cyan-300/40" />

          <div className="rw-coin-float-two absolute -left-3 top-[45%] grid size-14 place-items-center rounded-full border border-cyan-400/40 text-cyan-400">
            <Coins size={27} />
          </div>
        </div>

        {/* Floating rupee symbols */}
        <div className="rw-coin-float absolute left-[8%] top-[48%] text-emerald-400/20">
          <IndianRupee size={42} />
        </div>

        <div className="rw-coin-float-two absolute right-[15%] top-[12%] text-cyan-400/20">
          <Coins size={48} />
        </div>

        <div className="rw-coin-float absolute bottom-[12%] left-[42%] text-violet-400/20">
          <IndianRupee size={34} />
        </div>

        <div className="rw-coin-float-two absolute bottom-[28%] right-[8%] text-emerald-400/20">
          <Wallet size={38} />
        </div>

        {/* Floating glowing particles */}
        {particles.map((particle, index) => (
          <span
            key={index}
            className="rw-particle absolute rounded-full bg-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.8)]"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
            }}
          />
        ))}

        {/* Flowing wave lines */}
        <svg
          className="rw-wave absolute left-0 top-[25%] h-40 w-[150%] opacity-20"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
        >
          <path
            d="M0 90 C180 10 280 170 480 90 S780 10 960 90 S1260 170 1440 90"
            fill="none"
            stroke="#34d399"
            strokeWidth="1.5"
          />
          <path
            d="M0 120 C180 40 280 200 480 120 S780 40 960 120 S1260 200 1440 120"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1"
          />
        </svg>

        <svg
          className="rw-wave absolute bottom-[12%] left-0 h-40 w-[150%] opacity-15"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          style={{ animationDelay: "-5s" }}
        >
          <path
            d="M0 90 C180 170 280 10 480 90 S780 170 960 90 S1260 10 1440 90"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.5"
          />
        </svg>

        {/* Subtle floating financial icon */}
        <div className="rw-symbol absolute right-[35%] top-[18%] text-emerald-400/15">
          <Sparkles size={65} />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">
        <Link
          to="/calculators/budget-expenses"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-emerald-400"
        >
          <ArrowLeft size={17} />
          Back to Budget Studio
        </Link>

        <section className="relative mt-10 overflow-hidden rounded-3xl border border-emerald-400/25 p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-10 text-emerald-400/10">
            <Wallet size={190} />
          </div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Sparkles size={15} />
              Budget Studio · Tool 01
            </div>

            <h1 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              Monthly Budget
              <span className="text-emerald-400"> Planner.</span>
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              Give every rupee a purpose. Plan your monthly spending,
              understand your expenses and see how much you can save.
            </p>
          </div>
        </section>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <SummaryCard
            label="Monthly Income"
            amount={formatINR(totalIncome)}
            icon={Wallet}
            color="text-emerald-400"
          />
          <SummaryCard
            label="Total Expenses"
            amount={formatINR(totalExpenses)}
            icon={TrendingDown}
            color="text-orange-400"
          />
          <SummaryCard
            label="Remaining Balance"
            amount={formatINR(remaining)}
            icon={TrendingUp}
            color={remaining >= 0 ? "text-cyan-400" : "text-rose-400"}
          />
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <section className="rounded-2xl border border-border p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-emerald-400">
                  YOUR MONTHLY PLAN
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  Manage your money
                </h2>
              </div>

              <button
                onClick={resetPlanner}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition hover:border-emerald-400/50 hover:text-emerald-400"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            <div className="mt-8">
              <label className="text-sm font-semibold">
                Monthly take-home income
              </label>

              <div className="mt-3 flex items-center gap-3 rounded-xl border border-emerald-400/30 px-4 py-3 focus-within:border-emerald-400">
                <IndianRupee size={20} className="text-emerald-400" />
                <input
                  type="number"
                  min="0"
                  value={income}
                  onChange={(event) => setIncome(event.target.value)}
                  className="w-full bg-transparent text-xl font-bold outline-none"
                  placeholder="Enter monthly income"
                />
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-5">
                <h3 className="text-lg font-bold">Monthly expenses</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter how much you spend in each category.
                </p>
              </div>

              <div className="space-y-3">
                {expenses.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center gap-4 rounded-xl border border-border p-4 transition hover:border-emerald-400/30 sm:flex-nowrap"
                    >
                      <div className={`grid size-10 shrink-0 place-items-center rounded-lg border border-current/20 ${item.color}`}>
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{item.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {totalIncome > 0
                            ? `${((item.amount / totalIncome) * 100).toFixed(1)}% of income`
                            : "Enter your expense"}
                        </p>
                      </div>

                      <div className="flex w-full items-center gap-2 rounded-lg border border-border px-3 py-2 sm:w-40">
                        <IndianRupee size={15} className="shrink-0 text-muted-foreground" />
                        <input
                          type="number"
                          min="0"
                          value={item.amount || ""}
                          onChange={(event) =>
                            updateExpense(item.id, event.target.value)
                          }
                          placeholder="0"
                          className="w-full min-w-0 bg-transparent text-right font-semibold outline-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="relative overflow-hidden rounded-2xl border border-cyan-400/25 p-6">
              <div className="pointer-events-none absolute -right-6 -top-6 text-cyan-400/10">
                <PiggyBank size={115} />
              </div>

              <div className="relative">
                <p className="text-sm font-semibold text-cyan-400">
                  SAVINGS OVERVIEW
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  Your money snapshot
                </h2>

                <div className="mt-8 flex items-center justify-center">
                  <div
                    className="relative grid size-48 place-items-center rounded-full"
                    style={{
                      background: `conic-gradient(${remaining >= 0 ? "#34d399" : "#fb7185"} ${Math.min(Math.max(savingsPercentage, 0), 100)}%, transparent 0)`,
                    }}
                  >
                    <div className="absolute inset-2 rounded-full border border-border bg-transparent" />
                    <div className="relative text-center">
                      <p className="text-3xl font-bold">
                        {savingsPercentage.toFixed(1)}%
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Remaining
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Spending</span>
                    <span className="font-bold">
                      {spendingPercentage.toFixed(1)}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full border border-border">
                    <div
                      className="h-full rounded-full bg-orange-400 transition-all duration-500"
                      style={{ width: `${Math.min(spendingPercentage, 100)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Remaining</span>
                    <span className="font-bold text-emerald-400">
                      {Math.max(savingsPercentage, 0).toFixed(1)}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full border border-border">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                      style={{
                        width: `${Math.min(Math.max(savingsPercentage, 0), 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-7 border-t border-border pt-5">
                  <p className="text-sm text-muted-foreground">
                    {remaining < 0
                      ? "You are spending more than your income. Review your expenses."
                      : remaining === 0
                        ? "Your entire income has been allocated."
                        : "Great! You still have money left after expenses."}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-emerald-400/25 p-6">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl border border-emerald-400/30 text-emerald-400">
                  <PiggyBank size={21} />
                </div>
                <h3 className="font-bold">Your savings potential</h3>
              </div>

              <p className="mt-5 text-3xl font-bold text-emerald-400">
                {formatINR(Math.max(remaining, 0))}
              </p>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                This is your estimated monthly balance after the expenses
                entered above.
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <ArrowUpRight size={15} className="text-emerald-400" />
                Update your expenses to see changes instantly.
              </div>
            </section>

            <section className="rounded-2xl border border-border p-6">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-amber-400" />
                <h3 className="font-bold">Budget tip</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Try the 50/30/20 budgeting rule as a starting point:
                50% for needs, 30% for wants and 20% for savings.
                Adjust it to match your actual circumstances.
              </p>
            </section>
          </aside>
        </div>

        <div className="mt-10 rounded-2xl border border-border p-6">
          <p className="text-sm leading-6 text-muted-foreground">
            Note: This planner provides estimates based on the amounts you
            enter. Remaining income is not automatically saved or invested.
            Review your budget regularly and adjust it to your needs.
          </p>
        </div>
      </div>
    </main>
  );
}

function SummaryCard({
  label,
  amount,
  icon: Icon,
  color,
}: {
  label: string;
  amount: string;
  icon: typeof Wallet;
  color: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border p-6">
      <div className="pointer-events-none absolute -right-5 -top-5 opacity-10">
        <Icon size={90} />
      </div>
      <div className="relative">
        <div className={`mb-5 grid size-11 place-items-center rounded-xl border border-current/25 ${color}`}>
          <Icon size={21} />
        </div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className={`mt-2 break-words text-2xl font-bold ${color}`}>
          {amount}
        </p>
      </div>
    </div>
  );
}
