
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Activity,
  BadgePercent,
  ChartNoAxesCombined,
  CircleDollarSign,
  Download,
  Gauge,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const Route = createFileRoute("/calculators/profit-margin-calculator")({
  component: ProfitMarginCalculator,
});

const currency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

const numberValue = (value: string) => Math.max(0, Number(value) || 0);

function ProfitMarginCalculator() {
  const [sellingPrice, setSellingPrice] = useState("1500");
  const [costPrice, setCostPrice] = useState("900");
  const [extraCosts, setExtraCosts] = useState("100");
  const [quantity, setQuantity] = useState("1");

  const result = useMemo(() => {
    const selling = numberValue(sellingPrice);
    const cost = numberValue(costPrice);
    const extra = numberValue(extraCosts);
    const units = Math.max(1, numberValue(quantity));

    const revenue = selling * units;
    const productCost = cost * units;
    const operatingCost = extra * units;
    const totalCost = productCost + operatingCost;
    const grossProfit = revenue - productCost;
    const netProfit = revenue - totalCost;

    const margin = revenue > 0 ? (netProfit / revenue) * 100 : 0;
    const markup = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;
    const costRatio = revenue > 0 ? (totalCost / revenue) * 100 : 0;

    return {
      revenue,
      productCost,
      operatingCost,
      totalCost,
      grossProfit,
      netProfit,
      margin,
      markup,
      costRatio,
    };
  }, [sellingPrice, costPrice, extraCosts, quantity]);

  const reset = () => {
    setSellingPrice("1500");
    setCostPrice("900");
    setExtraCosts("100");
    setQuantity("1");
  };

  const exportReport = () => {
    const rows = [
      ["Profit Margin Calculator", "RupeeWise"],
      ["Selling price per unit", sellingPrice],
      ["Product cost per unit", costPrice],
      ["Extra cost per unit", extraCosts],
      ["Quantity", quantity],
      ["Total revenue", result.revenue],
      ["Product cost", result.productCost],
      ["Extra costs", result.operatingCost],
      ["Total cost", result.totalCost],
      ["Gross profit", result.grossProfit],
      ["Net profit", result.netProfit],
      ["Profit margin (%)", result.margin.toFixed(2)],
      ["Markup (%)", result.markup.toFixed(2)],
    ];

    const csv = rows.map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rupeewise-profit-margin-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const positive = result.netProfit >= 0;
  const ringValue = Math.min(100, Math.max(0, result.margin));
  const ringCircumference = 2 * Math.PI * 76;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#06110c] text-white">
      <style>{`
        @keyframes profit-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes profit-orbit-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes profit-pulse {
          0%,100% { opacity:.35; transform:scale(.94); }
          50% { opacity:.9; transform:scale(1.06); }
        }
        @keyframes profit-particle {
          0% { transform:translateY(30px) translateX(0); opacity:0; }
          20% { opacity:.8; }
          80% { opacity:.65; }
          100% { transform:translateY(-160px) translateX(30px); opacity:0; }
        }
        @keyframes profit-flow {
          from { stroke-dashoffset:500; }
          to { stroke-dashoffset:0; }
        }
        @keyframes profit-bars {
          0%,100% { transform:scaleY(.48); }
          50% { transform:scaleY(1); }
        }
        @keyframes profit-scan {
          from { transform:translateY(-100%); }
          to { transform:translateY(110vh); }
        }
        @keyframes profit-number {
          0%,100% { text-shadow:0 0 10px rgba(163,230,53,.2); }
          50% { text-shadow:0 0 28px rgba(163,230,53,.65); }
        }
        .profit-orbit { animation:profit-orbit 32s linear infinite; transform-origin:center; }
        .profit-orbit-reverse { animation:profit-orbit-reverse 23s linear infinite; transform-origin:center; }
        .profit-pulse { animation:profit-pulse 4s ease-in-out infinite; }
        .profit-flow { stroke-dasharray:12 12; animation:profit-flow 12s linear infinite; }
        .profit-scan { animation:profit-scan 11s linear infinite; }
        .profit-number { animation:profit-number 3s ease-in-out infinite; }
        .profit-particle { animation:profit-particle 9s linear infinite; }
        .profit-bars { transform-origin:bottom; animation:profit-bars 3s ease-in-out infinite; }
        .profit-ring { transition:stroke-dashoffset .8s ease; }
        @media(prefers-reduced-motion:reduce) {
          .profit-orbit,.profit-orbit-reverse,.profit-pulse,.profit-flow,
          .profit-scan,.profit-number,.profit-particle,.profit-bars {
            animation:none!important;
          }
        }
      `}</style>

      {/* Live generated background — no static wallpaper */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(40,110,58,.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(3,15,9,.8),rgba(5,20,12,.35),rgba(3,13,9,.85))]" />

        <div className="profit-pulse absolute left-[15%] top-[12%] h-80 w-80 rounded-full bg-lime-400/[0.10] blur-[110px]" />
        <div className="profit-pulse absolute bottom-[10%] right-[12%] h-96 w-96 rounded-full bg-emerald-400/[0.10] blur-[130px]" />

        {/* Animated profit engine */}
        <svg
          viewBox="0 0 1000 1000"
          className="absolute left-1/2 top-[38%] h-[900px] w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-35 sm:opacity-45"
          fill="none"
        >
          <defs>
            <radialGradient id="profitGlow">
              <stop offset="0%" stopColor="#a3e635" stopOpacity=".18" />
              <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="profitStroke" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#a3e635" />
              <stop offset="50%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#bef264" />
            </linearGradient>
          </defs>

          <circle cx="500" cy="500" r="360" fill="url(#profitGlow)" />

          <g className="profit-orbit">
            <circle cx="500" cy="500" r="330" stroke="#a3e635" strokeOpacity=".35" strokeWidth="1" strokeDasharray="2 12" />
            <circle cx="500" cy="170" r="8" fill="#bef264" />
            <circle cx="830" cy="500" r="5" fill="#34d399" />
            <circle cx="500" cy="830" r="8" fill="#a3e635" />
            <circle cx="170" cy="500" r="5" fill="#34d399" />
          </g>

          <g className="profit-orbit-reverse">
            <circle cx="500" cy="500" r="265" stroke="#34d399" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="5 14" />
            <circle cx="500" cy="235" r="5" fill="#34d399" />
            <circle cx="765" cy="500" r="7" fill="#bef264" />
            <circle cx="500" cy="765" r="5" fill="#34d399" />
            <circle cx="235" cy="500" r="7" fill="#bef264" />
          </g>

          <circle cx="500" cy="500" r="190" stroke="#a3e635" strokeOpacity=".15" strokeWidth="1" />
          <circle cx="500" cy="500" r="155" stroke="#34d399" strokeOpacity=".25" strokeWidth="1" strokeDasharray="3 9" />

          <path
            className="profit-flow"
            d="M170 560 C260 500 310 580 390 475 S540 450 610 370 S750 330 830 240"
            stroke="url(#profitStroke)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="M180 660 L180 590 L260 590 L260 530 L340 530 L340 450 L420 450 L420 490 L500 490 L500 370 L580 370 L580 320 L660 320 L660 260 L740 260 L740 210 L820 210"
            stroke="#a3e635"
            strokeOpacity=".25"
            strokeWidth="2"
          />

          {[180, 260, 340, 420, 500, 580, 660, 740, 820].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={660 - [65, 110, 150, 210, 270, 330, 380, 440, 500][i]}
              width="15"
              height={[65, 110, 150, 210, 270, 330, 380, 440, 500][i]}
              rx="4"
              fill="#a3e635"
              fillOpacity=".16"
            />
          ))}
        </svg>

        {/* Moving scan light */}
        <div className="profit-scan absolute left-0 top-0 h-40 w-full bg-gradient-to-b from-transparent via-lime-300/[0.07] to-transparent" />

        {/* Floating particles */}
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            className="profit-particle absolute bottom-0 h-1 w-1 rounded-full bg-lime-200 shadow-[0_0_12px_#a3e635]"
            style={{
              left: `${(i * 37 + 8) % 100}%`,
              animationDelay: `${(i % 9) * -1}s`,
              animationDuration: `${7 + (i % 5)}s`,
            }}
          />
        ))}

        <div className="absolute right-[8%] top-[22%] hidden text-3xl font-black text-lime-200/20 lg:block">%</div>
        <div className="absolute bottom-[20%] left-[8%] hidden text-2xl font-black text-emerald-200/20 lg:block">₹</div>
      </div>

      <div className="relative mx-auto max-w-[1450px] px-4 py-7 sm:px-7 lg:px-10">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-4 py-2.5 text-sm text-slate-200 backdrop-blur-xl transition hover:border-lime-300/50 hover:text-lime-200"
          >
            <ArrowLeft size={16} />
            Business & GST
          </Link>

          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.22em] text-lime-200/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
            PROFIT ENGINE / LIVE
          </div>
        </header>

        <section className="mb-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/25 bg-transparent px-4 py-2 text-[10px] font-bold tracking-[.2em] text-lime-200 backdrop-blur-xl">
              <Sparkles size={14} />
              BUSINESS TOOL 04
              <span className="h-1 w-1 rounded-full bg-emerald-300" />
              PROFIT INTELLIGENCE
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              Profit Margin
              <span className="block bg-gradient-to-r from-lime-200 via-emerald-300 to-green-200 bg-clip-text text-transparent">
                Engine.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300/75">
              Understand what every sale actually earns. Track revenue,
              product costs, extra expenses, gross profit and net margin
              through a live financial visualization.
            </p>
          </div>

          <div className="rounded-3xl border border-lime-200/20 bg-transparent p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[.2em] text-lime-100/60">
                ENGINE STATUS
              </span>
              <Activity size={18} className="animate-pulse text-lime-200" />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-lime-300/30 text-lime-200">
                <ChartNoAxesCombined size={24} />
              </div>
              <div>
                <p className="text-sm font-bold">Live calculations</p>
                <p className="mt-1 text-xs text-slate-400">Instantly updated metrics</p>
              </div>
            </div>
            <div className="mt-5 h-px bg-gradient-to-r from-lime-300/50 to-transparent" />
            <p className="mt-4 text-xs text-slate-400">
              <span className="text-lime-300">●</span> Visualization active
            </p>
          </div>
        </section>

        {/* Main result */}
        <section className="mb-8 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-lime-200/25 bg-transparent p-6 backdrop-blur-xl sm:p-8">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-300/[0.07] blur-3xl" />
            <div className="relative flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="text-[10px] font-bold tracking-[.2em] text-lime-200">
                  NET PROFIT MARGIN
                </p>
                <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                  {result.margin.toFixed(2)}%
                </h2>
                <p className="mt-2 text-xs text-slate-400">
                  Net profit as a percentage of revenue
                </p>
              </div>

              <div className="relative flex h-44 w-44 items-center justify-center">
                <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90">
                  <circle cx="90" cy="90" r="76" stroke="rgba(255,255,255,.09)" strokeWidth="11" fill="none" />
                  <circle
                    cx="90"
                    cy="90"
                    r="76"
                    stroke={positive ? "#a3e635" : "#fb7185"}
                    strokeWidth="11"
                    strokeLinecap="round"
                    fill="none"
                    className="profit-ring"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringCircumference * (1 - ringValue / 100)}
                  />
                  <circle cx="90" cy="90" r="57" stroke="rgba(163,230,53,.15)" strokeDasharray="3 6" fill="none" />
                </svg>
                <div className="absolute text-center">
                  <Gauge size={21} className="mx-auto mb-2 text-lime-200" />
                  <p className="profit-number text-2xl font-black">{result.margin.toFixed(1)}%</p>
                  <p className="mt-1 text-[9px] tracking-widest text-slate-400">MARGIN</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-200/20 bg-transparent p-6 backdrop-blur-xl sm:p-8">
            <p className="text-[10px] font-bold tracking-[.2em] text-emerald-200">
              NET PROFIT GENERATED
            </p>
            <p className={`mt-5 break-all text-3xl font-black sm:text-4xl ${positive ? "text-emerald-200" : "text-rose-300"}`}>
              {currency(result.netProfit)}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              After product and additional costs
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 p-4">
                <p className="text-[10px] text-slate-400">Gross profit</p>
                <p className="mt-2 text-lg font-bold text-lime-200">{currency(result.grossProfit)}</p>
              </div>
              <div className="rounded-2xl border border-white/10 p-4">
                <p className="text-[10px] text-slate-400">Markup</p>
                <p className="mt-2 text-lg font-bold text-emerald-200">{result.markup.toFixed(2)}%</p>
              </div>
            </div>
          </div>
        </section>

        {/* Inputs */}
        <section className="mb-8 rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl sm:p-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-lime-200">
                <Wallet size={17} />
                <span className="text-[10px] font-bold tracking-[.2em]">YOUR BUSINESS NUMBERS</span>
              </div>
              <h2 className="mt-2 text-2xl font-black">Profit configuration</h2>
              <p className="mt-1 text-xs text-slate-400">Change any value to update the live profit engine.</p>
            </div>

            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-lime-300/40 hover:text-lime-200"
            >
              <RefreshCw size={14} /> Reset values
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Selling price / unit",
                value: sellingPrice,
                setter: setSellingPrice,
                icon: CircleDollarSign,
                hint: "Revenue per item",
              },
              {
                label: "Product cost / unit",
                value: costPrice,
                setter: setCostPrice,
                icon: Wallet,
                hint: "Purchase or production cost",
              },
              {
                label: "Extra cost / unit",
                value: extraCosts,
                setter: setExtraCosts,
                icon: BadgePercent,
                hint: "Packaging, shipping etc.",
              },
              {
                label: "Quantity sold",
                value: quantity,
                setter: setQuantity,
                icon: TrendingUp,
                hint: "Number of units",
              },
            ].map((field) => {
              const Icon = field.icon;
              return (
                <label key={field.label} className="block">
                  <span className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Icon size={15} className="text-lime-200" />
                    {field.label}
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={field.value}
                    onChange={(event) => field.setter(event.target.value)}
                    className="w-full rounded-2xl border border-white/15 bg-transparent px-4 py-4 text-xl font-bold text-white outline-none transition placeholder:text-white/30 focus:border-lime-300/60"
                  />
                  <span className="mt-2 block text-[10px] text-slate-500">{field.hint}</span>
                </label>
              );
            })}
          </div>
        </section>

        {/* Live visual revenue engine */}
        <section className="mb-8 rounded-3xl border border-emerald-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-8">
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[.2em] text-emerald-200">LIVE REVENUE ENGINE</p>
              <h2 className="mt-2 text-2xl font-black">Where your money goes</h2>
              <p className="mt-1 text-xs text-slate-400">Animated breakdown updates with your inputs.</p>
            </div>
            <Activity className="animate-pulse text-lime-200" size={22} />
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-center">
            <div>
              {[
                { label: "Total revenue", amount: result.revenue, color: "from-lime-300 to-emerald-300" },
                { label: "Product cost", amount: result.productCost, color: "from-sky-300 to-cyan-400" },
                { label: "Additional costs", amount: result.operatingCost, color: "from-amber-200 to-orange-400" },
                { label: "Net profit", amount: Math.max(0, result.netProfit), color: "from-emerald-300 to-green-500" },
              ].map((item) => (
                <div key={item.label} className="mb-6">
                  <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-300">{item.label}</span>
                    <span className="font-bold text-white">{currency(item.amount)}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full border border-white/10 bg-white/[0.04]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`}
                      style={{
                        width: `${result.revenue > 0 ? Math.min(100, (item.amount / result.revenue) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="relative flex h-64 items-end justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 p-5">
              <div className="absolute inset-0 bg-gradient-to-t from-lime-300/[0.06] to-transparent" />
              {[32, 55, 42, 74, 60, 88, 68, 96, 76, 100].map((height, index) => (
                <div
                  key={index}
                  className="profit-bars relative z-10 w-4 rounded-t-full bg-gradient-to-t from-emerald-700 via-emerald-400 to-lime-200 shadow-[0_0_12px_rgba(163,230,53,.25)]"
                  style={{
                    height: `${height}%`,
                    animationDelay: `${index * -0.22}s`,
                    animationDuration: `${2.4 + (index % 4) * 0.35}s`,
                  }}
                />
              ))}
              <div className="absolute bottom-3 left-4 right-4 flex justify-between text-[9px] tracking-widest text-slate-500">
                <span>COST</span>
                <span>REVENUE</span>
                <span>PROFIT</span>
              </div>
            </div>
          </div>
        </section>

        {/* Financial summary */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            { title: "Total revenue", value: result.revenue, detail: "Selling price × quantity", icon: CircleDollarSign },
            { title: "Total cost", value: result.totalCost, detail: "Product cost + extra cost", icon: Wallet },
            { title: "Gross profit", value: result.grossProfit, detail: "Revenue − product cost", icon: TrendingUp },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl transition hover:border-lime-200/30">
                <Icon size={20} className="text-lime-200" />
                <p className="mt-4 text-xs text-slate-400">{item.title}</p>
                <p className="mt-2 break-all text-2xl font-black">{currency(item.value)}</p>
                <p className="mt-2 text-[10px] text-slate-500">{item.detail}</p>
              </div>
            );
          })}
        </section>

        <section className="mb-8 rounded-3xl border border-lime-200/20 bg-transparent p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-lime-200">
                <Sparkles size={17} />
                <span className="text-[10px] font-bold tracking-[.2em]">YOUR PROFIT SNAPSHOT</span>
              </div>
              <h2 className="mt-3 text-2xl font-black">Ready to review your numbers?</h2>
              <p className="mt-2 text-sm text-slate-400">
                Export your current calculation as a CSV report.
              </p>
            </div>
            <button
              onClick={exportReport}
              className="inline-flex items-center gap-2 rounded-xl border border-lime-200/40 bg-transparent px-6 py-3.5 text-sm font-bold text-lime-100 transition hover:bg-lime-200/[0.08]"
            >
              <Download size={17} /> Export report
            </button>
          </div>
        </section>

        <div className="mb-5 rounded-2xl border border-white/10 bg-transparent p-4 text-xs leading-6 text-slate-400">
          <strong className="text-slate-200">Calculation note:</strong> This calculator
          treats selling price, product cost and additional costs as per-unit
          amounts. Net profit here is a simplified estimate before taxes and any
          costs not entered. It is not a substitute for full business accounts.
          A negative margin means the entered costs exceed revenue.
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-7 text-[10px] tracking-widest text-slate-500">
          <span>RUPEEWISE / PROFIT INTELLIGENCE</span>
          <span>BUSINESS TOOL 04</span>
        </footer>
      </div>
    </main>
  );
}
