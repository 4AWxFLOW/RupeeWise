
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity, ArrowLeft, ArrowRight, BarChart3, Calculator,
  CheckCircle2, CircleDollarSign, Factory, Gauge, IndianRupee,
  RefreshCw, Sparkles, Target, TrendingDown, TrendingUp,
  Wallet, Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/break-even-calculator")({
  component: BreakEvenCalculator,
});

const money = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);

const number = (n: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(n);

function BreakEvenCalculator() {
  const [fixed, setFixed] = useState("50000");
  const [variable, setVariable] = useState("200");
  const [price, setPrice] = useState("500");
  const [currentUnits, setCurrentUnits] = useState("150");
  const [targetProfit, setTargetProfit] = useState("25000");

  const result = useMemo(() => {
    const f = Math.max(0, Number(fixed) || 0);
    const v = Math.max(0, Number(variable) || 0);
    const p = Math.max(0, Number(price) || 0);
    const units = Math.max(0, Number(currentUnits) || 0);
    const target = Math.max(0, Number(targetProfit) || 0);

    const contribution = p - v;
    const valid = contribution > 0;
    const breakEvenUnits = valid ? f / contribution : 0;
    const breakEvenRounded = valid ? Math.ceil(breakEvenUnits) : 0;
    const breakEvenRevenue = valid ? breakEvenUnits * p : 0;
    const revenue = units * p;
    const totalVariable = units * v;
    const totalCost = f + totalVariable;
    const profit = revenue - totalCost;
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
    const safety = breakEvenUnits > 0
      ? ((units - breakEvenUnits) / units) * 100
      : 0;
    const targetUnits = valid ? Math.ceil((f + target) / contribution) : 0;

    return {
      f, v, p, units, target, contribution, valid,
      breakEvenUnits, breakEvenRounded, breakEvenRevenue,
      revenue, totalVariable, totalCost, profit, margin,
      safety, targetUnits,
    };
  }, [fixed, variable, price, currentUnits, targetProfit]);

  const reset = () => {
    setFixed("50000");
    setVariable("200");
    setPrice("500");
    setCurrentUnits("150");
    setTargetProfit("25000");
  };

  const maxUnits = Math.max(
    100,
    result.breakEvenRounded * 1.6,
    result.units * 1.4,
    result.targetUnits * 1.1,
  );
  const graphMax = Math.max(
    result.f + maxUnits * result.v,
    maxUnits * result.p,
    1,
  ) * 1.15;

  const x = (units: number) => 45 + (units / maxUnits) * 540;
  const y = (amount: number) => 260 - (amount / graphMax) * 220;
  const revenuePath = `M ${x(0)} ${y(0)} L ${x(maxUnits)} ${y(maxUnits * result.p)}`;
  const costPath = `M ${x(0)} ${y(result.f)} L ${x(maxUnits)} ${y(result.f + maxUnits * result.v)}`;

  const breakX = result.valid ? x(result.breakEvenUnits) : 45;
  const breakY = result.valid ? y(result.breakEvenRevenue) : 260;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070d19] text-white">
      <style>{`
        @keyframes be-grid {
          from { background-position: 0 0; }
          to { background-position: 80px 80px; }
        }
        @keyframes be-pulse {
          0%,100% { transform: scale(.92); opacity:.65; }
          50% { transform: scale(1.2); opacity:1; }
        }
        @keyframes be-line {
          from { stroke-dashoffset: 900; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes be-orbit {
          from { transform: rotate(0deg) translateX(48px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(48px) rotate(-360deg); }
        }
        @keyframes be-scan {
          from { transform: translateY(-120%); }
          to { transform: translateY(600%); }
        }
        @keyframes be-bars {
          0%,100% { transform: scaleY(.55); opacity:.55; }
          50% { transform: scaleY(1); opacity:1; }
        }
        @keyframes be-wave {
          0%,100% { transform: translateX(-15px); }
          50% { transform: translateX(15px); }
        }
        @keyframes be-float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        .be-grid {
          background-image: linear-gradient(rgba(96,165,250,.08) 1px, transparent 1px), linear-gradient(90deg,rgba(96,165,250,.08) 1px,transparent 1px);
          background-size: 40px 40px;
          animation: be-grid 8s linear infinite;
        }
        .be-pulse { animation: be-pulse 2s ease-in-out infinite; }
        .be-line { stroke-dasharray: 900; animation: be-line 5s linear infinite; }
        .be-orbit { animation: be-orbit 9s linear infinite; }
        .be-scan { animation: be-scan 7s linear infinite; }
        .be-bars { transform-origin: bottom; animation: be-bars 2s ease-in-out infinite; }
        .be-wave { animation: be-wave 5s ease-in-out infinite; }
        .be-float { animation: be-float 5s ease-in-out infinite; }
      `}</style>

      {/* LIVE ANALYTICS BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,#172b58_0%,#0a1429_45%,#070d19_100%)]" />
        <div className="be-grid absolute inset-0 opacity-60" />
        <div className="absolute -left-32 top-[15%] h-96 w-96 rounded-full bg-blue-500/15 blur-[100px]" />
        <div className="absolute -right-32 top-[50%] h-96 w-96 rounded-full bg-violet-500/15 blur-[100px]" />

        {/* Moving data bars */}
        <div className="absolute bottom-[13%] left-[5%] flex h-36 items-end gap-3 opacity-25">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="be-bars w-3 rounded-t-full bg-gradient-to-t from-blue-600 to-cyan-300" style={{ height: `${25 + (i * 17) % 75}%`, animationDelay: `${i * -.2}s` }} />
          ))}
        </div>

        {/* Orbiting analytics nodes */}
        <div className="absolute right-[12%] top-[18%] h-32 w-32 rounded-full border border-blue-300/15">
          <div className="be-orbit absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_25px_#67e8f9]" />
          <div className="absolute inset-5 rounded-full border border-violet-300/20" />
          <div className="be-orbit absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_20px_#c4b5fd]" style={{ animationDelay: "-4s" }} />
        </div>

        {/* Animated chart lines */}
        <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path className="be-line" d="M-30 680 C150 630 230 700 400 540 S680 450 820 390 S1080 420 1480 180" fill="none" stroke="#60a5fa" strokeWidth="3" />
          <path className="be-line" d="M-30 760 C180 700 260 750 450 650 S760 590 950 510 S1220 540 1480 400" fill="none" stroke="#a78bfa" strokeWidth="2" style={{ animationDelay: "-2.5s" }} />
        </svg>

        <div className="be-scan absolute left-0 top-0 h-24 w-full bg-gradient-to-b from-transparent via-cyan-300/[0.06] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070d19]/20 via-transparent to-[#070d19]/90" />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-4 py-7 sm:px-7 lg:px-10">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link to="/calculators/business-gst" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/70 backdrop-blur-xl transition hover:border-blue-300/50 hover:text-blue-200">
            <ArrowLeft size={16} /> Business & GST
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.25em] text-cyan-200/80">
            <span className="be-pulse h-2 w-2 rounded-full bg-cyan-300" />
            RUPEEWISE / BREAK-EVEN ENGINE
          </div>
        </header>

        {/* Hero */}
        <section className="mb-12 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/25 px-4 py-2 text-xs font-bold tracking-[.18em] text-blue-200 backdrop-blur-xl">
              <Activity size={15} /> TOOL 06 / BUSINESS ANALYTICS
            </div>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Break-Even
              <span className="block bg-gradient-to-r from-blue-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                Calculator.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/55">
              Discover how many units your business needs to sell before it
              starts making a profit. Track costs, revenue and your safety margin.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-200/20 bg-transparent p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between text-cyan-200">
              <span className="text-[10px] font-bold tracking-[.2em]">ANALYTICS STATUS</span>
              <Activity size={19} />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-200/25 text-cyan-200">
                <BarChart3 size={24} />
              </div>
              <div>
                <p className="font-bold">Live data analysis</p>
                <p className="mt-1 text-xs text-white/40">Revenue and cost engine active</p>
              </div>
            </div>
            <div className="mt-5 h-px bg-gradient-to-r from-cyan-300/50 to-transparent" />
            <p className="mt-4 text-xs text-white/40">● Graph recalculates with every input</p>
          </div>
        </section>

        {/* KPI Cards */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Break-even units", value: result.valid ? number(result.breakEvenRounded) : "—", icon: Target, color: "text-cyan-200" },
            { label: "Break-even revenue", value: result.valid ? money(result.breakEvenRevenue) : "—", icon: CircleDollarSign, color: "text-blue-200" },
            { label: "Current profit / loss", value: money(result.profit), icon: result.profit >= 0 ? TrendingUp : TrendingDown, color: result.profit >= 0 ? "text-emerald-200" : "text-rose-200" },
            { label: "Contribution per unit", value: money(result.contribution), icon: Wallet, color: "text-violet-200" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-blue-200/40">
                <div className="flex items-center justify-between text-xs text-white/45">
                  {item.label}
                  <Icon size={19} className={item.color} />
                </div>
                <p className="mt-5 break-all text-2xl font-black sm:text-3xl">{item.value}</p>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                </div>
              </div>
            );
          })}
        </section>

        {/* Inputs + Live chart */}
        <section className="mb-8 grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-3xl border border-blue-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-7 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-cyan-200">
                  <Calculator size={17} />
                  <span className="text-[10px] font-bold tracking-[.2em]">BUSINESS INPUTS</span>
                </div>
                <h2 className="mt-2 text-2xl font-black">Your cost structure</h2>
              </div>
              <button onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs text-white/55 transition hover:border-cyan-300/50 hover:text-cyan-200">
                <RefreshCw size={14} /> Reset
              </button>
            </div>

            <div className="space-y-5">
              {[
                { label: "Total fixed costs (₹)", value: fixed, set: setFixed, icon: Factory, hint: "Rent, salaries, insurance, etc." },
                { label: "Variable cost per unit (₹)", value: variable, set: setVariable, icon: Wallet, hint: "Raw materials, packaging, etc." },
                { label: "Selling price per unit (₹)", value: price, set: setPrice, icon: IndianRupee, hint: "Your selling price for one unit." },
                { label: "Current units sold", value: currentUnits, set: setCurrentUnits, icon: BarChart3, hint: "Number of units sold so far." },
                { label: "Desired target profit (₹)", value: targetProfit, set: setTargetProfit, icon: Target, hint: "Optional profit goal for your business." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <label key={item.label} className="block">
                    <span className="mb-2 block text-xs font-medium text-white/65">{item.label}</span>
                    <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 transition focus-within:border-cyan-300/60">
                      <Icon size={17} className="shrink-0 text-cyan-200" />
                      <input
                        type="number"
                        min="0"
                        value={item.value}
                        onChange={(e) => item.set(e.target.value)}
                        className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none"
                      />
                    </div>
                    <span className="mt-1.5 block text-[10px] text-white/35">{item.hint}</span>
                  </label>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl border border-violet-200/15 p-4">
              <div className="flex items-center gap-2 text-violet-200">
                <Zap size={16} />
                <span className="text-xs font-bold">Contribution margin</span>
              </div>
              <p className="mt-3 text-2xl font-black">{money(result.contribution)}</p>
              <p className="mt-1 text-[10px] text-white/40">Selling price minus variable cost per unit</p>
            </div>
          </div>

          {/* Dynamic chart */}
          <div className="rounded-3xl border border-cyan-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-cyan-200">
                  <Activity size={17} />
                  <span className="text-[10px] font-bold tracking-[.2em]">LIVE GRAPH ENGINE</span>
                </div>
                <h2 className="mt-2 text-2xl font-black">Revenue vs total cost</h2>
              </div>
              <span className="rounded-full border border-cyan-200/20 px-3 py-1.5 text-[10px] text-cyan-100/70">AUTO PLOTTED</span>
            </div>

            {result.valid ? (
              <div className="relative">
                <svg viewBox="0 0 620 300" className="w-full overflow-visible">
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#60a5fa" />
                    </linearGradient>
                    <linearGradient id="costGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#a78bfa" />
                      <stop offset="100%" stopColor="#c084fc" />
                    </linearGradient>
                    <filter id="graphGlow">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>

                  {Array.from({ length: 5 }).map((_, i) => {
                    const yy = 40 + i * 55;
                    return <g key={i}>
                      <line x1="45" y1={yy} x2="585" y2={yy} stroke="#ffffff" opacity=".09" strokeDasharray="4 7" />
                    </g>;
                  })}

                  <path d={revenuePath} fill="none" stroke="url(#revenueGradient)" strokeWidth="4" strokeLinecap="round" filter="url(#graphGlow)" className="be-line" />
                  <path d={costPath} fill="none" stroke="url(#costGradient)" strokeWidth="4" strokeLinecap="round" filter="url(#graphGlow)" className="be-line" style={{ animationDelay: "-2s" }} />

                  <line x1={breakX} y1={breakY} x2={breakX} y2="260" stroke="#67e8f9" strokeDasharray="5 5" opacity=".7" />
                  <line x1="45" y1="260" x2="585" y2="260" stroke="#ffffff" opacity=".35" />
                  <line x1="45" y1="40" x2="45" y2="260" stroke="#ffffff" opacity=".35" />

                  <circle cx={breakX} cy={breakY} r="13" fill="#67e8f9" opacity=".12" className="be-pulse" />
                  <circle cx={breakX} cy={breakY} r="6" fill="#67e8f9" filter="url(#graphGlow)" />
                  <circle cx={x(result.units)} cy={y(result.revenue)} r="5" fill="#22d3ee" stroke="#fff" strokeWidth="1.5" />

                  <text x="50" y="25" fill="#94a3b8" fontSize="10">AMOUNT (₹)</text>
                  <text x="520" y="288" fill="#94a3b8" fontSize="10">UNITS SOLD</text>
                  <text x={Math.min(450, Math.max(55, breakX - 35))} y={Math.max(28, breakY - 17)} fill="#a5f3fc" fontSize="11" fontWeight="bold">BREAK-EVEN</text>
                  <text x="48" y="275" fill="#94a3b8" fontSize="9">0</text>
                  <text x="530" y="275" fill="#94a3b8" fontSize="9">{number(maxUnits)}</text>
                </svg>

                <div className="mt-2 flex flex-wrap gap-5 text-[10px] text-white/55">
                  <span className="flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-cyan-300" /> Total revenue</span>
                  <span className="flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-violet-300" /> Total cost</span>
                  <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-cyan-100" /> Break-even point</span>
                </div>
              </div>
            ) : (
              <div className="grid min-h-[300px] place-items-center rounded-2xl border border-rose-300/20 p-6 text-center">
                <div>
                  <TrendingDown className="mx-auto mb-3 text-rose-300" size={34} />
                  <p className="font-bold text-rose-200">Break-even not achievable</p>
                  <p className="mt-2 max-w-sm text-xs leading-6 text-white/45">
                    Your selling price must be higher than variable cost per unit.
                    Increase the selling price or reduce variable costs.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-cyan-200/15 p-3">
                <p className="text-[10px] text-white/40">Current revenue</p>
                <p className="mt-2 text-lg font-black text-cyan-200">{money(result.revenue)}</p>
              </div>
              <div className="rounded-xl border border-violet-200/15 p-3">
                <p className="text-[10px] text-white/40">Current total cost</p>
                <p className="mt-2 text-lg font-black text-violet-200">{money(result.totalCost)}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Profit status */}
        <section className="mb-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-white/15 bg-transparent p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-blue-200">
              <Gauge size={18} />
              <span className="text-[10px] font-bold tracking-[.2em]">CURRENT BUSINESS POSITION</span>
            </div>
            <h3 className="mt-3 text-xl font-black">
              {result.profit > 0 ? "Operating in profit zone" : result.profit < 0 ? "Operating in loss zone" : "Exactly at break-even"}
            </h3>
            <p className={`mt-4 text-3xl font-black ${result.profit >= 0 ? "text-emerald-200" : "text-rose-200"}`}>
              {money(result.profit)}
            </p>
            <p className="mt-2 text-xs text-white/40">Estimated profit or loss at your current sales volume.</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div className={`h-full rounded-full transition-all duration-700 ${result.profit >= 0 ? "bg-emerald-300" : "bg-rose-400"}`} style={{ width: `${Math.max(2, Math.min(100, Math.abs(result.margin) * 2))}%` }} />
            </div>
          </div>

          <div className="rounded-3xl border border-violet-200/20 bg-transparent p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-violet-200">
              <Target size={18} />
              <span className="text-[10px] font-bold tracking-[.2em]">TARGET PROFIT PLANNER</span>
            </div>
            <h3 className="mt-3 text-xl font-black">Units needed for your goal</h3>
            <p className="mt-4 text-3xl font-black text-violet-200">{result.valid ? number(result.targetUnits) : "—"}</p>
            <p className="mt-2 text-xs text-white/40">Units to sell to achieve your desired target profit.</p>
            <div className="mt-5 flex items-center justify-between text-xs">
              <span className="text-white/40">Target profit</span>
              <b>{money(result.target)}</b>
            </div>
          </div>
        </section>

        {/* Safety margin */}
        <section className="mb-8 rounded-3xl border border-cyan-200/20 bg-transparent p-6 backdrop-blur-xl sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-200">
                <ShieldIcon />
                <span className="text-[10px] font-bold tracking-[.2em]">MARGIN OF SAFETY</span>
              </div>
              <h2 className="mt-3 text-2xl font-black">How far above break-even are you?</h2>
              <p className="mt-2 text-xs text-white/45">Based on current sales volume compared with break-even volume.</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-black text-cyan-200">{result.valid && result.units > 0 ? `${result.safety.toFixed(1)}%` : "—"}</p>
              <p className="mt-1 text-[10px] text-white/40">Margin of safety</p>
            </div>
          </div>
          <div className="mt-7 h-3 overflow-hidden rounded-full bg-white/10">
            <div className={`h-full rounded-full transition-all duration-700 ${result.safety >= 0 ? "bg-gradient-to-r from-cyan-400 to-blue-400" : "bg-rose-400"}`} style={{ width: `${Math.max(0, Math.min(100, result.safety))}%` }} />
          </div>
          <p className="mt-3 text-xs text-white/40">
            {result.units === 0 ? "Enter current units sold to calculate your safety margin." : result.safety >= 0 ? "Your current sales volume is above the break-even point." : "Your current sales volume is below the break-even point."}
          </p>
        </section>

        {/* Formula */}
        <section className="mb-8 rounded-3xl border border-blue-200/15 bg-transparent p-6 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-blue-200">
            <Sparkles size={18} />
            <span className="text-[10px] font-bold tracking-[.2em]">CALCULATION FORMULA</span>
          </div>
          <h2 className="mt-3 text-xl font-black">How break-even is calculated</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 p-4">
              <p className="text-xs text-white/40">Break-even units</p>
              <p className="mt-2 font-bold text-cyan-200">Fixed Costs ÷ Contribution per Unit</p>
            </div>
            <div className="rounded-xl border border-white/10 p-4">
              <p className="text-xs text-white/40">Contribution per unit</p>
              <p className="mt-2 font-bold text-violet-200">Selling Price − Variable Cost</p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-6 text-white/40">
            The calculator rounds break-even units up to the next whole unit
            when displaying the minimum units required. The graph shows the
            underlying mathematical intersection.
          </p>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7">
          <div className="flex items-center gap-2 text-[10px] tracking-[.2em] text-white/35">
            <Factory size={16} /> RUPEEWISE / BUSINESS ANALYTICS
          </div>
          <Link to="/calculators/freelance-income-calculator" className="inline-flex items-center gap-2 rounded-xl border border-blue-300/25 px-5 py-3 text-xs font-bold text-blue-100 transition hover:bg-blue-300/10">
            Next tool: Freelance Income <ArrowRight size={15} />
          </Link>
        </footer>

        <p className="pb-5 text-center text-[10px] leading-5 text-white/30">
          This is an estimate based on the values entered. It excludes taxes,
          financing costs and other expenses unless included in fixed or variable costs.
        </p>
      </div>
    </main>
  );
}

function ShieldIcon() {
  return <CheckCircle2 size={18} />;
}
