
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowDownRight,
  ArrowUpRight,
  Activity,
  Plus,
  Trash2,
  CreditCard,
  Wallet,
  TrendingDown,
  Zap,
  Target,
  Clock3,
  CalendarDays,
  Sparkles,
  Layers3,
  RotateCcw,
  CircleDollarSign,
  ChartNoAxesCombined,
  ChevronDown,
  CheckCircle2,
  Gauge,
} from "lucide-react";

export const Route = createFileRoute("/calculators/debt-payoff-planner")({
  component: DebtPayoffPlanner,
});

type Debt = {
  id: number;
  name: string;
  balance: number;
  rate: number;
  minimum: number;
};

type Strategy = "avalanche" | "snowball";

type Simulation = {
  months: number;
  interest: number;
  totalPaid: number;
  finalDate: Date;
  snapshots: number[];
  payoffOrder: string[];
};

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const initialDebts: Debt[] = [];

function DebtPayoffPlanner() {
  const [debts, setDebts] = useState<Debt[]>(initialDebts);
  const [strategy, setStrategy] = useState<Strategy>("avalanche");
  const [monthlyBudget, setMonthlyBudget] = useState(18000);
  const [loanName, setLoanName] = useState("");
  const [loanBalance, setLoanBalance] = useState(100000);
  const [loanRate, setLoanRate] = useState(12);
  const [loanMinimum, setLoanMinimum] = useState(3000);
  const [showAddForm, setShowAddForm] = useState(false);

  const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
  const totalMinimum = debts.reduce((sum, debt) => sum + debt.minimum, 0);
  const averageRate =
    totalDebt > 0
      ? debts.reduce((sum, debt) => sum + debt.balance * debt.rate, 0) /
        totalDebt
      : 0;

  const simulation = useMemo<Simulation | null>(() => {
    const activeDebts = debts
      .filter((debt) => debt.balance > 0)
      .map((debt) => ({ ...debt }));

    if (!activeDebts.length || monthlyBudget < totalMinimum) return null;

    let interestTotal = 0;
    let totalPaid = 0;
    let months = 0;
    const snapshots = [activeDebts.reduce((sum, debt) => sum + debt.balance, 0)];
    const payoffOrder: string[] = [];
    const paidNames = new Set<string>();

    while (
      activeDebts.some((debt) => debt.balance > 0.01) &&
      months < 600
    ) {
      months++;

      for (const debt of activeDebts) {
        if (debt.balance <= 0) continue;
        const interest = debt.balance * (debt.rate / 1200);
        debt.balance += interest;
        interestTotal += interest;
      }

      let available = monthlyBudget;

      for (const debt of activeDebts) {
        if (debt.balance <= 0) continue;
        const payment = Math.min(debt.balance, debt.minimum);
        debt.balance -= payment;
        available -= payment;
        totalPaid += payment;
        if (debt.balance <= 0.01) {
          debt.balance = 0;
          if (!paidNames.has(debt.name)) {
            payoffOrder.push(debt.name);
            paidNames.add(debt.name);
          }
        }
      }

      const priority = [...activeDebts].sort((a, b) =>
        strategy === "avalanche"
          ? b.rate - a.rate
          : a.balance - b.balance,
      );

      for (const debt of priority) {
        if (available <= 0 || debt.balance <= 0) continue;
        const payment = Math.min(debt.balance, available);
        debt.balance -= payment;
        available -= payment;
        totalPaid += payment;

        if (debt.balance <= 0.01) {
          debt.balance = 0;
          if (!paidNames.has(debt.name)) {
            payoffOrder.push(debt.name);
            paidNames.add(debt.name);
          }
        }
      }

      snapshots.push(
        activeDebts.reduce((sum, debt) => sum + debt.balance, 0),
      );
    }

    if (months >= 600 && activeDebts.some((debt) => debt.balance > 0.01)) {
      return null;
    }

    const finalDate = new Date();
    finalDate.setMonth(finalDate.getMonth() + months);

    return {
      months,
      interest: interestTotal,
      totalPaid,
      finalDate,
      snapshots,
      payoffOrder,
    };
  }, [debts, monthlyBudget, totalMinimum, strategy]);

  const addDebt = () => {
    if (!loanName.trim() || loanBalance <= 0 || loanRate < 0 || loanMinimum < 0) {
      return;
    }

    setDebts((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: loanName.trim(),
        balance: loanBalance,
        rate: loanRate,
        minimum: loanMinimum,
      },
    ]);

    setLoanName("");
    setLoanBalance(100000);
    setLoanRate(12);
    setLoanMinimum(3000);
    setShowAddForm(false);
  };

  const updateDebt = (
    id: number,
    field: "balance" | "rate" | "minimum",
    value: number,
  ) => {
    setDebts((previous) =>
      previous.map((debt) =>
        debt.id === id ? { ...debt, [field]: Math.max(0, value) } : debt,
      ),
    );
  };

  const removeDebt = (id: number) => {
    setDebts((previous) => previous.filter((debt) => debt.id !== id));
  };

  const reset = () => {
    setDebts([]);
    setStrategy("avalanche");
    setMonthlyBudget(18000);
    setLoanName("");
    setLoanBalance(100000);
    setLoanRate(12);
    setLoanMinimum(3000);
    setShowAddForm(false);
  };

  const progress =
    simulation && totalDebt > 0
      ? Math.max(
          0,
          Math.min(
            100,
            ((totalDebt -
              (simulation.snapshots[simulation.snapshots.length - 1] || 0)) /
              totalDebt) *
              100,
          ),
        )
      : 0;

  const warning =
    debts.length > 0 && monthlyBudget < totalMinimum;

  const chartSnapshots = simulation
    ? simulation.snapshots.filter(
        (_, index) =>
          index === 0 ||
          index === simulation.snapshots.length - 1 ||
          index % Math.max(1, Math.ceil(simulation.snapshots.length / 10)) === 0,
      )
    : [];

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-foreground">
      <style>{`
        @keyframes dl-stream {
          0% { transform:translateY(-120%) translateX(-20px); opacity:0; }
          15% { opacity:.8; }
          85% { opacity:.5; }
          100% { transform:translateY(350%) translateX(40px); opacity:0; }
        }
        @keyframes dl-wave {
          0%,100% { transform:scaleY(.35); opacity:.35; }
          50% { transform:scaleY(1); opacity:1; }
        }
        @keyframes dl-orbit {
          from { transform:rotate(0deg); }
          to { transform:rotate(360deg); }
        }
        @keyframes dl-glow {
          0%,100% { opacity:.25; filter:blur(35px); }
          50% { opacity:.65; filter:blur(55px); }
        }
        @keyframes dl-scan {
          0% { transform:translateX(-130%); }
          100% { transform:translateX(300%); }
        }
        @keyframes dl-float {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-10px); }
        }
        @keyframes dl-pulse {
          0%,100% { opacity:.3; transform:scale(.85); }
          50% { opacity:1; transform:scale(1.15); }
        }
        .dl-stream { animation:dl-stream 7s linear infinite; }
        .dl-wave { animation:dl-wave 2s ease-in-out infinite; transform-origin:bottom; }
        .dl-orbit { animation:dl-orbit 24s linear infinite; }
        .dl-glow { animation:dl-glow 5s ease-in-out infinite; }
        .dl-scan { animation:dl-scan 5s ease-in-out infinite; }
        .dl-float { animation:dl-float 5s ease-in-out infinite; }
        .dl-pulse { animation:dl-pulse 3s ease-in-out infinite; }
        .dl-grid {
          background-image:
            linear-gradient(rgba(167,139,250,.08) 1px,transparent 1px),
            linear-gradient(90deg,rgba(167,139,250,.08) 1px,transparent 1px);
          background-size:48px 48px;
          mask-image:linear-gradient(to bottom,black,transparent 95%);
        }
        .dl-input {
          width:100%;
          background:transparent;
          outline:none;
          color:inherit;
          font-weight:700;
          min-width:0;
        }
        .dl-input:focus { color:#d8b4fe; }
        .dl-number::-webkit-inner-spin-button,
        .dl-number::-webkit-outer-spin-button { appearance:none; margin:0; }
        .dl-number { appearance:textfield; }
        @media(prefers-reduced-motion:reduce) {
          .dl-stream,.dl-wave,.dl-orbit,.dl-glow,.dl-scan,.dl-float,.dl-pulse {
            animation:none!important;
          }
        }
      `}</style>

      {/* Futuristic data environment */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="dl-grid absolute inset-0 opacity-50" />

        <div className="dl-glow absolute -left-40 top-20 h-[430px] w-[430px] rounded-full bg-violet-600/20" />
        <div className="dl-glow absolute -right-40 top-[30%] h-[430px] w-[430px] rounded-full bg-cyan-500/15" />
        <div className="dl-glow absolute bottom-0 left-[35%] h-[350px] w-[350px] rounded-full bg-fuchsia-500/10" />

        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="dl-stream absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-violet-400/70 to-transparent"
            style={{
              left: `${8 + index * 11}%`,
              animationDelay: `${index * 0.8}s`,
              animationDuration: `${5 + (index % 4)}s`,
            }}
          />
        ))}

        <div className="dl-orbit absolute -right-24 top-24 h-72 w-72 rounded-full border border-dashed border-violet-400/15">
          <span className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_15px_#bef264]" />
        </div>

        {Array.from({ length: 20 }).map((_, index) => (
          <span
            key={index}
            className="dl-pulse absolute h-1 w-1 rounded-full bg-violet-300"
            style={{
              left: `${(index * 37 + 11) % 100}%`,
              top: `${(index * 19 + 8) % 100}%`,
              animationDelay: `${index * 0.2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8">
        {/* Navigation */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/budget-expenses"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-violet-300"
          >
            <ArrowLeft size={17} />
            Back to Budget & Expenses
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-violet-400/30 px-4 py-2 text-xs font-bold tracking-[.2em] text-violet-300">
            <Activity size={14} className="text-lime-300" />
            RUPEEWISE / DEBT EXIT LAB
          </div>
        </div>

        {/* Hero */}
        <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 border-b border-violet-400/40 pb-2 text-xs font-bold tracking-[.25em] text-violet-300">
              <Layers3 size={16} />
              FINANCIAL RESET PROTOCOL
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Break the
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                debt cycle.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground">
              Take control of every repayment. Choose your strategy,
              understand your interest and build a clear path towards
              becoming debt-free.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#debt-workspace"
                className="inline-flex items-center gap-3 border border-violet-400/50 px-6 py-3.5 text-sm font-bold text-violet-200 transition hover:border-lime-300 hover:text-lime-300"
              >
                Launch workspace
                <ArrowUpRight size={17} />
              </a>

              <div className="inline-flex items-center gap-2 border-b border-lime-300/40 px-3 py-3 text-sm text-lime-300">
                <Zap size={16} />
                Live calculations
              </div>
            </div>
          </div>

          {/* Animated data visualization */}
          <div className="relative mx-auto flex h-[330px] w-full max-w-[420px] items-center justify-center">
            <div className="dl-glow absolute h-52 w-52 rounded-full bg-violet-500/30" />

            <div className="dl-orbit absolute h-[290px] w-[290px] rounded-full border border-dashed border-violet-400/30">
              <span className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-lime-300 shadow-[0_0_20px_#bef264]" />
            </div>

            <div className="absolute h-[225px] w-[225px] rounded-full border border-cyan-300/20" />
            <div className="absolute h-[170px] w-[170px] rounded-full border border-fuchsia-300/20" />

            <div className="dl-float relative flex h-36 w-36 items-center justify-center border border-violet-300/40 bg-transparent">
              <div className="absolute inset-3 border border-dashed border-lime-300/40" />
              <ChartNoAxesCombined
                size={66}
                strokeWidth={1.2}
                className="text-lime-300 drop-shadow-[0_0_15px_rgba(190,242,100,.45)]"
              />
            </div>

            <div className="absolute left-2 top-16 flex items-center gap-2 text-xs text-cyan-200">
              <span className="dl-pulse h-2 w-2 rounded-full bg-cyan-300" />
              DATA STREAM
            </div>

            <div className="absolute right-0 top-16 flex items-center gap-2 text-xs text-fuchsia-200">
              <span className="dl-pulse h-2 w-2 rounded-full bg-fuchsia-300" />
              LIVE ANALYSIS
            </div>

            <div className="absolute bottom-5 flex gap-2">
              {Array.from({ length: 18 }).map((_, index) => (
                <span
                  key={index}
                  className="dl-wave w-1.5 rounded-full bg-gradient-to-t from-violet-500 to-lime-300"
                  style={{
                    height: `${12 + ((index * 17) % 38)}px`,
                    animationDelay: `${index * 0.09}s`,
                  }}
                />
              ))}
            </div>

            <div className="absolute bottom-0 right-5 text-[9px] font-bold tracking-[.3em] text-violet-300/60">
              SYSTEM ONLINE
            </div>
          </div>
        </section>

        {/* Workspace */}
        <section id="debt-workspace" className="mt-24 scroll-mt-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[.25em] text-lime-300">
                CONTROL CENTER / 01
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Your debt workspace
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Add your outstanding loans and manage your repayment strategy.
              </p>
            </div>

            <button
              onClick={reset}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-fuchsia-300"
            >
              <RotateCcw size={15} />
              Reset workspace
            </button>
          </div>

          <div className="grid gap-14 lg:grid-cols-[1.05fr_.95fr]">
            {/* Debt manager */}
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-violet-400/20 pb-4">
                <div className="flex items-center gap-3">
                  <CreditCard size={20} className="text-violet-300" />
                  <h3 className="text-xl font-bold">Outstanding debts</h3>
                </div>
                <span className="text-xs font-bold tracking-widest text-lime-300">
                  {debts.length.toString().padStart(2, "0")} ACTIVE
                </span>
              </div>

              {debts.length === 0 ? (
                <div className="border-y border-dashed border-violet-400/30 py-12 text-center">
                  <div className="dl-float mx-auto mb-5 grid h-16 w-16 place-items-center border border-violet-400/30 text-violet-300">
                    <CreditCard size={30} />
                  </div>
                  <h3 className="text-lg font-bold">No debts added yet</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                    Add your first loan or credit card balance to start
                    building your repayment plan.
                  </p>
                </div>
              ) : (
                <div className="space-y-7">
                  {debts.map((debt, index) => (
                    <div
                      key={debt.id}
                      className="group border-b border-white/10 pb-7"
                    >
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="grid h-9 w-9 place-items-center border border-violet-400/30 text-xs font-black text-violet-300">
                            0{index + 1}
                          </span>
                          <div>
                            <h4 className="font-bold">{debt.name}</h4>
                            <p className="text-xs text-muted-foreground">
                              {debt.rate}% annual interest
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeDebt(debt.id)}
                          aria-label={`Remove ${debt.name}`}
                          className="p-2 text-muted-foreground transition hover:text-pink-400"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <label className="min-w-0">
                          <span className="mb-2 block text-[10px] font-bold tracking-wider text-muted-foreground">
                            BALANCE ₹
                          </span>
                          <input
                            className="dl-input dl-number border-b border-white/15 pb-2 text-sm"
                            type="number"
                            min="0"
                            value={debt.balance}
                            onChange={(event) =>
                              updateDebt(
                                debt.id,
                                "balance",
                                Number(event.target.value) || 0,
                              )
                            }
                          />
                        </label>

                        <label className="min-w-0">
                          <span className="mb-2 block text-[10px] font-bold tracking-wider text-muted-foreground">
                            RATE %
                          </span>
                          <input
                            className="dl-input dl-number border-b border-white/15 pb-2 text-sm"
                            type="number"
                            min="0"
                            step="0.1"
                            value={debt.rate}
                            onChange={(event) =>
                              updateDebt(
                                debt.id,
                                "rate",
                                Number(event.target.value) || 0,
                              )
                            }
                          />
                        </label>

                        <label className="min-w-0">
                          <span className="mb-2 block text-[10px] font-bold tracking-wider text-muted-foreground">
                            MIN. EMI ₹
                          </span>
                          <input
                            className="dl-input dl-number border-b border-white/15 pb-2 text-sm"
                            type="number"
                            min="0"
                            value={debt.minimum}
                            onChange={(event) =>
                              updateDebt(
                                debt.id,
                                "minimum",
                                Number(event.target.value) || 0,
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="mt-7 flex w-full items-center justify-center gap-2 border border-dashed border-violet-400/50 py-4 text-sm font-bold text-violet-300 transition hover:border-lime-300 hover:text-lime-300"
              >
                <Plus size={18} />
                {showAddForm ? "Close debt form" : "Add another debt"}
                <ChevronDown
                  size={16}
                  className={`transition ${showAddForm ? "rotate-180" : ""}`}
                />
              </button>

              {showAddForm && (
                <div className="mt-7 space-y-6 border-y border-violet-400/20 py-7">
                  <h3 className="font-bold text-violet-200">
                    New debt details
                  </h3>

                  <label className="block">
                    <span className="mb-2 block text-xs font-bold text-muted-foreground">
                      LOAN / DEBT NAME
                    </span>
                    <input
                      value={loanName}
                      onChange={(event) => setLoanName(event.target.value)}
                      placeholder="e.g. Personal Loan"
                      className="dl-input border-b border-white/20 py-3 text-sm"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-5">
                    <label>
                      <span className="mb-2 block text-xs font-bold text-muted-foreground">
                        OUTSTANDING (₹)
                      </span>
                      <input
                        type="number"
                        min="1"
                        value={loanBalance}
                        onChange={(event) =>
                          setLoanBalance(Number(event.target.value) || 0)
                        }
                        className="dl-input dl-number border-b border-white/20 py-3 text-sm"
                      />
                    </label>

                    <label>
                      <span className="mb-2 block text-xs font-bold text-muted-foreground">
                        INTEREST (%)
                      </span>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={loanRate}
                        onChange={(event) =>
                          setLoanRate(Number(event.target.value) || 0)
                        }
                        className="dl-input dl-number border-b border-white/20 py-3 text-sm"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 block text-xs font-bold text-muted-foreground">
                      MINIMUM MONTHLY PAYMENT (₹)
                    </span>
                    <input
                      type="number"
                      min="0"
                      value={loanMinimum}
                      onChange={(event) =>
                        setLoanMinimum(Number(event.target.value) || 0)
                      }
                      className="dl-input dl-number border-b border-white/20 py-3 text-sm"
                    />
                  </label>

                  <button
                    onClick={addDebt}
                    disabled={
                      !loanName.trim() ||
                      loanBalance <= 0 ||
                      loanRate < 0 ||
                      loanMinimum < 0
                    }
                    className="flex w-full items-center justify-center gap-2 bg-violet-500/20 py-4 text-sm font-bold text-violet-200 transition hover:bg-violet-500/30 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={17} />
                    Add to debt portfolio
                  </button>
                </div>
              )}
            </div>

            {/* Strategy and budget */}
            <div>
              <div className="mb-6 flex items-center gap-3 border-b border-cyan-300/20 pb-4">
                <Gauge size={20} className="text-cyan-300" />
                <h3 className="text-xl font-bold">Repayment controls</h3>
              </div>

              <div>
                <p className="mb-5 text-xs font-bold tracking-[.2em] text-muted-foreground">
                  CHOOSE YOUR REPAYMENT ALGORITHM
                </p>

                <div className="space-y-6">
                  <button
                    onClick={() => setStrategy("avalanche")}
                    className={`w-full border-b pb-5 text-left transition ${
                      strategy === "avalanche"
                        ? "border-lime-300"
                        : "border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap
                          size={23}
                          className={
                            strategy === "avalanche"
                              ? "text-lime-300"
                              : "text-muted-foreground"
                          }
                        />
                        <span className="text-lg font-bold">
                          Avalanche method
                        </span>
                      </div>
                      {strategy === "avalanche" && (
                        <CheckCircle2 size={19} className="text-lime-300" />
                      )}
                    </div>
                    <p className="mt-3 pl-9 text-sm leading-6 text-muted-foreground">
                      Prioritise the debt with the highest interest rate first.
                      This can reduce your total interest cost.
                    </p>
                    <span className="mt-3 ml-9 inline-block text-[10px] font-bold tracking-widest text-lime-300">
                      INTEREST-FIRST STRATEGY
                    </span>
                  </button>

                  <button
                    onClick={() => setStrategy("snowball")}
                    className={`w-full border-b pb-5 text-left transition ${
                      strategy === "snowball"
                        ? "border-fuchsia-300"
                        : "border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Target
                          size={23}
                          className={
                            strategy === "snowball"
                              ? "text-fuchsia-300"
                              : "text-muted-foreground"
                          }
                        />
                        <span className="text-lg font-bold">
                          Snowball method
                        </span>
                      </div>
                      {strategy === "snowball" && (
                        <CheckCircle2 size={19} className="text-fuchsia-300" />
                      )}
                    </div>
                    <p className="mt-3 pl-9 text-sm leading-6 text-muted-foreground">
                      Prioritise the smallest outstanding balance first.
                      This can help you experience quicker early wins.
                    </p>
                    <span className="mt-3 ml-9 inline-block text-[10px] font-bold tracking-widest text-fuchsia-300">
                      QUICK-WIN STRATEGY
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-10">
                <label className="mb-4 block text-xs font-bold tracking-[.2em] text-muted-foreground">
                  TOTAL MONTHLY REPAYMENT BUDGET
                </label>

                <div className="flex items-center gap-3 border-b border-cyan-300/40 pb-4">
                  <span className="text-2xl font-black text-cyan-300">₹</span>
                  <input
                    type="number"
                    min="0"
                    value={monthlyBudget}
                    onChange={(event) =>
                      setMonthlyBudget(Math.max(0, Number(event.target.value) || 0))
                    }
                    className="dl-input dl-number text-3xl font-black"
                  />
                </div>

                <p className="mt-3 text-xs leading-6 text-muted-foreground">
                  Total amount you can pay towards all debts every month,
                  including minimum payments.
                </p>

                <div className="mt-6 flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Combined minimum payments
                  </span>
                  <span className="font-bold text-cyan-200">
                    {formatINR(totalMinimum)}
                  </span>
                </div>

                {warning && (
                  <div className="mt-5 border-l-2 border-pink-400 py-2 pl-4 text-sm leading-6 text-pink-300">
                    Your repayment budget is below the combined minimum
                    payments. Increase it to at least {formatINR(totalMinimum)}
                    to calculate a payoff plan.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Live results */}
        <section className="mt-28 border-t border-violet-400/20 pt-12">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[.25em] text-cyan-300">
              CONTROL CENTER / 02
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Your debt exit forecast
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Your results update automatically when you change your debts,
              strategy or monthly budget.
            </p>
          </div>

          {debts.length === 0 ? (
            <div className="border-y border-dashed border-violet-400/30 py-16 text-center">
              <Activity size={35} className="mx-auto mb-4 text-violet-300" />
              <h3 className="text-xl font-bold">Waiting for your data</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Add at least one debt to unlock your personalised forecast.
              </p>
            </div>
          ) : warning ? (
            <div className="border-y border-pink-400/30 py-12 text-center">
              <TrendingDown size={35} className="mx-auto mb-4 text-pink-300" />
              <h3 className="text-xl font-bold">Repayment budget too low</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Your monthly budget must cover all minimum payments before
                we can calculate your debt-free date.
              </p>
            </div>
          ) : !simulation ? (
            <div className="border-y border-pink-400/30 py-12 text-center">
              <Activity size={35} className="mx-auto mb-4 text-pink-300" />
              <h3 className="text-xl font-bold">Unable to complete forecast</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Check your interest rates and repayment amounts.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-4">
                <div className="border-b border-violet-400/30 pb-6">
                  <div className="mb-5 flex items-center justify-between">
                    <CreditCard size={21} className="text-violet-300" />
                    <span className="text-[10px] font-bold tracking-widest text-violet-300">
                      TOTAL DEBT
                    </span>
                  </div>
                  <p className="text-2xl font-black sm:text-3xl">
                    {formatINR(totalDebt)}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Outstanding principal
                  </p>
                </div>

                <div className="border-b border-fuchsia-400/30 pb-6">
                  <div className="mb-5 flex items-center justify-between">
                    <CircleDollarSign size={21} className="text-fuchsia-300" />
                    <span className="text-[10px] font-bold tracking-widest text-fuchsia-300">
                      EST. INTEREST
                    </span>
                  </div>
                  <p className="text-2xl font-black sm:text-3xl">
                    {formatINR(simulation.interest)}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Estimated future interest
                  </p>
                </div>

                <div className="border-b border-cyan-400/30 pb-6">
                  <div className="mb-5 flex items-center justify-between">
                    <Clock3 size={21} className="text-cyan-300" />
                    <span className="text-[10px] font-bold tracking-widest text-cyan-300">
                      TIME TO FREEDOM
                    </span>
                  </div>
                  <p className="text-2xl font-black sm:text-3xl">
                    {simulation.months} months
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Estimated payoff duration
                  </p>
                </div>

                <div className="border-b border-lime-300/30 pb-6">
                  <div className="mb-5 flex items-center justify-between">
                    <CalendarDays size={21} className="text-lime-300" />
                    <span className="text-[10px] font-bold tracking-widest text-lime-300">
                      DEBT-FREE DATE
                    </span>
                  </div>
                  <p className="text-2xl font-black sm:text-3xl">
                    {simulation.finalDate.toLocaleDateString("en-IN", {
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Estimated completion
                  </p>
                </div>
              </div>

              {/* Debt progress visualization */}
              <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_.8fr]">
                <div>
                  <div className="mb-7 flex items-center justify-between">
                    <h3 className="text-xl font-bold">Debt reduction curve</h3>
                    <span className="text-xs font-bold text-lime-300">
                      LIVE FORECAST
                    </span>
                  </div>

                  <div className="flex h-48 items-end gap-2 border-b border-l border-white/15 px-3 pb-2">
                    {chartSnapshots.map((amount, index) => {
                      const max = Math.max(totalDebt, 1);
                      const height = Math.max(2, (amount / max) * 100);

                      return (
                        <div
                          key={index}
                          className="group relative flex h-full flex-1 items-end"
                        >
                          <div
                            className="dl-scan relative w-full overflow-hidden bg-gradient-to-t from-violet-600/60 via-cyan-400/60 to-lime-300/80 transition-all duration-700"
                            style={{ height: `${height}%` }}
                          >
                            <div className="absolute inset-0 bg-white/10" />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex justify-between text-[10px] font-bold tracking-widest text-muted-foreground">
                    <span>START</span>
                    <span>DEBT REDUCTION</span>
                    <span>DEBT FREE</span>
                  </div>

                  <div className="mt-8 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden bg-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 via-cyan-300 to-lime-300 transition-all duration-700"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-black text-lime-300">
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Projected debt reduction at the end of your repayment plan.
                  </p>
                </div>

                <div>
                  <div className="mb-7 flex items-center gap-3">
                    <Layers3 size={20} className="text-fuchsia-300" />
                    <h3 className="text-xl font-bold">Repayment priority</h3>
                  </div>

                  <div className="space-y-5">
                    {simulation.payoffOrder.map((name, index) => (
                      <div
                        key={`${name}-${index}`}
                        className="flex items-center gap-4 border-b border-white/10 pb-4"
                      >
                        <span className="grid h-9 w-9 place-items-center border border-lime-300/30 text-sm font-black text-lime-300">
                          {index + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold">{name}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Repayment priority
                          </p>
                        </div>
                        <CheckCircle2 size={18} className="text-lime-300" />
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 border-l-2 border-cyan-300 py-2 pl-4">
                    <p className="text-xs font-bold tracking-widest text-cyan-300">
                      SELECTED STRATEGY
                    </p>
                    <p className="mt-2 text-lg font-bold">
                      {strategy === "avalanche" ? "Debt Avalanche" : "Debt Snowball"}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {strategy === "avalanche"
                        ? "Highest interest rate gets priority."
                        : "Smallest remaining balance gets priority."}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Bottom banner */}
        <section className="relative mt-28 overflow-hidden border-y border-violet-400/25 py-14">
          <div className="dl-scan absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-lime-300 to-transparent" />

          <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold tracking-[.25em] text-lime-300">
                YOUR NEXT FINANCIAL MILESTONE
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Every payment is a step
                <br />
                <span className="text-violet-300">towards freedom.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                Consistent repayments, a clear strategy and regular reviews
                can help you take charge of your debt.
              </p>
            </div>

            <div className="dl-float flex h-20 w-20 shrink-0 items-center justify-center border border-lime-300/30 text-lime-300">
              <TrendingDown size={38} />
            </div>
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap justify-between gap-3 text-xs text-muted-foreground">
          <span>© RupeeWise · Debt Exit Lab</span>
          <span>Estimates are illustrative and exclude fees or rate changes.</span>
        </footer>
      </div>
    </main>
  );
}
