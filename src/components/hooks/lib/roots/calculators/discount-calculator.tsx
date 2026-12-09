
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  CircleDollarSign,
  Percent,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Tag,
  TrendingDown,
  Wallet,
} from "lucide-react";

export const Route = createFileRoute("/calculators/discount-calculator")({
  component: DiscountCalculator,
});

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

function DiscountCalculator() {
  const [price, setPrice] = useState("2500");
  const [discount, setDiscount] = useState("20");
  const [extraDiscount, setExtraDiscount] = useState("0");
  const [quantity, setQuantity] = useState("1");
  const [tax, setTax] = useState("0");

  const result = useMemo(() => {
    const original = Math.max(0, Number(price) || 0);
    const firstRate = Math.min(100, Math.max(0, Number(discount) || 0));
    const secondRate = Math.min(100, Math.max(0, Number(extraDiscount) || 0));
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));
    const taxRate = Math.min(100, Math.max(0, Number(tax) || 0));

    const firstPrice = original * (1 - firstRate / 100);
    const secondPrice = firstPrice * (1 - secondRate / 100);
    const savingsPerItem = original - secondPrice;
    const discountedTotal = secondPrice * qty;
    const taxAmount = discountedTotal * taxRate / 100;
    const finalTotal = discountedTotal + taxAmount;
    const totalOriginal = original * qty;

    return {
      original,
      firstPrice,
      secondPrice,
      savingsPerItem,
      discountedTotal,
      taxAmount,
      finalTotal,
      totalOriginal,
      totalSavings: totalOriginal - discountedTotal,
      effectiveDiscount: original > 0 ? (1 - secondPrice / original) * 100 : 0,
      qty,
    };
  }, [price, discount, extraDiscount, quantity, tax]);

  const reset = () => {
    setPrice("2500");
    setDiscount("20");
    setExtraDiscount("0");
    setQuantity("1");
    setTax("0");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d18] text-white">
      <style>{`
        @keyframes discount-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes discount-float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes discount-shine {
          0% { transform: translateX(-150%) skewX(-20deg); }
          100% { transform: translateX(250%) skewX(-20deg); }
        }
        @keyframes discount-pulse {
          0%,100% { opacity: .35; }
          50% { opacity: .9; }
        }
        @keyframes discount-wave {
          0% { stroke-dashoffset: 200; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes discount-rise {
          from { transform: scaleY(.15); }
          to { transform: scaleY(1); }
        }
        .discount-glass {
          background: linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.018));
          border: 1px solid rgba(255,255,255,.11);
          backdrop-filter: blur(20px);
        }
        .discount-orbit { animation: discount-orbit 18s linear infinite; }
        .discount-float { animation: discount-float 5s ease-in-out infinite; }
        .discount-pulse { animation: discount-pulse 2.5s ease-in-out infinite; }
        .discount-wave { stroke-dasharray: 10 10; animation: discount-wave 5s linear infinite; }
        .discount-rise { transform-origin: bottom; animation: discount-rise 1.5s ease-out both; }
        .discount-input {
          width: 100%;
          border: 1px solid rgba(255,255,255,.12);
          background: rgba(255,255,255,.045);
          border-radius: 14px;
          padding: 13px 15px;
          color: white;
          outline: none;
          transition: border .2s, background .2s;
        }
        .discount-input:focus {
          border-color: rgba(34,211,238,.6);
          background: rgba(34,211,238,.055);
        }
        .discount-input::-webkit-inner-spin-button,
        .discount-input::-webkit-outer-spin-button { opacity: .5; }
      `}</style>

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 top-[450px] h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />

      {/* Floating percentage particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[8, 25, 43, 64, 82, 94].map((left, i) => (
          <div
            key={left}
            className="absolute text-cyan-200/15"
            style={{
              left: `${left}%`,
              bottom: "-30px",
              fontSize: `${18 + (i % 3) * 8}px`,
              animation: `discount-float ${5 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.7}s`,
            }}
          >
            %
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-7 lg:px-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/calculators/everyday-calculators"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/65 transition hover:border-cyan-300/40 hover:text-white"
          >
            <ArrowLeft size={16} /> Everyday Calculators
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-2 text-xs tracking-wider text-emerald-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
            LIVE CALCULATOR
          </div>
        </div>

        {/* Hero */}
        <section className="relative mb-7 overflow-hidden rounded-[30px] border border-cyan-300/15 bg-gradient-to-br from-[#102238] via-[#111a2d] to-[#21162e] p-6 sm:p-9">
          <div className="absolute -right-12 -top-20 hidden h-80 w-80 items-center justify-center sm:flex">
            <div className="discount-orbit absolute inset-0 rounded-full border border-dashed border-cyan-300/25">
              <div className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee]" />
            </div>
            <div className="discount-orbit absolute inset-10 rounded-full border border-violet-300/20" style={{ animationDirection: "reverse", animationDuration: "12s" }}>
              <div className="absolute bottom-5 right-3 h-3 w-3 rounded-full bg-violet-300" />
            </div>
            <div className="discount-float flex h-36 w-36 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-cyan-200 shadow-[0_0_70px_rgba(34,211,238,.15)]">
              <BadgePercent size={66} strokeWidth={1.2} />
            </div>
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-200">
              <Sparkles size={14} /> SMART SHOPPING TOOL
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
              Discount <span className="bg-gradient-to-r from-cyan-200 to-violet-300 bg-clip-text text-transparent">Calculator</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Calculate discounts, compare prices and discover how much you save before making your next purchase.
            </p>
          </div>
        </section>

        {/* Main calculator */}
        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <section className="discount-glass rounded-[28px] p-5 sm:p-7">
            <div className="mb-7 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs tracking-[.2em] text-cyan-300">INPUT DETAILS</div>
                <h2 className="mt-2 text-2xl font-bold">Your purchase</h2>
              </div>
              <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-200">
                <ShoppingBag size={24} />
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-white/65">Original price (₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35">₹</span>
                  <input className="discount-input pl-9" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between gap-2">
                  <label className="text-sm text-white/65">Discount percentage</label>
                  <span className="font-bold text-cyan-200">{discount || 0}%</span>
                </div>
                <input className="discount-input" type="number" min="0" max="100" value={discount} onChange={(e) => setDiscount(e.target.value)} />
                <input className="mt-3 w-full accent-cyan-300" type="range" min="0" max="100" value={Math.min(100, Math.max(0, Number(discount) || 0))} onChange={(e) => setDiscount(e.target.value)} />
                <div className="mt-1 flex justify-between text-[10px] text-white/30"><span>0%</span><span>50%</span><span>100%</span></div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/65">Additional discount (%) <span className="text-white/30">optional</span></label>
                <input className="discount-input" type="number" min="0" max="100" value={extraDiscount} onChange={(e) => setExtraDiscount(e.target.value)} />
                <p className="mt-2 text-xs text-white/35">Applied after the first discount, not added directly.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-white/65">Quantity</label>
                  <input className="discount-input" type="number" min="1" step="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-white/65">Extra tax (%)</label>
                  <input className="discount-input" type="number" min="0" max="100" value={tax} onChange={(e) => setTax(e.target.value)} />
                </div>
              </div>

              <button
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/55 transition hover:border-white/25 hover:text-white"
              >
                <RotateCcw size={15} /> Reset values
              </button>
            </div>
          </section>

          {/* Result panel */}
          <section className="relative overflow-hidden rounded-[28px] border border-cyan-300/20 bg-gradient-to-br from-[#102a3b] via-[#101d31] to-[#17152b] p-5 sm:p-7">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-300/10 blur-[80px]" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs tracking-[.2em] text-cyan-200/70">YOUR FINAL PRICE</div>
                  <h2 className="mt-2 text-2xl font-bold">Calculation result</h2>
                </div>
                <div className="discount-pulse rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-3 text-emerald-200">
                  <CheckCircle2 size={24} />
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-xs text-white/40">Total amount payable</div>
                <div className="mt-2 break-all text-4xl font-black tracking-tight text-white sm:text-5xl">{money(result.finalTotal)}</div>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                  <TrendingDown size={14} /> You save {money(result.totalSavings)}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/50">Original total</span>
                  <span className="font-semibold">{money(result.totalOriginal)}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/50">After first discount</span>
                  <span>{money(result.firstPrice * result.qty)}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/50">After additional discount</span>
                  <span>{money(result.discountedTotal)}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/50">Extra tax</span>
                  <span>{money(result.taxAmount)}</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-white/70">Effective discount</span>
                    <span className="text-xl font-black text-cyan-200">{result.effectiveDiscount.toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              {/* Animated savings meter */}
              <div className="mt-8">
                <div className="mb-2 flex justify-between text-xs text-white/45">
                  <span>Money saved</span>
                  <span>{result.effectiveDiscount.toFixed(1)}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-300 transition-all duration-700"
                    style={{ width: `${Math.min(100, result.effectiveDiscount)}%` }}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Price breakdown visualization */}
        <section className="discount-glass relative mt-6 overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs tracking-[.2em] text-cyan-300">PRICE BREAKDOWN</div>
              <h3 className="mt-2 text-xl font-bold">See the difference</h3>
            </div>
            <CircleDollarSign className="discount-float text-cyan-200" size={30} />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { label: "Original", value: result.totalOriginal, height: 100, color: "from-violet-400 to-violet-200" },
              { label: "Discount 1", value: result.firstPrice * result.qty, height: result.original ? result.firstPrice / result.original * 100 : 0, color: "from-blue-400 to-cyan-200" },
              { label: "Discount 2", value: result.discountedTotal, height: result.original ? result.secondPrice / result.original * 100 : 0, color: "from-cyan-400 to-teal-200" },
              { label: "Final + tax", value: result.finalTotal, height: result.original ? result.finalTotal / result.original * 100 : 0, color: "from-emerald-400 to-lime-200" },
            ].map((bar, index) => (
              <div key={bar.label} className="flex flex-col items-center">
                <div className="flex h-36 w-full items-end justify-center rounded-xl bg-white/[0.025] p-3">
                  <div
                    className={`discount-rise w-full max-w-14 rounded-t-lg bg-gradient-to-t ${bar.color}`}
                    style={{ height: `${Math.max(3, Math.min(100, bar.height))}%`, animationDelay: `${index * 150}ms` }}
                  />
                </div>
                <div className="mt-3 text-xs text-white/45">{bar.label}</div>
                <div className="mt-1 text-center text-sm font-bold">{money(bar.value)}</div>
              </div>
            ))}
          </div>

          <svg className="pointer-events-none absolute bottom-24 left-0 h-20 w-full opacity-20" viewBox="0 0 600 80" preserveAspectRatio="none">
            <path d="M0 55 C100 55 120 10 220 30 S380 75 450 25 S540 15 600 20" fill="none" stroke="#22d3ee" strokeWidth="2" className="discount-wave" />
          </svg>
        </section>

        {/* Savings insight */}
        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="discount-glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-cyan-300/10 p-3 text-cyan-200"><Wallet size={22} /></div>
              <div>
                <div className="text-xs text-white/40">SAVINGS PER ITEM</div>
                <div className="mt-1 text-xl font-bold">{money(result.savingsPerItem)}</div>
              </div>
            </div>
          </div>
          <div className="discount-glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-300/10 p-3 text-violet-200"><Tag size={22} /></div>
              <div>
                <div className="text-xs text-white/40">TOTAL QUANTITY</div>
                <div className="mt-1 text-xl font-bold">{result.qty} item{result.qty === 1 ? "" : "s"}</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-white/35">RupeeWise · Discount Calculator</p>
          <Link to="/calculators/everyday-calculators" className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-5 py-3 text-sm text-cyan-100 transition hover:bg-cyan-300/15">
            Back to Everyday Tools <ArrowRight size={16} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
