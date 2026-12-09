
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowRight, Activity, BarChart3, CalendarDays,
  CheckCircle2, ChevronDown, CircleDollarSign, Clock, Coins,
  Download, Gauge, Lightbulb, PiggyBank, Plus, Receipt,
  RefreshCw, Rocket, Save, Share2, ShieldCheck, TrendingDown,
  TrendingUp, Wallet, Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/business-cash-flow-planner")({
  component: BusinessCashFlowPlanner,
});

type Period = 6 | 12 | 24;
type ViewMode = "monthly" | "quarterly" | "yearly";

const currency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const compactCurrency = (value: number) => {
  const abs = Math.abs(value);
  if (abs >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  if (abs >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (abs >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${Math.round(value)}`;
};

function BusinessCashFlowPlanner() {
  const [startingBalance, setStartingBalance] = useState("50000");
  const [monthlyIncome, setMonthlyIncome] = useState("150000");
  const [monthlyExpenses, setMonthlyExpenses] = useState("120000");
  const [oneTimeInflow, setOneTimeInflow] = useState("25000");
  const [oneTimeOutflow, setOneTimeOutflow] = useState("15000");
  const [growthRate, setGrowthRate] = useState("10");
  const [expenseGrowth, setExpenseGrowth] = useState("5");
  const [period, setPeriod] = useState<Period>(12);
  const [view, setView] = useState<ViewMode>("monthly");
  const [savedMessage, setSavedMessage] = useState("");

  const safe = (value: string) => Math.max(0, Number(value) || 0);

  const projection = useMemo(() => {
    const start = safe(startingBalance);
    const income = safe(monthlyIncome);
    const expenses = safe(monthlyExpenses);
    const extraIn = safe(oneTimeInflow);
    const extraOut = safe(oneTimeOutflow);
    const growth = Math.min(100, safe(growthRate)) / 100;
    const costGrowth = Math.min(100, safe(expenseGrowth)) / 100;

    let balance = start;
    let totalIn = 0;
    let totalOut = 0;
    let firstPositiveMonth = -1;
    let lowestBalance = start;
    let negativeMonths = 0;

    const months = Array.from({ length: period }, (_, index) => {
      const monthIndex = index + 1;
      const inflow = income * Math.pow(1 + growth, index) + (index === 0 ? extraIn : 0);
      const outflow = expenses * Math.pow(1 + costGrowth, index) + (index === 0 ? extraOut : 0);
      const net = inflow - outflow;

      balance += net;
      totalIn += inflow;
      totalOut += outflow;
      lowestBalance = Math.min(lowestBalance, balance);

      if (balance < 0) negativeMonths += 1;
      if (firstPositiveMonth === -1 && balance >= start && monthIndex > 1) {
        firstPositiveMonth = monthIndex;
      }

      return {
        month: monthIndex,
        inflow,
        outflow,
        net,
        balance,
      };
    });

    const grouped = (() => {
      if (view === "monthly") return months;

      const size = view === "quarterly" ? 3 : 12;
      const result: typeof months = [];

      for (let i = 0; i < months.length; i += size) {
        const slice = months.slice(i, i + size);
        if (!slice.length) continue;

        result.push({
          month: slice[slice.length - 1].month,
          inflow: slice.reduce((sum, item) => sum + item.inflow, 0),
          outflow: slice.reduce((sum, item) => sum + item.outflow, 0),
          net: slice.reduce((sum, item) => sum + item.net, 0),
          balance: slice[slice.length - 1].balance,
        });
      }

      return result;
    })();

    const averageMonthlyFlow = months.reduce((sum, item) => sum + item.net, 0) / period;
    const baseNet = income - expenses;
    const runway = baseNet < 0 && start > 0
      ? start / Math.abs(baseNet)
      : null;

    const breakEvenMonth = months.find((item) => item.balance >= 0)?.month ?? null;
    const positiveCashFlow = months.every((item) => item.net >= 0);

    return {
      months,
      grouped,
      totalIn,
      totalOut,
      netFlow: totalIn - totalOut,
      endingBalance: balance,
      averageMonthlyFlow,
      lowestBalance,
      negativeMonths,
      runway,
      breakEvenMonth,
      positiveCashFlow,
      firstPositiveMonth,
    };
  }, [
    startingBalance,
    monthlyIncome,
    monthlyExpenses,
    oneTimeInflow,
    oneTimeOutflow,
    growthRate,
    expenseGrowth,
    period,
    view,
  ]);

  const maxValue = Math.max(
    1,
    ...projection.grouped.flatMap((item) => [
      item.balance,
      item.inflow,
      item.outflow,
    ]),
  );

  const minValue = Math.min(
    0,
    ...projection.grouped.map((item) => item.balance),
  );

  const chartMin = Math.min(minValue, 0);
  const chartMax = maxValue * 1.15;
  const chartRange = Math.max(1, chartMax - chartMin);

  const chartPoints = projection.grouped.map((item, index) => {
    const x = projection.grouped.length === 1
      ? 50
      : 50 + (index / (projection.grouped.length - 1)) * 850;
    const y = 220 - ((item.balance - chartMin) / chartRange) * 180;
    return { ...item, x, y };
  });

  const linePath = chartPoints
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const areaPath = chartPoints.length
    ? `${linePath} L ${chartPoints[chartPoints.length - 1].x} 225 L ${chartPoints[0].x} 225 Z`
    : "";

  const reset = () => {
    setStartingBalance("50000");
    setMonthlyIncome("150000");
    setMonthlyExpenses("120000");
    setOneTimeInflow("25000");
    setOneTimeOutflow("15000");
    setGrowthRate("10");
    setExpenseGrowth("5");
    setPeriod(12);
    setView("monthly");
  };

  const exportReport = () => {
    const rows = [
      ["Month", "Inflow", "Outflow", "Net Cash Flow", "Closing Balance"],
      ...projection.months.map((item) => [
        `Month ${item.month}`,
        item.inflow.toFixed(2),
        item.outflow.toFixed(2),
        item.net.toFixed(2),
        item.balance.toFixed(2),
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rupeewise-cash-flow-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const savePlan = () => {
    try {
      const plan = {
        startingBalance,
        monthlyIncome,
        monthlyExpenses,
        oneTimeInflow,
        oneTimeOutflow,
        growthRate,
        expenseGrowth,
        period,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem("rupeewise-cash-flow-plan", JSON.stringify(plan));
      setSavedMessage("Your plan has been saved on this device.");
    } catch {
      setSavedMessage("Unable to save this plan in your browser.");
    }
  };

  const sharePlan = async () => {
    const summary = [
      "RupeeWise - Business Cash Flow Plan",
      `Starting balance: ${currency(safe(startingBalance))}`,
      `Projected inflows: ${currency(projection.totalIn)}`,
      `Projected outflows: ${currency(projection.totalOut)}`,
      `Net cash flow: ${currency(projection.netFlow)}`,
      `Ending balance: ${currency(projection.endingBalance)}`,
      `Projection: ${period} months`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setSavedMessage("Cash flow summary copied to clipboard.");
    } catch {
      setSavedMessage("Clipboard access is unavailable in this browser.");
    }
  };

  const monthLabel = (month: number) => {
    if (view === "yearly") return `Year ${Math.ceil(month / 12)}`;
    if (view === "quarterly") return `Q${Math.ceil(month / 3)}`;
    return new Date(2026, month - 1, 1).toLocaleString("en-IN", { month: "short" });
  };

  const inputClass =
    "w-full min-w-0 rounded-xl border border-emerald-300/20 bg-[#041b18]/80 px-3 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-emerald-300/70 focus:ring-2 focus:ring-emerald-300/10";

  const inputField = (
    label: string,
    value: string,
    setValue: (value: string) => void,
    icon: React.ReactNode,
    hint?: string,
  ) => (
    <label className="block min-w-0">
      <span className="mb-2 flex items-center gap-2 text-xs font-medium text-white/65">
        <span className="text-emerald-300">{icon}</span>
        {label}
      </span>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={inputClass}
      />
      {hint && <span className="mt-1.5 block text-[10px] text-white/30">{hint}</span>}
    </label>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020c0b] text-white">
      <style>{`
        @keyframes cash-wave {
          0% { transform: translateX(-8%) translateY(0) rotate(-2deg); }
          50% { transform: translateX(5%) translateY(-15px) rotate(1deg); }
          100% { transform: translateX(-8%) translateY(0) rotate(-2deg); }
        }
        @keyframes cash-rise {
          0% { transform: translateY(18px) scaleY(.7); opacity:.35; }
          100% { transform: translateY(-12px) scaleY(1); opacity:1; }
        }
        @keyframes cash-coin {
          0% { transform: translate3d(0, 25px, 0) rotateY(0deg); }
          50% { transform: translate3d(25px, -35px, 0) rotateY(180deg); }
          100% { transform: translate3d(0, 25px, 0) rotateY(360deg); }
        }
        @keyframes cash-glow {
          0%,100% { opacity:.25; filter:blur(55px); }
          50% { opacity:.65; filter:blur(75px); }
        }
        @keyframes cash-flow {
          from { stroke-dashoffset: 800; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes cash-spark {
          0%,100% { opacity:.15; transform:scale(.7); }
          50% { opacity:1; transform:scale(1.4); }
        }
        @keyframes cash-bars {
          0%,100% { transform:scaleY(.55); transform-origin:bottom; }
          50% { transform:scaleY(1); transform-origin:bottom; }
        }
        @keyframes cash-tree {
          0%,100% { transform:rotate(-3deg) scale(.96); }
          50% { transform:rotate(3deg) scale(1.04); }
        }
        @keyframes cash-grid {
          from { background-position:0 0; }
          to { background-position:80px 80px; }
        }
        .cash-wave { animation:cash-wave 11s ease-in-out infinite; }
        .cash-coin { animation:cash-coin 7s ease-in-out infinite; }
        .cash-glow { animation:cash-glow 6s ease-in-out infinite; }
        .cash-flow { stroke-dasharray:18 12; animation:cash-flow 12s linear infinite; }
        .cash-spark { animation:cash-spark 2.5s ease-in-out infinite; }
        .cash-bars { animation:cash-bars 4s ease-in-out infinite; }
        .cash-tree { animation:cash-tree 5s ease-in-out infinite; transform-origin:center; }
        .cash-grid { animation:cash-grid 12s linear infinite; }
      `}</style>

      {/* Animated cash-flow environment */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#063a2c_0%,#031a16_42%,#020c0b_100%)]" />
        <div className="cash-grid absolute inset-0 opacity-30" style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.13) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        <div className="cash-glow absolute -left-40 top-[10%] h-[430px] w-[430px] rounded-full bg-emerald-400/20" />
        <div className="cash-glow absolute -right-40 top-[38%] h-[460px] w-[460px] rounded-full bg-cyan-400/15" />

        {/* Moving neon money river */}
        <svg className="cash-wave absolute left-[-10%] top-[12%] h-[500px] w-[120%] opacity-50" viewBox="0 0 1400 500" fill="none">
          <path d="M-20 340 C150 220 260 390 420 280 S680 120 830 230 S1110 350 1430 80" stroke="#00ffb2" strokeWidth="3" />
          <path className="cash-flow" d="M-20 360 C150 240 260 410 420 300 S680 140 830 250 S1110 370 1430 100" stroke="#38ffe0" strokeWidth="2" />
          <path d="M-20 390 C150 270 260 440 420 330 S680 170 830 280 S1110 400 1430 130" stroke="#00a88a" strokeWidth="1.5" />
        </svg>

        {/* Floating rupee coins */}
        {[
          ["12%", "17%", "₹", "0s"],
          ["78%", "12%", "₹", "1.5s"],
          ["88%", "48%", "₹", "3s"],
          ["28%", "65%", "₹", "2s"],
          ["64%", "78%", "₹", "4s"],
        ].map(([left, top, symbol, delay], index) => (
          <div
            key={index}
            className="cash-coin absolute grid h-11 w-11 place-items-center rounded-full border border-yellow-200/50 bg-gradient-to-br from-yellow-200/35 to-amber-500/10 font-black text-yellow-200 shadow-[0_0_25px_rgba(250,204,21,.25)]"
            style={{ left, top, animationDelay: delay }}
          >
            {symbol}
          </div>
        ))}

        {/* Growing money stack */}
        <div className="cash-tree absolute right-[12%] top-[18%] hidden h-44 w-40 md:block">
          <div className="absolute bottom-0 left-1/2 h-24 w-28 -translate-x-1/2">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="absolute left-1/2 h-5 -translate-x-1/2 rounded-full border border-yellow-200/70 bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-600 shadow-[0_0_20px_rgba(250,204,21,.3)]"
                style={{ bottom: item * 16, width: `${65 + item * 10}px` }}
              />
            ))}
          </div>
          <svg className="absolute left-1/2 top-0 h-28 w-32 -translate-x-1/2" viewBox="0 0 128 112" fill="none">
            <path d="M64 104 V49" stroke="#86efac" strokeWidth="5" strokeLinecap="round" />
            <path d="M64 68 C30 70 20 43 29 23 C52 22 68 39 64 68Z" fill="#10b981" stroke="#a7f3d0" strokeWidth="2" />
            <path d="M64 54 C62 25 83 9 106 12 C112 36 91 57 64 54Z" fill="#34d399" stroke="#a7f3d0" strokeWidth="2" />
            <path d="M64 82 C83 62 105 68 113 87 C96 105 75 101 64 82Z" fill="#059669" stroke="#6ee7b7" strokeWidth="2" />
          </svg>
          <div className="absolute -bottom-3 left-1/2 h-2 w-36 -translate-x-1/2 rounded-full bg-emerald-300/50 blur-md" />
        </div>

        {/* Rising bar visual */}
        <div className="absolute bottom-[12%] right-[5%] hidden h-40 items-end gap-3 opacity-25 lg:flex">
          {[35, 55, 42, 78, 65, 95, 110, 135].map((height, index) => (
            <div
              key={index}
              className="cash-bars w-5 rounded-t-md border border-emerald-300/70 bg-gradient-to-t from-emerald-500/10 to-emerald-300/60"
              style={{ height, animationDelay: `${index * 0.2}s` }}
            />
          ))}
        </div>

        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="cash-spark absolute h-1.5 w-1.5 rounded-full bg-emerald-200 shadow-[0_0_12px_#34d399]"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 23) % 90}%`,
              animationDelay: `${index * 0.25}s`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020c0b]/20 via-transparent to-[#020c0b]/95" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-4 py-6 sm:px-7 lg:px-10">
        {/* Top bar */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-black/20 px-4 py-2.5 text-sm text-white/75 backdrop-blur-xl transition hover:border-emerald-300/60 hover:text-emerald-200"
          >
            <ArrowLeft size={16} /> Back to Tools
          </Link>

          <div className="flex items-center gap-2 text-xs font-bold tracking-[.18em] text-emerald-200">
            <Activity size={17} />
            RUPEEWISE
            <span className="rounded-full border border-emerald-300/30 px-2 py-1 text-[9px] tracking-normal">
              <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
              LIVE PLANNER
            </span>
          </div>
        </header>

        {/* Hero */}
        <section className="mb-9 grid gap-8 lg:grid-cols-[1fr_330px] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/[0.07] px-4 py-2 text-[10px] font-bold tracking-[.2em] text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_#34d399]" />
              TOOL 08 / BUSINESS PLANNING
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              Business Cash Flow
              <span className="block bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                Planner.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
              Plan your business cash flow, forecast future balances
              and stay financially prepared for every scenario.
            </p>
          </div>

          <div className="relative rounded-3xl border border-emerald-300/25 bg-[#031b17]/60 p-5 backdrop-blur-xl">
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-300/15 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <span className="text-xs font-bold tracking-[.16em] text-emerald-200">CASH FLOW HEALTH</span>
              <Gauge size={22} className="text-emerald-300" />
            </div>
            <div className="relative mt-5 flex items-center gap-5">
              <div className="relative grid h-24 w-24 shrink-0 place-items-center rounded-full border-[7px] border-emerald-300/20">
                <div
                  className="absolute inset-[-7px] rounded-full border-[7px] border-emerald-300 border-r-transparent border-b-transparent"
                  style={{ transform: `rotate(${projection.endingBalance >= 0 ? 35 : 210}deg)` }}
                />
                <span className="text-2xl font-black text-emerald-200">
                  {projection.endingBalance >= 0 ? "✓" : "!"}
                </span>
              </div>
              <div>
                <p className="text-xl font-black">
                  {projection.endingBalance >= 0 ? "Positive Balance" : "Cash Alert"}
                </p>
                <p className="mt-2 text-xs leading-5 text-white/45">
                  {projection.endingBalance >= 0
                    ? "Your projected closing cash stays above zero."
                    : "Your projected closing cash may fall below zero."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main workspace */}
        <section className="grid gap-6 xl:grid-cols-[390px_minmax(0,1fr)]">
          {/* Inputs */}
          <div className="h-fit rounded-3xl border border-emerald-300/30 bg-[#031a16]/75 p-5 shadow-[0_0_55px_rgba(16,185,129,.08)] backdrop-blur-xl sm:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-emerald-300/25 bg-emerald-300/10 text-emerald-200">
                  <Wallet size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-black">Cash Flow Inputs</h2>
                  <p className="mt-1 text-[10px] text-white/35">Set your business numbers</p>
                </div>
              </div>
              <button onClick={reset} title="Reset values" className="rounded-xl border border-white/10 p-2 text-white/45 transition hover:border-emerald-300/40 hover:text-emerald-200">
                <RefreshCw size={16} />
              </button>
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-xs text-white/65">Forecast duration</label>
              <div className="grid grid-cols-3 gap-2">
                {([6, 12, 24] as Period[]).map((item) => (
                  <button
                    key={item}
                    onClick={() => setPeriod(item)}
                    className={`rounded-xl border px-3 py-3 text-xs font-bold transition ${
                      period === item
                        ? "border-emerald-300/60 bg-emerald-300/15 text-emerald-100 shadow-[0_0_18px_rgba(16,185,129,.12)]"
                        : "border-white/10 text-white/45 hover:border-emerald-300/30"
                    }`}
                  >
                    {item} Months
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {inputField("Starting Cash Balance (₹)", startingBalance, setStartingBalance, <Coins size={17} />)}
              {inputField("Monthly Income (₹)", monthlyIncome, setMonthlyIncome, <TrendingUp size={17} />)}
              {inputField("Monthly Expenses (₹)", monthlyExpenses, setMonthlyExpenses, <Receipt size={17} />)}
              <div className="grid grid-cols-2 gap-3">
                {inputField("One-time Inflows (₹)", oneTimeInflow, setOneTimeInflow, <Plus size={16} />)}
                {inputField("One-time Outflows (₹)", oneTimeOutflow, setOneTimeOutflow, <TrendingDown size={16} />)}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {inputField("Income Growth (%)", growthRate, setGrowthRate, <TrendingUp size={16} />, "Annualized monthly growth assumption")}
                {inputField("Expense Growth (%)", expenseGrowth, setExpenseGrowth, <TrendingDown size={16} />, "Annualized monthly cost growth assumption")}
              </div>
            </div>

            <button
              onClick={() => setSavedMessage("Your cash flow projection is updated live.")}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 px-5 py-4 text-sm font-black text-[#032019] shadow-[0_0_30px_rgba(16,185,129,.22)] transition hover:brightness-110"
            >
              <Zap size={18} /> Calculate Cash Flow <ArrowRight size={17} />
            </button>

            <p className="mt-3 text-center text-[10px] text-white/30">
              Results automatically update when inputs change.
            </p>
          </div>

          {/* Dashboard */}
          <div className="min-w-0 space-y-5">
            {/* Summary cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  label: "Total Inflows",
                  value: projection.totalIn,
                  change: "Money coming in",
                  icon: TrendingUp,
                  color: "emerald",
                },
                {
                  label: "Total Outflows",
                  value: projection.totalOut,
                  change: "Money going out",
                  icon: TrendingDown,
                  color: "orange",
                },
                {
                  label: "Net Cash Flow",
                  value: projection.netFlow,
                  change: "Inflows minus outflows",
                  icon: Activity,
                  color: "cyan",
                },
              ].map((item) => {
                const Icon = item.icon;
                const colorClass =
                  item.color === "emerald" ? "text-emerald-200 border-emerald-300/25" :
                  item.color === "orange" ? "text-orange-200 border-orange-300/25" :
                  "text-cyan-200 border-cyan-300/25";

                return (
                  <div key={item.label} className={`rounded-2xl border bg-[#041914]/65 p-4 backdrop-blur-xl ${colorClass}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">{item.label}</span>
                      <Icon size={20} />
                    </div>
                    <p className="mt-5 break-all text-xl font-black text-white sm:text-2xl">
                      {currency(item.value)}
                    </p>
                    <p className="mt-2 text-[10px] text-white/35">{item.change}</p>
                  </div>
                );
              })}
            </div>

            {/* Projection chart */}
            <div className="overflow-hidden rounded-3xl border border-emerald-300/25 bg-[#031713]/75 p-4 backdrop-blur-xl sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <BarChart3 size={22} className="text-emerald-200" />
                  <div>
                    <h2 className="text-lg font-black">Cash Flow Overview</h2>
                    <p className="mt-1 text-[10px] text-white/35">Projected cash position over time</p>
                  </div>
                </div>
                <div className="flex rounded-full border border-white/10 p-1">
                  {(["monthly", "quarterly", "yearly"] as ViewMode[]).map((item) => (
                    <button
                      key={item}
                      onClick={() => setView(item)}
                      className={`rounded-full px-3 py-2 text-[10px] font-bold capitalize transition ${
                        view === item
                          ? "bg-emerald-300 text-[#032019] shadow-[0_0_18px_rgba(16,185,129,.3)]"
                          : "text-white/45 hover:text-white"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-4 text-[10px] text-white/55">
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-300" /> Cash Balance</span>
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-cyan-400" /> Inflow</span>
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-orange-300" /> Outflow</span>
              </div>

              <div className="mt-4 w-full overflow-hidden">
                <svg viewBox="0 0 950 285" className="h-auto w-full overflow-visible" role="img" aria-label="Cash flow projection chart">
                  <defs>
                    <linearGradient id="cash-area-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity=".3" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="cash-line-gradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="50%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#5eead4" />
                    </linearGradient>
                  </defs>

                  {[40, 85, 130, 175, 220].map((y, index) => (
                    <g key={y}>
                      <line x1="48" y1={y} x2="920" y2={y} stroke="#ffffff" strokeOpacity=".09" strokeDasharray="4 6" />
                      <text x="4" y={y + 4} fill="#ffffff" fillOpacity=".45" fontSize="11">
                        {compactCurrency(chartMax - (index / 4) * chartRange)}
                      </text>
                    </g>
                  ))}

                  <path d={areaPath} fill="url(#cash-area-gradient)" />

                  {chartPoints.map((point, index) => {
                    const barX = point.x - 13;
                    const inflowHeight = Math.max(2, point.inflow / chartMax * 120);
                    const outflowHeight = Math.max(2, point.outflow / chartMax * 120);

                    return (
                      <g key={point.month}>
                        <rect
                          x={barX - 7}
                          y={220 - inflowHeight}
                          width="11"
                          height={inflowHeight}
                          rx="3"
                          fill="#22d3ee"
                          fillOpacity=".8"
                        />
                        <rect
                          x={barX + 7}
                          y={220 - outflowHeight}
                          width="11"
                          height={outflowHeight}
                          rx="3"
                          fill="#fb923c"
                          fillOpacity=".85"
                        />
                        <text x={point.x} y="250" textAnchor="middle" fill="#ffffff" fillOpacity=".55" fontSize="11">
                          {monthLabel(point.month)}
                        </text>
                      </g>
                    );
                  })}

                  <path d={linePath} fill="none" stroke="url(#cash-line-gradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

                  {chartPoints.map((point) => (
                    <g key={`dot-${point.month}`}>
                      <circle cx={point.x} cy={point.y} r="9" fill="#10b981" fillOpacity=".14" />
                      <circle cx={point.x} cy={point.y} r="4.5" fill="#6ee7b7" stroke="#022c22" strokeWidth="2" />
                    </g>
                  ))}
                </svg>
              </div>

              <div className="mt-3 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                <span className="text-white/40">Forecast duration: <b className="text-emerald-200">{period} months</b></span>
                <span className="text-white/40">Closing balance: <b className="text-white">{currency(projection.endingBalance)}</b></span>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom insights */}
        <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.1fr_.72fr]">
          <div className="rounded-3xl border border-emerald-300/20 bg-[#031713]/70 p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-yellow-300/10 text-yellow-200">
                <Lightbulb size={20} />
              </div>
              <h3 className="font-black">Cash Flow Insights</h3>
            </div>
            <div className="space-y-4 text-xs leading-5 text-white/65">
              <p className="flex gap-3">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-300" />
                {projection.endingBalance >= 0
                  ? "Your projected ending cash balance remains positive."
                  : "Your forecast shows a negative closing cash balance; review expenses or funding."}
              </p>
              <p className="flex gap-3">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-300" />
                {projection.netFlow >= 0
                  ? "Your projected total inflows are higher than total outflows."
                  : "Your projected outflows exceed inflows; consider improving collections or reducing costs."}
              </p>
              <p className="flex gap-3">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-300" />
                {projection.negativeMonths > 0
                  ? `${projection.negativeMonths} projected month(s) finish with a negative cash balance.`
                  : "No projected month ends with a negative cash balance."}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-300/20 bg-[#031713]/70 p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200">
                <Gauge size={20} />
              </div>
              <h3 className="font-black">Key Metrics</h3>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <TrendingUp size={21} className="mb-3 text-emerald-300" />
                <p className="text-[10px] text-white/40">Avg. Monthly Flow</p>
                <p className="mt-1 break-all text-base font-black">{currency(projection.averageMonthlyFlow)}</p>
              </div>
              <div>
                <ShieldCheck size={21} className="mb-3 text-emerald-300" />
                <p className="text-[10px] text-white/40">Cash Runway</p>
                <p className="mt-1 text-base font-black">
                  {projection.runway === null
                    ? "Not at risk"
                    : `${number(projection.runway)} months`}
                </p>
              </div>
              <div>
                <CalendarDays size={21} className="mb-3 text-cyan-300" />
                <p className="text-[10px] text-white/40">First Positive Month</p>
                <p className="mt-1 text-base font-black">
                  {projection.firstPositiveMonth
                    ? `Month ${projection.firstPositiveMonth}`
                    : projection.endingBalance >= 0 ? "Already positive" : "Not reached"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-purple-300/20 bg-[#031713]/70 p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-purple-300/10 text-purple-200">
                <Rocket size={20} />
              </div>
              <h3 className="font-black">Quick Actions</h3>
            </div>
            <div className="space-y-2">
              <button onClick={exportReport} className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-3 text-xs font-bold text-cyan-100 transition hover:bg-cyan-300/15">
                <Download size={15} /> Export Report
              </button>
              <button onClick={savePlan} className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-3 text-xs font-bold text-emerald-100 transition hover:bg-emerald-300/15">
                <Save size={15} /> Save Plan
              </button>
              <button onClick={sharePlan} className="flex w-full items-center justify-center gap-2 rounded-xl border border-purple-300/20 bg-purple-300/[0.07] px-3 py-3 text-xs font-bold text-purple-100 transition hover:bg-purple-300/15">
                <Share2 size={15} /> Copy Summary
              </button>
            </div>
            {savedMessage && (
              <p className="mt-3 text-center text-[10px] leading-4 text-emerald-200/80">
                {savedMessage}
              </p>
            )}
          </div>
        </section>

        {/* Closing balance highlight */}
        <section className="mt-6 rounded-3xl border border-emerald-300/25 bg-gradient-to-r from-emerald-400/[0.09] via-teal-300/[0.05] to-cyan-300/[0.08] p-5 backdrop-blur-xl sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-emerald-200">
                <PiggyBank size={19} />
                <span className="text-[10px] font-bold tracking-[.2em]">PROJECTED ENDING CASH BALANCE</span>
              </div>
              <p className="mt-3 break-all text-3xl font-black sm:text-4xl">{currency(projection.endingBalance)}</p>
              <p className="mt-2 text-xs text-white/40">Starting balance plus projected net cash flow</p>
            </div>
            <div className="rounded-2xl border border-emerald-300/20 bg-black/20 px-5 py-4">
              <p className="text-[10px] text-white/40">Lowest projected balance</p>
              <p className="mt-2 text-xl font-black text-emerald-200">{currency(projection.lowestBalance)}</p>
            </div>
          </div>
        </section>

        <footer className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7">
          <div className="text-[10px] tracking-[.18em] text-white/35">
            RUPEEWISE / BUSINESS CASH FLOW PLANNER
          </div>
          <Link
            to="/calculators/business-expense-calculator"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/25 px-5 py-3 text-xs font-bold text-emerald-100 transition hover:bg-emerald-300/10"
          >
            Next Tool: Business Expense Calculator <ArrowRight size={15} />
          </Link>
        </footer>

        <p className="pb-5 text-center text-[10px] leading-5 text-white/30">
          This planner provides estimates based on the figures and growth assumptions you enter.
          It is not a guarantee of future cash flow or a substitute for professional accounting advice.
        </p>
      </div>
    </main>
  );
}
