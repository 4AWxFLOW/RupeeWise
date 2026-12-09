
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  BarChart3,
  CalendarDays,
  ChartNoAxesCombined,
  Download,
  Gauge,
  IndianRupee,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/revenue-growth-calculator")({
  component: RevenueGrowthCalculator,
});

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const compact = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

function RevenueGrowthCalculator() {
  const [startingRevenue, setStartingRevenue] = useState("500000");
  const [endingRevenue, setEndingRevenue] = useState("850000");
  const [period, setPeriod] = useState("12");
  const [targetRevenue, setTargetRevenue] = useState("1500000");
  const [projectionMonths, setProjectionMonths] = useState("12");

  const result = useMemo(() => {
    const start = Math.max(0, Number(startingRevenue) || 0);
    const end = Math.max(0, Number(endingRevenue) || 0);
    const months = Math.max(1, Number(period) || 1);
    const target = Math.max(0, Number(targetRevenue) || 0);
    const projection = Math.max(1, Number(projectionMonths) || 1);

    const change = end - start;
    const growth = start > 0 ? (change / start) * 100 : 0;
    const monthlyRate =
      start > 0 && end > 0 ? Math.pow(end / start, 1 / months) - 1 : 0;
    const cagr = (Math.pow(Math.max(0, end / (start || 1)), 12 / months) - 1) * 100;
    const monthlyGrowth = monthlyRate * 100;
    const annualizedGrowth = (Math.pow(1 + monthlyRate, 12) - 1) * 100;
    const projected = end * Math.pow(1 + monthlyRate, projection);
    const targetMonths =
      monthlyRate > 0 && end > 0 && target > end
        ? Math.log(target / end) / Math.log(1 + monthlyRate)
        : 0;

    const points = Array.from({ length: 13 }, (_, index) => ({
      month: index,
      revenue: start + (end - start) * (index / 12),
    }));

    return {
      start,
      end,
      target,
      change,
      growth,
      monthlyGrowth,
      cagr,
      annualizedGrowth,
      projected,
      targetMonths,
      points,
    };
  }, [startingRevenue, endingRevenue, period, targetRevenue, projectionMonths]);

  const maxRevenue = Math.max(
    result.start,
    result.end,
    result.projected,
    result.target,
    1,
  ) * 1.15;

  const chartPoints = result.points
    .map((point, index) => {
      const x = 35 + index * 53;
      const y = 250 - (point.revenue / maxRevenue) * 205;
      return `${x},${Math.max(30, y)}`;
    })
    .join(" ");

  const handleReset = () => {
    setStartingRevenue("500000");
    setEndingRevenue("850000");
    setPeriod("12");
    setTargetRevenue("1500000");
    setProjectionMonths("12");
  };

  const exportCSV = () => {
    const rows = [
      ["Revenue Growth Report", "Value"],
      ["Starting Revenue", result.start],
      ["Ending Revenue", result.end],
      ["Revenue Change", result.change],
      ["Total Growth (%)", result.growth.toFixed(2)],
      ["Monthly Growth (%)", result.monthlyGrowth.toFixed(2)],
      ["Annualized Growth (%)", result.annualizedGrowth.toFixed(2)],
      ["CAGR (%)", result.cagr.toFixed(2)],
      ["Projected Revenue", result.projected.toFixed(2)],
      ["Target Revenue", result.target],
      ["Estimated Months to Target", result.targetMonths.toFixed(1)],
    ];
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rupeewise-revenue-growth-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090f] text-white">
      <style>{`
        @keyframes rg-rise {
          0% { transform: translateY(110%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes rg-pulse {
          0%,100% { opacity: .35; filter: drop-shadow(0 0 2px #fb7185); }
          50% { opacity: 1; filter: drop-shadow(0 0 12px #fb7185); }
        }
        @keyframes rg-flow {
          from { stroke-dashoffset: 900; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes rg-scan {
          0% { transform: translateY(-120%); }
          100% { transform: translateY(500%); }
        }
        @keyframes rg-float {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(5deg); }
        }
        @keyframes rg-glow {
          0%,100% { opacity: .25; transform: scale(.94); }
          50% { opacity: .65; transform: scale(1.08); }
        }
        .rg-glass {
          background: linear-gradient(135deg,rgba(255,255,255,.075),rgba(255,255,255,.018));
          border: 1px solid rgba(255,255,255,.11);
          backdrop-filter: blur(22px);
          box-shadow: 0 18px 60px rgba(0,0,0,.22);
        }
        .rg-grid {
          background-image: linear-gradient(rgba(251,113,133,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(251,113,133,.055) 1px,transparent 1px);
          background-size: 44px 44px;
        }
        .rg-rise { animation: rg-rise 1.3s cubic-bezier(.2,.8,.2,1) both; transform-origin: bottom; }
        .rg-flow { stroke-dasharray: 900; animation: rg-flow 5s linear infinite; }
        .rg-pulse { animation: rg-pulse 2.4s ease-in-out infinite; }
        .rg-float { animation: rg-float 5s ease-in-out infinite; }
        .rg-scan { animation: rg-scan 7s linear infinite; }
        .rg-glow { animation: rg-glow 4s ease-in-out infinite; }
      `}</style>

      <div className="rg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-rose-600/15 blur-[120px] rg-glow" />
      <div className="pointer-events-none absolute -right-40 top-80 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[140px] rg-glow" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden opacity-30">
        <div className="rg-scan h-20 w-full bg-gradient-to-b from-transparent via-rose-400/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-7 lg:px-10">
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 transition hover:border-rose-400/40 hover:text-white"
          >
            <ArrowLeft size={16} /> Business & GST
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs font-semibold tracking-wider text-rose-300">
            <span className="rg-pulse h-2 w-2 rounded-full bg-rose-400" />
            LIVE GROWTH ANALYTICS
          </div>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-[32px] border border-rose-300/15 bg-gradient-to-br from-[#25131d]/90 via-[#15121b]/90 to-[#10121c]/90 p-6 sm:p-10">
          <div className="absolute right-0 top-0 h-full w-1/2 opacity-30">
            <div className="absolute inset-0 bg-gradient-to-l from-rose-500/20 to-transparent" />
            <div className="flex h-full items-end justify-end gap-2 px-8">
              {[28, 43, 35, 58, 49, 70, 62, 88, 76, 100].map((height, i) => (
                <div
                  key={i}
                  className="rg-rise w-5 rounded-t-lg border border-rose-300/30 bg-gradient-to-t from-rose-600/20 to-rose-300/60 sm:w-8"
                  style={{ height: `${height}%`, animationDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-300/10 px-3 py-1.5 text-xs font-medium text-rose-200">
              <Sparkles size={14} /> BUSINESS PERFORMANCE STUDIO
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
              Revenue <span className="bg-gradient-to-r from-rose-300 via-orange-300 to-amber-200 bg-clip-text text-transparent">Growth</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Understand your business momentum. Measure revenue growth, calculate CAGR and forecast where your business could be heading.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <div className="rg-glass rounded-2xl px-4 py-3">
                <div className="text-[10px] uppercase tracking-[.2em] text-white/40">Growth engine</div>
                <div className="mt-1 flex items-center gap-2 text-sm font-bold text-rose-200"><TrendingUp size={16} /> Performance</div>
              </div>
              <div className="rg-glass rounded-2xl px-4 py-3">
                <div className="text-[10px] uppercase tracking-[.2em] text-white/40">Projection mode</div>
                <div className="mt-1 flex items-center gap-2 text-sm font-bold text-orange-200"><Activity size={16} /> Forecasting</div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <section className="rg-glass rounded-[28px] p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold tracking-[.2em] text-rose-300">INPUT CONTROL</div>
                <h2 className="mt-2 text-2xl font-bold">Your revenue data</h2>
              </div>
              <div className="rg-float rounded-2xl border border-rose-300/20 bg-rose-300/10 p-3 text-rose-200">
                <Wallet size={23} />
              </div>
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Starting revenue (₹)</span>
                <div className="flex items-center rounded-xl border border-white/10 bg-black/25 px-3 focus-within:border-rose-300/60">
                  <IndianRupee size={17} className="text-rose-300" />
                  <input type="number" min="0" value={startingRevenue} onChange={(e) => setStartingRevenue(e.target.value)} className="w-full bg-transparent px-3 py-3 text-lg font-semibold outline-none" />
                </div>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Ending revenue (₹)</span>
                <div className="flex items-center rounded-xl border border-white/10 bg-black/25 px-3 focus-within:border-rose-300/60">
                  <IndianRupee size={17} className="text-rose-300" />
                  <input type="number" min="0" value={endingRevenue} onChange={(e) => setEndingRevenue(e.target.value)} className="w-full bg-transparent px-3 py-3 text-lg font-semibold outline-none" />
                </div>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Period duration (months)</span>
                <div className="flex items-center rounded-xl border border-white/10 bg-black/25 px-3 focus-within:border-rose-300/60">
                  <CalendarDays size={17} className="text-rose-300" />
                  <input type="number" min="1" value={period} onChange={(e) => setPeriod(e.target.value)} className="w-full bg-transparent px-3 py-3 text-lg font-semibold outline-none" />
                </div>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Target revenue (₹)</span>
                  <input type="number" min="0" value={targetRevenue} onChange={(e) => setTargetRevenue(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-sm outline-none focus:border-rose-300/60" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Forecast (months)</span>
                  <input type="number" min="1" value={projectionMonths} onChange={(e) => setProjectionMonths(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-sm outline-none focus:border-rose-300/60" />
                </label>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button onClick={handleReset} className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/70 transition hover:bg-white/10">
                <RefreshCw size={15} /> Reset
              </button>
              <button onClick={exportCSV} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-rose-950/30 transition hover:brightness-110">
                <Download size={15} /> Export CSV
              </button>
            </div>
          </section>

          <section className="space-y-5">
            <div className="rg-glass relative overflow-hidden rounded-[28px] p-5 sm:p-7">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-rose-500/10 blur-3xl" />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold tracking-[.2em] text-white/40">TOTAL REVENUE GROWTH</div>
                  <div className={`mt-3 text-5xl font-black tracking-tight ${result.growth >= 0 ? "text-rose-300" : "text-orange-300"}`}>
                    {result.growth.toFixed(2)}%
                  </div>
                  <div className="mt-2 text-sm text-white/50">Change across the selected period</div>
                </div>
                <div className="rg-float rounded-2xl border border-rose-300/20 bg-rose-300/10 p-4 text-rose-200">
                  <ChartNoAxesCombined size={30} />
                </div>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/40">Revenue increase</div>
                  <div className="mt-2 text-lg font-bold text-white">{money(result.change)}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/40">Annualized growth</div>
                  <div className="mt-2 text-lg font-bold text-rose-200">{result.annualizedGrowth.toFixed(2)}%</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Monthly growth", value: `${result.monthlyGrowth.toFixed(2)}%`, icon: Activity },
                { label: "CAGR", value: `${result.cagr.toFixed(2)}%`, icon: Gauge },
                { label: "Starting revenue", value: money(result.start), icon: Wallet },
                { label: "Ending revenue", value: money(result.end), icon: IndianRupee },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rg-glass rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-rose-300/30">
                    <Icon size={18} className="text-rose-300" />
                    <div className="mt-3 text-xs text-white/40">{item.label}</div>
                    <div className="mt-1 break-words text-lg font-bold">{item.value}</div>
                  </div>
                );
              })}
            </div>

            <div className="rg-glass rounded-[28px] p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs tracking-[.2em] text-rose-300">REVENUE TRAJECTORY</div>
                  <h3 className="mt-1 text-lg font-bold">Growth curve</h3>
                </div>
                <BarChart3 className="text-rose-300" />
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-black/20 p-2">
                <svg viewBox="0 0 700 280" className="w-full" role="img" aria-label="Revenue growth line chart">
                  {[50, 100, 150, 200, 250].map((y) => (
                    <line key={y} x1="25" y1={y} x2="670" y2={y} stroke="rgba(255,255,255,.08)" strokeDasharray="4 8" />
                  ))}
                  <defs>
                    <linearGradient id="rg-area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#fb7185" stopOpacity=".32" />
                      <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon points={`35,260 ${chartPoints} 671,260`} fill="url(#rg-area)" />
                  <polyline points={chartPoints} fill="none" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="rg-flow" />
                  {result.points.map((point, index) => {
                    const x = 35 + index * 53;
                    const y = Math.max(30, 250 - (point.revenue / maxRevenue) * 205);
                    return <circle key={index} cx={x} cy={y} r={index === 12 ? 7 : 4} fill="#fda4af" className="rg-pulse" />;
                  })}
                  <text x="35" y="275" fill="rgba(255,255,255,.4)" fontSize="11">Start</text>
                  <text x="620" y="275" fill="rgba(255,255,255,.4)" fontSize="11">End</text>
                </svg>
              </div>
              <div className="mt-3 flex justify-between text-xs text-white/40">
                <span>Beginning revenue</span>
                <span>Ending revenue</span>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rg-glass relative overflow-hidden rounded-[28px] p-6">
            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-orange-500/10 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <div className="rounded-xl bg-orange-400/10 p-3 text-orange-200"><Target size={23} /></div>
              <div>
                <div className="text-xs tracking-[.18em] text-orange-200">FUTURE TARGET</div>
                <h3 className="text-xl font-bold">Revenue projection</h3>
              </div>
            </div>
            <div className="relative mt-5 text-3xl font-black text-orange-200">{money(result.projected)}</div>
            <p className="mt-2 text-sm leading-6 text-white/45">
              Estimated revenue after {Math.max(1, Number(projectionMonths) || 1)} months if the historical monthly growth rate continues.
            </p>
          </div>

          <div className="rg-glass rounded-[28px] p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-rose-400/10 p-3 text-rose-200"><Zap size={23} /></div>
              <div>
                <div className="text-xs tracking-[.18em] text-rose-200">TARGET TRACKER</div>
                <h3 className="text-xl font-bold">Time to target</h3>
              </div>
            </div>
            <div className="mt-5 text-3xl font-black text-rose-200">
              {result.targetMonths > 0 && Number.isFinite(result.targetMonths)
                ? `${result.targetMonths.toFixed(1)} months`
                : result.end >= result.target && result.target > 0
                  ? "Target reached"
                  : "Not available"}
            </div>
            <p className="mt-2 text-sm leading-6 text-white/45">
              Target: {money(result.target)}. This estimate assumes the same compounded monthly growth continues.
            </p>
          </div>
        </section>

        <section className="rg-glass mt-6 rounded-[28px] p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-rose-400/10 p-3 text-rose-200"><Sparkles size={22} /></div>
            <div>
              <h3 className="text-lg font-bold">Understand your growth numbers</h3>
              <p className="text-sm text-white/45">A quick guide to the metrics in your dashboard</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Total growth", "Percentage change from starting revenue to ending revenue."],
              ["Monthly growth", "Compounded monthly rate implied by the selected period."],
              ["CAGR", "Annualized compounded growth rate, adjusted for the period length."],
              ["Projection", "An estimate based on the historical compounded growth rate."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <h4 className="font-semibold text-rose-200">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-white/45">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="max-w-2xl text-xs leading-6 text-white/35">
            Estimates are illustrative and assume a constant compounded growth rate. Actual revenue may vary due to seasonality, pricing, costs and market conditions. This calculator does not provide tax or investment advice.
          </p>
          <Link to="/calculators/business-tax-estimator" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:brightness-110">
            Next: Business Tax Estimator <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
