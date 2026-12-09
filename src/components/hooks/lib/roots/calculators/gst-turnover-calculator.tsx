
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarDays,
  Download,
  IndianRupee,
  Layers3,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Wallet,
  Activity,
  ScanLine,
} from "lucide-react";

export const Route = createFileRoute("/calculators/gst-turnover-calculator")({
  component: GSTTurnoverCalculator,
});

const months = [
  "April", "May", "June", "July", "August", "September",
  "October", "November", "December", "January", "February", "March",
];

type MonthData = {
  month: string;
  taxable: number;
  exempt: number;
  exports: number;
  purchases: number;
};

const sampleData: MonthData[] = [
  { month: "April", taxable: 120000, exempt: 10000, exports: 15000, purchases: 65000 },
  { month: "May", taxable: 145000, exempt: 8000, exports: 12000, purchases: 78000 },
  { month: "June", taxable: 132000, exempt: 12000, exports: 18000, purchases: 72000 },
  { month: "July", taxable: 168000, exempt: 9000, exports: 22000, purchases: 91000 },
  { month: "August", taxable: 155000, exempt: 11000, exports: 16000, purchases: 84000 },
  { month: "September", taxable: 190000, exempt: 14000, exports: 25000, purchases: 102000 },
  { month: "October", taxable: 210000, exempt: 12000, exports: 28000, purchases: 115000 },
  { month: "November", taxable: 185000, exempt: 10000, exports: 20000, purchases: 99000 },
  { month: "December", taxable: 230000, exempt: 15000, exports: 32000, purchases: 125000 },
  { month: "January", taxable: 215000, exempt: 13000, exports: 27000, purchases: 118000 },
  { month: "February", taxable: 245000, exempt: 16000, exports: 35000, purchases: 132000 },
  { month: "March", taxable: 280000, exempt: 18000, exports: 42000, purchases: 150000 },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const compactMoney = (value: number) => {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${Math.round(value)}`;
};

function GSTTurnoverCalculator() {
  const [data, setData] = useState<MonthData[]>(sampleData);
  const [previousYear, setPreviousYear] = useState("1800000");
  const [showPurchases, setShowPurchases] = useState(true);

  const totals = useMemo(() => {
    const taxable = data.reduce((sum, item) => sum + Math.max(0, item.taxable || 0), 0);
    const exempt = data.reduce((sum, item) => sum + Math.max(0, item.exempt || 0), 0);
    const exports = data.reduce((sum, item) => sum + Math.max(0, item.exports || 0), 0);
    const purchases = data.reduce((sum, item) => sum + Math.max(0, item.purchases || 0), 0);

    const turnover = taxable + exempt + exports;
    const activeMonths = data.filter(
      (item) => item.taxable > 0 || item.exempt > 0 || item.exports > 0
    ).length;

    const projection = activeMonths > 0
      ? (turnover / activeMonths) * 12
      : 0;

    const old = Math.max(0, Number(previousYear) || 0);
    const growth = old > 0 ? ((projection - old) / old) * 100 : null;

    return {
      taxable,
      exempt,
      exports,
      purchases,
      turnover,
      projection,
      activeMonths,
      growth,
      previousYear: old,
    };
  }, [data, previousYear]);

  const updateMonth = (
    index: number,
    key: keyof Omit<MonthData, "month">,
    value: string
  ) => {
    setData((previous) =>
      previous.map((item, i) =>
        i === index
          ? { ...item, [key]: Math.max(0, Number(value) || 0) }
          : item
      )
    );
  };

  const updatePreviousYear = (value: string) => {
    setPreviousYear(value);
  };

  const reset = () => {
    setData(months.map((month) => ({
      month,
      taxable: 0,
      exempt: 0,
      exports: 0,
      purchases: 0,
    })));
    setPreviousYear("0");
  };

  const exportCSV = () => {
    const rows = [
      ["Month", "Taxable sales", "Exempt sales", "Exports", "Purchases", "Estimated turnover"],
      ...data.map((item) => [
        item.month,
        item.taxable,
        item.exempt,
        item.exports,
        item.purchases,
        item.taxable + item.exempt + item.exports,
      ]),
      [],
      ["Total", totals.taxable, totals.exempt, totals.exports, totals.purchases, totals.turnover],
      ["Annualised projection", "", "", "", "", totals.projection],
      ["Previous financial year", "", "", "", "", totals.previousYear],
    ];

    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rupeewise-gst-turnover-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const maxBar = Math.max(
    1,
    ...data.map((item) => item.taxable + item.exempt + item.exports)
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#041012] text-white">
      <style>{`
        @keyframes turnover-bg {
          0%, 100% { transform: scale(1.04) translate3d(0,0,0); }
          50% { transform: scale(1.12) translate3d(-1%, -1%, 0); }
        }
        @keyframes turnover-scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(110vh); }
        }
        @keyframes turnover-pulse {
          0%, 100% { opacity: .35; filter: brightness(1); }
          50% { opacity: .85; filter: brightness(1.6); }
        }
        @keyframes turnover-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(5deg); }
        }
        @keyframes turnover-line {
          from { stroke-dashoffset: 1000; }
          to { stroke-dashoffset: 0; }
        }
        .turnover-bg {
          animation: turnover-bg 24s ease-in-out infinite;
        }
        .turnover-scan {
          animation: turnover-scan 10s linear infinite;
        }
        .turnover-pulse {
          animation: turnover-pulse 3.5s ease-in-out infinite;
        }
        .turnover-float {
          animation: turnover-float 7s ease-in-out infinite;
        }
        .turnover-line {
          stroke-dasharray: 1000;
          animation: turnover-line 12s linear infinite;
        }
        .turnover-bar {
          transition: height .8s cubic-bezier(.2,.8,.2,1);
        }
      `}</style>

      {/* Full-page reference image and animated overlays */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <img
          src="/images/gst-turnover-bg.webp"
          alt=""
          className="turnover-bg absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-[#041012]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041012]/25 via-[#041012]/45 to-[#041012]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#041012]/50 via-transparent to-[#041012]/50" />

        <div className="turnover-scan absolute left-0 top-0 h-40 w-full bg-gradient-to-b from-transparent via-cyan-300/[0.10] to-transparent" />

        <div className="turnover-pulse absolute left-[8%] top-[20%] h-80 w-80 rounded-full bg-cyan-400/[0.08] blur-[110px]" />
        <div className="turnover-pulse absolute bottom-[12%] right-[8%] h-96 w-96 rounded-full bg-yellow-300/[0.07] blur-[120px]" />

        <div className="turnover-float absolute left-[5%] top-[36%] hidden text-4xl font-black text-cyan-200/20 lg:block">
          ₹
        </div>
        <div className="turnover-float absolute right-[8%] top-[22%] hidden text-5xl font-black text-yellow-200/20 lg:block [animation-delay:-3s]">
          ₹
        </div>
        <div className="turnover-float absolute bottom-[18%] left-[18%] hidden text-3xl font-black text-teal-200/20 lg:block [animation-delay:-5s]">
          %
        </div>

        <svg
          className="absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <path
            className="turnover-line"
            d="M-50 520 C180 430 210 580 390 430 S650 500 790 310 S1100 420 1490 120"
            fill="none"
            stroke="#42f5e5"
            strokeWidth="1.5"
          />
          <path
            className="turnover-line"
            d="M-50 680 C180 600 260 710 440 580 S700 650 900 470 S1200 530 1490 340"
            fill="none"
            stroke="#f8dc75"
            strokeWidth="1"
            style={{ animationDelay: "-5s" }}
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-4 py-2.5 text-sm text-slate-200 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-cyan-200"
          >
            <ArrowLeft size={16} />
            Business & GST
          </Link>

          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-cyan-100/70">
            <span className="turnover-pulse h-2 w-2 rounded-full bg-cyan-300" />
            RUPEEWISE / LIVE ANALYTICS
          </div>
        </header>

        {/* Hero */}
        <section className="mb-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-transparent px-4 py-2 text-xs font-bold tracking-[0.2em] text-cyan-200 backdrop-blur-md">
              <ScanLine size={14} />
              BUSINESS TOOL 03
              <span className="h-1 w-1 rounded-full bg-yellow-300" />
              TURNOVER INTELLIGENCE
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              GST Turnover
              <span className="block bg-gradient-to-r from-cyan-200 via-teal-200 to-yellow-200 bg-clip-text text-transparent">
                Command Center.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300/75">
              Monitor monthly sales, exempt supplies, exports and purchases.
              See your estimated annual turnover evolve as you update the numbers.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-200/20 bg-transparent p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-100/60">
                LIVE DATA FEED
              </span>
              <Activity size={18} className="turnover-pulse text-cyan-200" />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/30 text-cyan-200">
                <BarChart3 size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">12-month analysis</p>
                <p className="mt-1 text-xs text-slate-400">
                  April – March financial year
                </p>
              </div>
            </div>
            <div className="mt-5 h-px bg-gradient-to-r from-cyan-300/50 via-yellow-200/20 to-transparent" />
            <p className="mt-4 text-xs text-slate-400">
              <span className="text-cyan-200">●</span> Values recalculate instantly
            </p>
          </div>
        </section>

        {/* Main metrics */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Estimated turnover",
              value: money(totals.turnover),
              icon: IndianRupee,
              color: "text-cyan-200",
              note: "Taxable + exempt + exports",
            },
            {
              label: "Taxable sales",
              value: money(totals.taxable),
              icon: TrendingUp,
              color: "text-teal-200",
              note: "Taxable outward supplies",
            },
            {
              label: "Exempt sales",
              value: money(totals.exempt),
              icon: Layers3,
              color: "text-yellow-200",
              note: "Exempt supplies entered",
            },
            {
              label: "Annual projection",
              value: money(totals.projection),
              icon: ArrowUpRight,
              color: "text-violet-200",
              note: `${totals.activeMonths} active months used`,
            },
          ].map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="group relative overflow-hidden rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-cyan-200/40"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.035] to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-slate-300/70">
                      {metric.label}
                    </p>
                    <Icon size={19} className={metric.color} />
                  </div>
                  <p className="mt-5 break-all text-2xl font-black tracking-tight text-white sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[10px] text-slate-400">
                    {metric.note}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Main chart */}
        <section className="mb-8 rounded-3xl border border-cyan-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-200">
                <Activity size={17} />
                <span className="text-[10px] font-bold tracking-[0.2em]">
                  REVENUE PERFORMANCE
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-black text-white">
                Monthly turnover flow
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Live chart based on your monthly entries
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-[10px] text-slate-300">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                Taxable
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-yellow-200" />
                Exempt + exports
              </span>
            </div>
          </div>

          <div className="relative h-[260px] border-b border-l border-white/15 px-2 pb-7 sm:h-[320px]">
            <div className="absolute inset-0 flex flex-col justify-between pb-7">
              {[0, 1, 2, 3].map((line) => (
                <div key={line} className="border-t border-dashed border-white/[0.10]" />
              ))}
            </div>

            <div className="relative flex h-full items-end justify-between gap-1 sm:gap-3">
              {data.map((item, index) => {
                const total = item.taxable + item.exempt + item.exports;
                const taxableHeight = (item.taxable / maxBar) * 100;
                const otherHeight = ((item.exempt + item.exports) / maxBar) * 100;

                return (
                  <div
                    key={item.month}
                    className="group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                  >
                    <div className="pointer-events-none absolute bottom-full z-20 mb-2 hidden whitespace-nowrap rounded-lg border border-cyan-200/20 bg-[#071819]/95 px-3 py-2 text-[10px] text-white shadow-xl group-hover:block">
                      <p className="font-bold text-cyan-200">{item.month}</p>
                      <p>{money(total)}</p>
                    </div>

                    <div className="flex w-full max-w-9 flex-col justify-end overflow-hidden rounded-t-md sm:max-w-12">
                      <div
                        className="turnover-bar w-full bg-gradient-to-t from-yellow-400/80 to-yellow-200"
                        style={{ height: `${otherHeight}%` }}
                      />
                      <div
                        className="turnover-bar w-full bg-gradient-to-t from-cyan-600 to-cyan-200"
                        style={{ height: `${taxableHeight}%` }}
                      />
                    </div>

                    <span className="absolute -bottom-6 text-[8px] text-slate-400 sm:text-[10px]">
                      {item.month.slice(0, 3)}
                    </span>
                    {index === 11 && (
                      <span className="absolute -top-6 right-0 text-[8px] text-cyan-200">
                        MAR
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-widest text-slate-500">
                TOTAL REPORTED TURNOVER
              </p>
              <p className="mt-1 text-xl font-black text-cyan-200">
                {money(totals.turnover)}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 px-4 py-2 text-xs text-slate-300">
              {totals.activeMonths} / 12 active months
            </div>
          </div>
        </section>

        {/* Data entry table */}
        <section className="mb-8 rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl sm:p-7">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-yellow-200">
                <CalendarDays size={17} />
                <span className="text-[10px] font-bold tracking-[0.2em]">
                  FINANCIAL YEAR INPUTS
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-black text-white">
                Monthly business records
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Editable sample figures. Replace them with your actual data.
              </p>
            </div>

            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-yellow-200/40 hover:text-yellow-200"
            >
              <RefreshCw size={14} /> Clear all
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-white/15 text-[10px] tracking-wider text-slate-400">
                  <th className="pb-4 pr-3">MONTH</th>
                  <th className="px-3 pb-4">TAXABLE SALES ₹</th>
                  <th className="px-3 pb-4">EXEMPT SALES ₹</th>
                  <th className="px-3 pb-4">EXPORTS ₹</th>
                  <th className="px-3 pb-4">PURCHASES ₹</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr
                    key={item.month}
                    className="border-b border-white/[0.07] transition hover:bg-white/[0.025]"
                  >
                    <td className="py-3 pr-3 text-sm font-semibold text-cyan-100">
                      {item.month}
                    </td>
                    {(["taxable", "exempt", "exports", "purchases"] as const).map((key) => (
                      <td key={key} className="px-3 py-2">
                        <input
                          type="number"
                          min="0"
                          value={item[key]}
                          onChange={(event) => updateMonth(index, key, event.target.value)}
                          className="w-32 rounded-lg border border-white/10 bg-transparent px-3 py-2 text-xs text-white outline-none transition focus:border-cyan-200/50"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="text-xs font-bold text-cyan-200">
                  <td className="pt-5">TOTAL</td>
                  <td className="px-3 pt-5">{money(totals.taxable)}</td>
                  <td className="px-3 pt-5">{money(totals.exempt)}</td>
                  <td className="px-3 pt-5">{money(totals.exports)}</td>
                  <td className="px-3 pt-5">{money(totals.purchases)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* Comparison and breakdown */}
        <section className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-violet-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-violet-200">
                  YEAR-ON-YEAR ANALYSIS
                </p>
                <h2 className="mt-2 text-xl font-black">Growth comparison</h2>
              </div>
              <TrendingUp size={23} className="text-violet-200" />
            </div>

            <label className="mt-7 block">
              <span className="mb-2 block text-xs text-slate-400">
                Previous financial year turnover (₹)
              </span>
              <input
                type="number"
                min="0"
                value={previousYear}
                onChange={(event) => updatePreviousYear(event.target.value)}
                className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-lg font-bold text-white outline-none transition focus:border-violet-200/50"
              />
            </label>

            <div className="mt-6 rounded-2xl border border-violet-200/15 p-5">
              <p className="text-[10px] tracking-widest text-slate-400">
                PROJECTED GROWTH
              </p>
              <p className={`mt-2 text-3xl font-black ${
                totals.growth === null
                  ? "text-slate-300"
                  : totals.growth >= 0
                    ? "text-emerald-200"
                    : "text-rose-300"
              }`}>
                {totals.growth === null
                  ? "—"
                  : `${totals.growth >= 0 ? "+" : ""}${totals.growth.toFixed(1)}%`}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {totals.growth === null
                  ? "Enter previous year turnover to compare."
                  : "Based on current annualised projection versus previous year."}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-yellow-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-yellow-200">
                  TURNOVER COMPOSITION
                </p>
                <h2 className="mt-2 text-xl font-black">Business breakdown</h2>
              </div>
              <Wallet size={23} className="text-yellow-200" />
            </div>

            {[
              { label: "Taxable sales", value: totals.taxable, color: "bg-cyan-300" },
              { label: "Exempt sales", value: totals.exempt, color: "bg-yellow-200" },
              { label: "Exports", value: totals.exports, color: "bg-violet-300" },
            ].map((item) => (
              <div key={item.label} className="mt-6">
                <div className="mb-2 flex justify-between gap-3 text-xs">
                  <span className="text-slate-300">{item.label}</span>
                  <span className="font-semibold text-white">{money(item.value)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                    style={{
                      width: `${totals.turnover > 0 ? (item.value / totals.turnover) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}

            <button
              onClick={() => setShowPurchases((value) => !value)}
              className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400 transition hover:text-white"
            >
              <span>Purchases recorded separately</span>
              <span className="font-bold text-yellow-200">
                {showPurchases ? money(totals.purchases) : "Show"}
              </span>
            </button>
          </div>
        </section>

        {/* Projection panel */}
        <section className="relative mb-8 overflow-hidden rounded-3xl border border-cyan-200/20 bg-transparent p-6 backdrop-blur-xl sm:p-9">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-300/[0.055] via-transparent to-yellow-200/[0.045]" />
          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="flex items-center gap-2 text-cyan-200">
                <Sparkles size={17} />
                <span className="text-[10px] font-bold tracking-[0.2em]">
                  PROJECTED FINANCIAL OUTLOOK
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                Your estimated annual turnover
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Projection annualises the average turnover of months containing
                entered sales, exempt supplies or exports. It is an estimate,
                not a forecast or statutory GST determination.
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-xs tracking-widest text-slate-400">
                12-MONTH PROJECTION
              </p>
              <p className="mt-2 break-all text-3xl font-black text-cyan-200 sm:text-4xl">
                {money(totals.projection)}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {totals.activeMonths} active months considered
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7">
          <div className="flex items-center gap-2 text-[10px] tracking-widest text-slate-500">
            <Building2 size={15} />
            RUPEEWISE / BUSINESS ANALYTICS
          </div>
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-transparent px-5 py-3 text-xs font-bold text-cyan-100 transition hover:bg-cyan-200/[0.07]"
          >
            <Download size={16} />
            Export turnover report
          </button>
        </div>

        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-yellow-200/15 bg-transparent p-4">
          <Sparkles size={17} className="mt-0.5 shrink-0 text-yellow-200" />
          <p className="text-xs leading-5 text-slate-400">
            This tool provides an estimate using the figures you enter. GST
            aggregate turnover has a specific statutory meaning and may include
            other supplies across India under the same PAN. Confirm the
            applicable definition, exclusions, threshold and reporting
            requirements with official GST guidance or a qualified tax
            professional before relying on this calculation for compliance.
          </p>
        </div>
      </div>
    </main>
  );
}
