
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowRight, BadgePercent, Box, Calculator,
  CheckCircle2, Factory, Gauge, IndianRupee, Package,
  Percent, RefreshCw, Sparkles, Tag, TrendingUp, Wallet,
  Cog, ShoppingBag, Activity,
} from "lucide-react";

export const Route = createFileRoute("/calculators/markup-selling-price-calculator")({
  component: MarkupSellingPriceCalculator,
});

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

const safe = (value: string) => Math.max(0, Number(value) || 0);

function MarkupSellingPriceCalculator() {
  const [cost, setCost] = useState("1000");
  const [markup, setMarkup] = useState("40");
  const [quantity, setQuantity] = useState("10");
  const [discount, setDiscount] = useState("0");
  const [mode, setMode] = useState<"markup" | "target">("markup");
  const [targetMargin, setTargetMargin] = useState("30");

  const result = useMemo(() => {
    const c = safe(cost);
    const m = safe(markup);
    const q = Math.max(1, safe(quantity));
    const d = Math.min(100, safe(discount));
    const margin = Math.min(99.99, safe(targetMargin));

    const basePrice = mode === "markup"
      ? c * (1 + m / 100)
      : margin < 100 ? c / (1 - margin / 100) : 0;

    const sellingPrice = basePrice * (1 - d / 100);
    const profit = sellingPrice - c;
    const actualMargin = sellingPrice > 0
      ? (profit / sellingPrice) * 100
      : 0;
    const actualMarkup = c > 0 ? (profit / c) * 100 : 0;

    return {
      basePrice,
      sellingPrice,
      profit,
      actualMargin,
      actualMarkup,
      totalRevenue: sellingPrice * q,
      totalCost: c * q,
      totalProfit: profit * q,
      discountAmount: basePrice * d / 100,
      quantity: q,
      cost: c,
    };
  }, [cost, markup, quantity, discount, mode, targetMargin]);

  const reset = () => {
    setCost("1000");
    setMarkup("40");
    setQuantity("10");
    setDiscount("0");
    setTargetMargin("30");
    setMode("markup");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#10080c] text-white">
      <style>{`
        @keyframes factory-belt {
          from { background-position: 0 0; }
          to { background-position: -120px 0; }
        }
        @keyframes factory-product {
          from { transform: translateX(110vw) rotate(-8deg); }
          to { transform: translateX(-180px) rotate(8deg); }
        }
        @keyframes factory-gear {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes factory-gear-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes factory-tag {
          0%,100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes factory-glow {
          0%,100% { opacity: .25; filter: blur(55px); }
          50% { opacity: .7; filter: blur(75px); }
        }
        @keyframes factory-beam {
          from { transform: translateX(-100%); }
          to { transform: translateX(200%); }
        }
        @keyframes factory-flow {
          0% { stroke-dashoffset: 500; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes factory-pulse {
          0%,100% { box-shadow: 0 0 8px #fb7185; }
          50% { box-shadow: 0 0 28px #fb7185; }
        }
        .factory-belt {
          background-image: repeating-linear-gradient(90deg, transparent 0 28px, rgba(251,113,133,.3) 29px 31px);
          background-size: 60px 100%;
          animation: factory-belt .7s linear infinite;
        }
        .factory-gear { animation: factory-gear 18s linear infinite; }
        .factory-gear-reverse { animation: factory-gear-reverse 15s linear infinite; }
        .factory-product { animation: factory-product 17s linear infinite; }
        .factory-tag { animation: factory-tag 5s ease-in-out infinite; }
        .factory-glow { animation: factory-glow 5s ease-in-out infinite; }
        .factory-beam { animation: factory-beam 7s ease-in-out infinite; }
        .factory-flow { stroke-dasharray: 500; animation: factory-flow 8s linear infinite; }
        .factory-pulse { animation: factory-pulse 2.5s ease-in-out infinite; }
      `}</style>

      {/* ACTUAL LIVE FACTORY BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#4a132b_0%,#1a0c17_45%,#10080c_100%)]" />

        <div className="factory-glow absolute -left-20 top-[15%] h-80 w-80 rounded-full bg-pink-500/25" />
        <div className="factory-glow absolute -right-20 top-[45%] h-96 w-96 rounded-full bg-orange-500/20" />

        {/* Factory conveyor belts */}
        <div className="absolute left-0 right-0 top-[35%] h-16 -rotate-6 border-y border-pink-300/15 bg-black/20 opacity-50">
          <div className="factory-belt h-full w-full" />
        </div>
        <div className="absolute left-0 right-0 top-[73%] h-12 rotate-3 border-y border-orange-300/15 bg-black/20 opacity-40">
          <div className="factory-belt h-full w-full" />
        </div>

        {/* Moving products */}
        <div className="factory-product absolute top-[29%] left-0 flex items-center gap-8 opacity-40">
          <div className="grid h-12 w-12 place-items-center border border-pink-300/50 bg-pink-500/10 text-pink-200"><Package /></div>
          <div className="grid h-16 w-16 place-items-center border border-orange-300/50 bg-orange-500/10 text-orange-200"><Box size={30} /></div>
          <div className="grid h-10 w-10 place-items-center border border-pink-300/50 bg-pink-500/10 text-pink-200"><ShoppingBag /></div>
        </div>
        <div className="factory-product absolute left-0 top-[68%] flex items-center gap-12 opacity-30 [animation-delay:-8s]">
          <div className="grid h-14 w-14 place-items-center border border-orange-300/40 text-orange-200"><Box /></div>
          <div className="grid h-10 w-10 place-items-center border border-pink-300/40 text-pink-200"><Package /></div>
        </div>

        {/* Rotating machinery */}
        <div className="factory-gear absolute -right-10 top-[12%] text-pink-300/15">
          <Cog size={210} strokeWidth={1} />
        </div>
        <div className="factory-gear-reverse absolute right-[12%] top-[19%] text-orange-300/15">
          <Cog size={110} strokeWidth={1} />
        </div>
        <div className="factory-gear absolute -left-12 bottom-[10%] text-orange-300/10">
          <Cog size={190} strokeWidth={1} />
        </div>

        {/* Floating price tags */}
        <div className="factory-tag absolute left-[8%] top-[18%] rotate-6 rounded-xl border border-pink-300/25 bg-pink-300/[0.06] px-5 py-3 text-pink-100/40">
          <Tag size={20} />
          <span className="mt-1 block font-mono text-sm">₹ PRICE</span>
        </div>
        <div className="factory-tag absolute right-[12%] bottom-[19%] rounded-xl border border-orange-300/25 bg-orange-300/[0.06] px-5 py-3 text-orange-100/40 [animation-delay:-2s]">
          <BadgePercent size={22} />
          <span className="mt-1 block font-mono text-sm">+ PROFIT</span>
        </div>

        {/* Animated factory data lines */}
        <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path className="factory-flow" d="M-50 400 C150 250 270 520 470 380 S780 220 950 400 S1250 510 1500 260" fill="none" stroke="#fb7185" strokeWidth="2" />
          <path className="factory-flow" d="M-50 650 C180 500 330 720 550 570 S850 480 1040 650 S1300 700 1500 550" fill="none" stroke="#fb923c" strokeWidth="1.5" style={{ animationDelay: "-4s" }} />
        </svg>

        <div className="factory-beam absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-pink-300/[0.035] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#10080c]/30 via-[#10080c]/50 to-[#10080c]/95" />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-4 py-7 sm:px-7 lg:px-10">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link to="/calculators/business-gst" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-4 py-2.5 text-sm text-white/75 backdrop-blur-xl transition hover:border-pink-300/50 hover:text-pink-200">
            <ArrowLeft size={16} /> Business & GST
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.25em] text-pink-200/80">
            <span className="factory-pulse h-2 w-2 rounded-full bg-pink-400" />
            RUPEEWISE / PRICING FACTORY
          </div>
        </header>

        {/* Hero */}
        <section className="mb-12 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-transparent px-4 py-2 text-xs font-bold tracking-[.18em] text-pink-200 backdrop-blur-xl">
              <Factory size={15} /> TOOL 05 / LIVE PRICING ENGINE
            </div>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Markup &
              <span className="block bg-gradient-to-r from-pink-300 via-rose-200 to-orange-200 bg-clip-text text-transparent">
                Selling Price.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">
              Turn product costs into smarter selling prices. Set your markup,
              target margin and discounts while the pricing engine updates live.
            </p>
          </div>

          <div className="rounded-3xl border border-pink-200/20 bg-transparent p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between text-pink-200">
              <span className="text-[10px] font-bold tracking-[.2em]">FACTORY STATUS</span>
              <Activity size={19} className="factory-pulse" />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-pink-200/25 text-pink-200">
                <Factory size={24} />
              </div>
              <div>
                <p className="font-bold">Pricing engine active</p>
                <p className="mt-1 text-xs text-white/40">Live calculation mode</p>
              </div>
            </div>
            <div className="mt-5 h-px bg-gradient-to-r from-pink-300/50 to-transparent" />
            <p className="mt-4 text-xs text-white/45">● Inputs connected to live results</p>
          </div>
        </section>

        {/* Main results */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Selling price", value: money(result.sellingPrice), icon: Tag, color: "text-pink-200" },
            { label: "Profit per unit", value: money(result.profit), icon: TrendingUp, color: "text-emerald-200" },
            { label: "Actual markup", value: `${result.actualMarkup.toFixed(2)}%`, icon: Percent, color: "text-orange-200" },
            { label: "Profit margin", value: `${result.actualMargin.toFixed(2)}%`, icon: Gauge, color: "text-yellow-200" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="group rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-pink-200/40">
                <div className="flex items-center justify-between text-xs text-white/50">
                  {item.label}
                  <Icon size={19} className={item.color} />
                </div>
                <p className="mt-5 break-all text-2xl font-black text-white sm:text-3xl">{item.value}</p>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-pink-400 to-orange-300 transition-all duration-700" />
                </div>
              </div>
            );
          })}
        </section>

        {/* Pricing workspace */}
        <section className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-3xl border border-pink-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-pink-200">
                  <Calculator size={17} />
                  <span className="text-[10px] font-bold tracking-[.2em]">PRICING CONTROLS</span>
                </div>
                <h2 className="mt-2 text-2xl font-black">Configure your product</h2>
              </div>
              <button onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs text-white/60 transition hover:border-pink-300/50 hover:text-pink-200">
                <RefreshCw size={14} /> Reset
              </button>
            </div>

            <div className="mb-7 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 p-1">
              <button onClick={() => setMode("markup")} className={`rounded-xl px-3 py-3 text-xs font-bold transition ${mode === "markup" ? "bg-pink-400/15 text-pink-100 ring-1 ring-pink-300/30" : "text-white/45 hover:text-white"}`}>
                Cost + Markup
              </button>
              <button onClick={() => setMode("target")} className={`rounded-xl px-3 py-3 text-xs font-bold transition ${mode === "target" ? "bg-orange-400/15 text-orange-100 ring-1 ring-orange-300/30" : "text-white/45 hover:text-white"}`}>
                Target Margin
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs text-white/55">Product cost (₹)</span>
                <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-pink-300/60">
                  <IndianRupee size={16} className="text-pink-200" />
                  <input type="number" min="0" value={cost} onChange={(e) => setCost(e.target.value)} className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none" />
                </div>
              </label>

              {mode === "markup" ? (
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Markup percentage (%)</span>
                  <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-pink-300/60">
                    <Percent size={16} className="text-pink-200" />
                    <input type="number" min="0" value={markup} onChange={(e) => setMarkup(e.target.value)} className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none" />
                  </div>
                </label>
              ) : (
                <label className="block">
                  <span className="mb-2 block text-xs text-white/55">Target profit margin (%)</span>
                  <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-orange-300/60">
                    <Gauge size={16} className="text-orange-200" />
                    <input type="number" min="0" max="99.99" value={targetMargin} onChange={(e) => setTargetMargin(e.target.value)} className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none" />
                  </div>
                </label>
              )}

              <label className="block">
                <span className="mb-2 block text-xs text-white/55">Quantity (units)</span>
                <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-pink-300/60">
                  <Package size={16} className="text-pink-200" />
                  <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none" />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs text-white/55">Discount (%)</span>
                <div className="flex items-center rounded-xl border border-white/15 bg-transparent px-3 focus-within:border-orange-300/60">
                  <BadgePercent size={16} className="text-orange-200" />
                  <input type="number" min="0" max="100" value={discount} onChange={(e) => setDiscount(e.target.value)} className="w-full bg-transparent px-3 py-3 text-sm text-white outline-none" />
                </div>
              </label>
            </div>

            <div className="mt-7 rounded-2xl border border-pink-200/15 bg-transparent p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/50">Price before discount</span>
                <span className="font-bold text-white">{money(result.basePrice)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-white/50">Discount amount</span>
                <span className="font-bold text-orange-200">− {money(result.discountAmount)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-sm">
                <span className="font-bold text-white">Final selling price</span>
                <span className="text-lg font-black text-pink-200">{money(result.sellingPrice)}</span>
              </div>
            </div>
          </div>

          {/* Animated price machine */}
          <div className="relative overflow-hidden rounded-3xl border border-orange-200/20 bg-transparent p-5 backdrop-blur-xl sm:p-7">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-orange-400/10 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2 text-orange-200">
                <Sparkles size={17} />
                <span className="text-[10px] font-bold tracking-[.2em]">LIVE PRICE MACHINE</span>
              </div>
              <h2 className="mt-2 text-2xl font-black">Cost to customer</h2>

              <div className="relative my-9 flex flex-col items-center gap-4">
                <div className="grid h-24 w-24 place-items-center rounded-3xl border border-pink-300/30 bg-pink-300/[0.06] text-pink-200 shadow-[0_0_45px_rgba(244,114,182,.12)]">
                  <Package size={42} strokeWidth={1.3} />
                </div>
                <span className="text-[10px] tracking-[.2em] text-white/40">PRODUCT COST</span>
                <ArrowRight className="rotate-90 text-pink-300" />
                <div className="factory-tag grid h-16 w-16 place-items-center rounded-full border border-orange-200/30 bg-orange-300/[0.07] text-orange-200">
                  <Percent size={28} />
                </div>
                <span className="text-[10px] tracking-[.2em] text-white/40">MARKUP / MARGIN</span>
                <ArrowRight className="rotate-90 text-orange-300" />
                <div className="factory-pulse grid h-28 w-28 place-items-center rounded-3xl border border-emerald-200/35 bg-emerald-300/[0.06] text-emerald-200">
                  <Tag size={43} strokeWidth={1.3} />
                </div>
                <span className="text-[10px] tracking-[.2em] text-emerald-200">SELLING PRICE</span>
              </div>

              <div className="rounded-2xl border border-white/10 p-5 text-center">
                <p className="text-[10px] tracking-[.2em] text-white/40">FINAL PRICE PER UNIT</p>
                <p className="mt-3 text-3xl font-black text-orange-200">{money(result.sellingPrice)}</p>
                <p className="mt-2 text-xs text-white/40">Updates automatically with every input</p>
              </div>
            </div>
          </div>
        </section>

        {/* Batch summary */}
        <section className="mb-8 rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl sm:p-7">
          <div className="mb-7 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl border border-orange-200/25 text-orange-200">
              <Wallet size={22} />
            </div>
            <div>
              <h2 className="text-xl font-black">Batch sales projection</h2>
              <p className="mt-1 text-xs text-white/40">Estimated totals for your selected quantity</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Total cost", value: money(result.totalCost), color: "text-white" },
              { label: "Total revenue", value: money(result.totalRevenue), color: "text-pink-200" },
              { label: "Total profit", value: money(result.totalProfit), color: "text-emerald-200" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 p-5">
                <p className="text-xs text-white/45">{item.label}</p>
                <p className={`mt-3 break-all text-2xl font-black ${item.color}`}>{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <div className="mb-3 flex justify-between text-xs">
              <span className="text-white/50">Revenue composition</span>
              <span className="text-white/70">Per unit</span>
            </div>
            <div className="flex h-4 overflow-hidden rounded-full bg-white/10">
              <div className="bg-pink-400 transition-all duration-700" style={{ width: `${result.sellingPrice > 0 ? Math.max(0, Math.min(100, result.cost / result.sellingPrice * 100)) : 0}%` }} />
              <div className="bg-emerald-300 transition-all duration-700" style={{ width: `${result.sellingPrice > 0 ? Math.max(0, Math.min(100, result.profit / result.sellingPrice * 100)) : 0}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap gap-5 text-[10px] text-white/45">
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-pink-400" /> Product cost</span>
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-300" /> Profit</span>
            </div>
          </div>
        </section>

        {/* Summary and actions */}
        <section className="mb-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-emerald-200/20 bg-transparent p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-emerald-200">
              <CheckCircle2 size={19} />
              <span className="text-[10px] font-bold tracking-[.2em]">PRICING SUMMARY</span>
            </div>
            <h3 className="mt-3 text-xl font-black">Your product economics</h3>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-3"><span className="text-white/45">Cost per unit</span><b>{money(result.cost)}</b></div>
              <div className="flex justify-between gap-3"><span className="text-white/45">Profit per unit</span><b className="text-emerald-200">{money(result.profit)}</b></div>
              <div className="flex justify-between gap-3"><span className="text-white/45">Actual markup</span><b>{result.actualMarkup.toFixed(2)}%</b></div>
              <div className="flex justify-between gap-3"><span className="text-white/45">Actual margin</span><b>{result.actualMargin.toFixed(2)}%</b></div>
            </div>
          </div>

          <div className="rounded-3xl border border-pink-200/20 bg-transparent p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-pink-200">
              <Sparkles size={19} />
              <span className="text-[10px] font-bold tracking-[.2em]">PRICING INSIGHT</span>
            </div>
            <h3 className="mt-3 text-xl font-black">Keep your margins visible</h3>
            <p className="mt-4 text-sm leading-7 text-white/55">
              A markup percentage is calculated on cost, while profit margin
              is calculated on selling price. They are not interchangeable.
              Discounts reduce your realised selling price and can reduce
              your actual profit.
            </p>
            <div className="mt-5 rounded-xl border border-pink-200/15 p-4 text-xs text-pink-100/75">
              Formula: Profit = Selling Price − Cost Price
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7">
          <div className="flex items-center gap-2 text-[10px] tracking-[.2em] text-white/35">
            <Factory size={16} /> RUPEEWISE / PRICING FACTORY
          </div>
          <Link to="/calculators/break-even-calculator" className="inline-flex items-center gap-2 rounded-xl border border-pink-300/25 px-5 py-3 text-xs font-bold text-pink-100 transition hover:bg-pink-300/10">
            Next tool: Break-Even <ArrowRight size={15} />
          </Link>
        </footer>

        <p className="pb-5 text-center text-[10px] leading-5 text-white/30">
          Estimates are based on the values entered. This calculator does not
          automatically include GST, shipping, overheads or other business costs.
          Add those costs to your cost price where appropriate.
        </p>
      </div>
    </main>
  );
}
