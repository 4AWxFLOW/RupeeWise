
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CalendarDays,
  CarFront,
  CircleDollarSign,
  Coins,
  Fuel,
  Percent,
  Receipt,
  Sparkles,
  TrendingDown,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/everyday-calculators")({
  component: EverydayCalculatorsPage,
});

const tools = [
  {
    number: "01",
    title: "Discount Calculator",
    description: "Find the final price after discounts and understand exactly how much you save while shopping.",
    icon: Percent,
    color: "from-cyan-300 to-blue-400",
    glow: "rgba(34,211,238,.15)",
    tag: "SMART SHOPPING",
    route: "/calculators/discount-calculator",
  },
  {
    number: "02",
    title: "GST Quick Calculator",
    description: "Quickly calculate GST amounts, inclusive prices and exclusive prices for everyday purchases.",
    icon: Receipt,
    color: "from-violet-300 to-purple-400",
    glow: "rgba(167,139,250,.15)",
    tag: "QUICK TAX",
    route: "/calculators/gst-calculator",
  },
  {
    number: "03",
    title: "Fuel Cost Calculator",
    description: "Estimate trip fuel expenses using distance, mileage and fuel price before hitting the road.",
    icon: Fuel,
    color: "from-amber-200 to-orange-400",
    glow: "rgba(251,146,60,.15)",
    tag: "TRAVEL PLANNER",
    route: "/calculators/fuel-cost-calculator",
  },
  {
    number: "04",
    title: "Daily Expense Calculator",
    description: "Track small daily expenses and discover how much they add up to over a month or year.",
    icon: Wallet,
    color: "from-emerald-300 to-teal-400",
    glow: "rgba(52,211,153,.15)",
    tag: "MONEY TRACKER",
    route: "/calculators/daily-expense-calculator",
  },
];

function EverydayCalculatorsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d18] text-white">
      <style>{`
        @keyframes everyday-float {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(8deg); }
        }
        @keyframes everyday-coin {
          0% { transform: translateY(110vh) rotateY(0deg) rotateZ(0deg); opacity: 0; }
          15% { opacity: .55; }
          85% { opacity: .4; }
          100% { transform: translateY(-120px) rotateY(360deg) rotateZ(90deg); opacity: 0; }
        }
        @keyframes everyday-flow {
          from { stroke-dashoffset: 600; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes everyday-ring {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes everyday-pulse {
          0%,100% { opacity: .3; transform: scale(.94); }
          50% { opacity: .85; transform: scale(1.06); }
        }
        @keyframes everyday-scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(500%); }
        }
        @keyframes everyday-tick {
          0%,100% { opacity: .5; }
          50% { opacity: 1; text-shadow: 0 0 18px rgba(34,211,238,.8); }
        }
        @keyframes everyday-bars {
          0%,100% { transform: scaleY(.35); }
          50% { transform: scaleY(1); }
        }
        .everyday-glass {
          background: linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.018));
          border: 1px solid rgba(255,255,255,.11);
          backdrop-filter: blur(22px);
          box-shadow: 0 18px 60px rgba(0,0,0,.25);
        }
        .everyday-grid {
          background-image: linear-gradient(rgba(34,211,238,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,.055) 1px,transparent 1px);
          background-size: 46px 46px;
        }
        .everyday-float { animation: everyday-float 5s ease-in-out infinite; }
        .everyday-ring { animation: everyday-ring 20s linear infinite; }
        .everyday-pulse { animation: everyday-pulse 3s ease-in-out infinite; }
        .everyday-tick { animation: everyday-tick 2s ease-in-out infinite; }
        .everyday-bars { transform-origin: bottom; animation: everyday-bars 2s ease-in-out infinite; }
        .everyday-flow { stroke-dasharray: 12 12; animation: everyday-flow 5s linear infinite; }
        .everyday-scan { animation: everyday-scan 8s linear infinite; }
      `}</style>

      {/* Background grid and ambient lighting */}
      <div className="everyday-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-48 top-24 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[140px] everyday-pulse" />
      <div className="pointer-events-none absolute -right-40 top-[500px] h-[480px] w-[480px] rounded-full bg-violet-500/10 blur-[140px] everyday-pulse" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden opacity-30">
        <div className="everyday-scan h-20 bg-gradient-to-b from-transparent via-cyan-300/10 to-transparent" />
      </div>

      {/* Animation 1: Floating rupee coins */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[8, 21, 39, 56, 73, 91].map((left, index) => (
          <div
            key={left}
            className="absolute bottom-0 everyday-coin text-cyan-200/20"
            style={{
              left: `${left}%`,
              animation: `everyday-coin ${8 + index}s linear infinite`,
              animationDelay: `${index * 1.3}s`,
              fontSize: `${20 + (index % 3) * 8}px`,
            }}
          >
            ₹
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-7 lg:px-10">
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 transition hover:border-cyan-300/40 hover:text-white"
          >
            <ArrowLeft size={16} /> All Calculators
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xs font-semibold tracking-wider text-cyan-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
            EVERYDAY MONEY STUDIO
          </div>
        </div>

        {/* Hero */}
        <section className="relative mb-9 overflow-hidden rounded-[32px] border border-cyan-300/15 bg-gradient-to-br from-[#101f32]/95 via-[#11182a]/95 to-[#19152c]/95 p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-10 hidden h-80 w-80 items-center justify-center sm:flex">
            {/* Animation 2: Rotating financial rings */}
            <div className="everyday-ring absolute inset-0 rounded-full border border-cyan-300/20">
              <div className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee]" />
            </div>
            <div className="everyday-ring absolute inset-8 rounded-full border border-dashed border-violet-300/30" style={{ animationDirection: "reverse", animationDuration: "14s" }}>
              <div className="absolute bottom-5 right-5 h-3 w-3 rounded-full bg-violet-300 shadow-[0_0_20px_#a78bfa]" />
            </div>
            <div className="everyday-pulse flex h-36 w-36 items-center justify-center rounded-full border border-cyan-200/20 bg-cyan-300/5 text-cyan-100 shadow-[0_0_80px_rgba(34,211,238,.12)]">
              <Calculator size={62} strokeWidth={1.1} />
            </div>
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-cyan-200">
              <Sparkles size={14} /> SMALL COSTS. BIG PICTURE.
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
              Everyday <span className="bg-gradient-to-r from-cyan-200 via-blue-300 to-violet-300 bg-clip-text text-transparent">Calculators</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              The little expenses, quick calculations and everyday money decisions that quietly add up. Make every rupee count.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="everyday-glass rounded-2xl px-4 py-3">
                <div className="text-[10px] uppercase tracking-[.2em] text-white/40">Available tools</div>
                <div className="mt-1 text-xl font-black text-cyan-200">04</div>
              </div>
              <div className="everyday-glass rounded-2xl px-4 py-3">
                <div className="text-[10px] uppercase tracking-[.2em] text-white/40">Your daily money companion</div>
                <div className="mt-1 flex items-center gap-2 text-sm font-bold text-violet-200"><Zap size={15} /> Quick & simple</div>
              </div>
            </div>
          </div>

          {/* Animation 3: Animated expense flow */}
          <div className="pointer-events-none absolute bottom-5 right-5 hidden w-64 opacity-50 lg:block">
            <svg viewBox="0 0 260 90" className="w-full">
              <path d="M0 65 C35 65 35 15 75 35 S125 85 155 40 S210 10 260 20" fill="none" stroke="#22d3ee" strokeWidth="2" className="everyday-flow" />
              <path d="M0 78 C45 78 55 40 95 52 S155 90 190 55 S230 40 260 48" fill="none" stroke="#a78bfa" strokeWidth="1.5" className="everyday-flow" />
              <circle cx="155" cy="40" r="5" fill="#22d3ee" className="everyday-pulse" />
              <circle cx="75" cy="35" r="4" fill="#a78bfa" className="everyday-pulse" />
            </svg>
          </div>
        </section>

        {/* Live dashboard */}
        <section className="mb-9 grid gap-4 sm:grid-cols-3">
          <div className="everyday-glass relative overflow-hidden rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-wider text-white/45">SHOPPING SAVINGS</span>
              <Percent className="text-cyan-300" size={20} />
            </div>
            <div className="everyday-tick mt-4 text-3xl font-black text-cyan-200">SAVE MORE</div>
            <p className="mt-2 text-xs text-white/40">Know your discounts before checkout</p>
          </div>
          <div className="everyday-glass relative overflow-hidden rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-wider text-white/45">TRAVEL COSTS</span>
              <CarFront className="text-orange-300" size={20} />
            </div>
            <div className="everyday-tick mt-4 text-3xl font-black text-orange-200" style={{ animationDelay: ".5s" }}>PLAN AHEAD</div>
            <p className="mt-2 text-xs text-white/40">Estimate fuel before your journey</p>
          </div>
          <div className="everyday-glass relative overflow-hidden rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-wider text-white/45">DAILY SPENDING</span>
              <TrendingDown className="text-violet-300" size={20} />
            </div>
            <div className="everyday-tick mt-4 text-3xl font-black text-violet-200" style={{ animationDelay: "1s" }}>STAY AWARE</div>
            <p className="mt-2 text-xs text-white/40">Small expenses deserve attention too</p>
          </div>
        </section>

        {/* Calculator cards */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="text-xs font-semibold tracking-[.2em] text-cyan-300">THE EVERYDAY TOOLKIT</div>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">Choose your calculator</h2>
              <p className="mt-2 text-sm text-white/45">Four useful tools. No unnecessary clutter.</p>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/50">
              04 TOOLS
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.number}
                  to={tool.route}
                  className="group relative block overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.025] p-6 transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] sm:p-7"
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[80px] transition duration-500 group-hover:scale-150"
                    style={{ background: tool.glow }}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className={`rounded-2xl border border-white/10 bg-gradient-to-br ${tool.color} bg-clip-text p-4 text-white`}>
                        <Icon size={27} />
                      </div>
                      <span className="text-sm font-bold tracking-[.2em] text-white/20">{tool.number}</span>
                    </div>

                    <div className="mt-6">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-[.18em] text-white/45">
                        {tool.tag}
                      </span>
                      <h3 className="mt-4 text-2xl font-bold transition group-hover:text-cyan-100">{tool.title}</h3>
                      <p className="mt-3 max-w-md text-sm leading-7 text-white/45">{tool.description}</p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-sm font-semibold text-white/60 transition group-hover:text-white">Open calculator</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-200 transition group-hover:border-cyan-300/40 group-hover:bg-cyan-300/10">
                        <ArrowRight size={18} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Animation 4: Expense bar visualization */}
        <section className="everyday-glass relative mt-9 overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs tracking-[.2em] text-cyan-300">MONEY MOVEMENT</div>
              <h3 className="mt-2 text-xl font-bold">Watch the little things add up</h3>
              <p className="mt-2 text-sm text-white/45">A visual reminder that everyday spending deserves attention.</p>
            </div>
            <div className="everyday-float rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-cyan-200">
              <CircleDollarSign size={28} />
            </div>
          </div>
          <div className="mt-8 flex h-32 items-end justify-around gap-3 border-b border-white/10 px-2">
            {[35, 55, 43, 72, 60, 90, 67, 100, 80, 95, 72, 88].map((height, index) => (
              <div
                key={index}
                className="everyday-bars w-full max-w-8 rounded-t-lg bg-gradient-to-t from-cyan-500/20 via-cyan-400/50 to-violet-300/90"
                style={{ height: `${height}%`, animationDelay: `${index * 120}ms` }}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[10px] tracking-wider text-white/35">
            <span>DAILY</span>
            <span>WEEKLY</span>
            <span>MONTHLY</span>
            <span>YEARLY</span>
          </div>
        </section>

        {/* Animation 5: Moving orbiting coins */}
        <section className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="everyday-glass relative overflow-hidden rounded-[28px] p-6">
            <div className="flex items-center gap-4">
              <div className="everyday-float flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-300/10 text-violet-200">
                <Coins size={26} />
              </div>
              <div>
                <h3 className="text-lg font-bold">Every rupee matters</h3>
                <p className="mt-1 text-sm text-white/45">Make better everyday decisions.</p>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-violet-200/70">
              <Sparkles size={14} /> Simple calculations, smarter habits
            </div>
          </div>
          <div className="everyday-glass relative overflow-hidden rounded-[28px] p-6">
            <div className="flex items-center gap-4">
              <div className="everyday-float flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200" style={{ animationDelay: ".8s" }}>
                <CalendarDays size={26} />
              </div>
              <div>
                <h3 className="text-lg font-bold">Plan beyond today</h3>
                <p className="mt-1 text-sm text-white/45">See how small costs grow over time.</p>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-emerald-200/70">
              <Zap size={14} /> Build awareness one day at a time
            </div>
          </div>
        </section>

        <footer className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-white/35">
            RupeeWise Everyday Calculators · Small costs. Smarter choices.
          </p>
          <Link
            to="/calculators"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/15"
          >
            Explore all calculators <ArrowRight size={16} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
