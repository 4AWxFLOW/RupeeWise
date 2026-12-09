
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  BarChart3,
  BriefcaseBusiness,
  Calculator,
  ChartNoAxesCombined,
  CircleDollarSign,
  FileCheck2,
  FileSpreadsheet,
  Landmark,
  Percent,
  Receipt,
  ReceiptIndianRupee,
  Rocket,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/business-gst")({
  component: BusinessGSTPage,
});

const tools = [
  {
    number: "01",
    name: "GST Calculator",
    description: "Calculate GST-inclusive and exclusive prices with CGST, SGST and IGST breakdowns.",
    icon: ReceiptIndianRupee,
    category: "GST & INVOICING",
    tag: "Essential",
    accent: "#F97316",
    href: "/calculators/gst-calculator",
  },
  {
    number: "02",
    name: "GST Invoice Generator",
    description: "Create professional tax invoices with item-wise tax calculations and printable layouts.",
    icon: FileCheck2,
    category: "GST & INVOICING",
    tag: "Invoice studio",
    accent: "#22D3EE",
    href: "/calculators/gst-invoice-generator",
  },
  {
    number: "03",
    name: "GST Turnover Calculator",
    description: "Understand sales, purchases and estimated taxable business turnover.",
    icon: BarChart3,
    category: "GST & INVOICING",
    tag: "Business records",
    accent: "#A78BFA",
    href: "/calculators/gst-turnover-calculator",
  },
  {
    number: "04",
    name: "Profit Margin Calculator",
    description: "Measure gross profit, net profit and the margin behind every sale.",
    icon: TrendingUp,
    category: "PRICING & PROFIT",
    tag: "Profit intelligence",
    accent: "#34D399",
    href: "/calculators/profit-margin-calculator",
  },
  {
    number: "05",
    name: "Markup & Selling Price Calculator",
    description: "Turn product costs into smarter selling prices using target markups.",
    icon: Percent,
    category: "PRICING & PROFIT",
    tag: "Pricing lab",
    accent: "#FB7185",
    href: "/calculators/markup-selling-price-calculator",
  },
  {
    number: "06",
    name: "Break-Even Calculator",
    description: "Find the sales volume needed to cover fixed and variable costs.",
    icon: ChartNoAxesCombined,
    category: "PRICING & PROFIT",
    tag: "Growth target",
    accent: "#FBBF24",
    href: "/calculators/break-even-calculator",
  },
  {
    number: "07",
    name: "Freelance Income Calculator",
    description: "Estimate project earnings, hourly rates and monthly freelance income.",
    icon: BriefcaseBusiness,
    category: "BUSINESS FINANCE",
    tag: "Independent work",
    accent: "#38BDF8",
    href: "/calculators/freelance-income-calculator",
  },
  {
    number: "08",
    name: "Business Cash Flow Planner",
    description: "Track cash coming in, money going out and your projected balance.",
    icon: Wallet,
    category: "BUSINESS FINANCE",
    tag: "Cash control",
    accent: "#2DD4BF",
    href: "/calculators/business-cash-flow-planner",
  },
  {
    number: "09",
    name: "Business Expense Calculator",
    description: "Organise operating costs, salaries, rent and recurring expenses.",
    icon: Receipt,
    category: "BUSINESS FINANCE",
    tag: "Cost control",
    accent: "#C084FC",
    href: "/calculators/business-expense-calculator",
  },
  {
    number: "10",
    name: "Business Loan EMI Calculator",
    description: "Explore repayment amounts, interest costs and loan schedules.",
    icon: Landmark,
    category: "BUSINESS FINANCE",
    tag: "Capital planning",
    accent: "#60A5FA",
    href: "/calculators/business-loan-emi-calculator",
  },
  {
    number: "11",
    name: "Revenue Growth Calculator",
    description: "Compare revenue across periods and measure your growth trajectory.",
    icon: Rocket,
    category: "INCOME & TAX",
    tag: "Growth tracker",
    accent: "#F472B6",
    href: "/calculators/revenue-growth-calculator",
  },
  {
    number: "12",
    name: "Business Tax Estimator",
    description: "Explore estimated taxable business income and plan tax provisions.",
    icon: BadgeIndianRupee,
    category: "INCOME & TAX",
    tag: "Tax planning",
    accent: "#F59E0B",
    href: "/calculators/business-tax-estimator",
  },
];

const groups = [
  { name: "GST & Invoicing", subtitle: "Tax calculations and billing", icon: ReceiptIndianRupee, count: "03" },
  { name: "Pricing & Profit", subtitle: "Make every sale count", icon: TrendingUp, count: "03" },
  { name: "Business Finance", subtitle: "Manage your operations", icon: Wallet, count: "04" },
  { name: "Income & Tax", subtitle: "Track growth and obligations", icon: CircleDollarSign, count: "02" },
];

function BusinessGSTPage() {
  const stats = [
    { label: "BUSINESS TOOLS", value: "12", icon: Calculator },
    { label: "GST & TAX", value: "03", icon: Receipt },
    { label: "FINANCE AREAS", value: "04", icon: ChartNoAxesCombined },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090B0F] text-white">
      <div className="pointer-events-none absolute -left-48 top-32 h-[480px] w-[480px] rounded-full bg-orange-500/[0.09] blur-[130px]" />
      <div className="pointer-events-none absolute -right-48 top-[650px] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute left-1/2 top-[1200px] h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-purple-500/[0.05] blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-orange-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
            RUPEEWISE / BUSINESS DIVISION
          </div>
          <Link
            to="/calculators"
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/60 transition hover:border-orange-400/40 hover:text-orange-300"
          >
            <ArrowDownRight size={14} className="rotate-45" />
            All calculators
          </Link>
        </div>

        <section className="relative overflow-hidden rounded-[32px] border border-white/[0.10] bg-gradient-to-br from-[#17130F]/80 via-[#11151B]/70 to-[#0D1720]/80 p-7 shadow-2xl shadow-black/30 sm:p-11 lg:p-14">
          <div className="pointer-events-none absolute right-[-80px] top-[-130px] h-[400px] w-[400px] rounded-full border border-orange-400/10" />
          <div className="pointer-events-none absolute right-[-35px] top-[-85px] h-[310px] w-[310px] rounded-full border border-orange-400/10" />
          <div className="pointer-events-none absolute right-[45px] top-[-5px] h-[150px] w-[150px] rounded-full bg-orange-400/10 blur-[65px]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-400/[0.07] px-4 py-2 text-[10px] font-bold tracking-[0.22em] text-orange-300">
                <Sparkles size={13} />
                THE BUSINESS COMMAND CENTER
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[64px]">
                Build smarter.
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-300 bg-clip-text text-transparent">
                  Grow stronger.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                From GST calculations to profit intelligence, cash flow and
                business tax planning â€” bring your business numbers into focus.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#business-tools"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-bold text-black shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:shadow-orange-500/30"
                >
                  Explore 12 tools
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </a>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-white/65">
                  <Zap size={16} className="text-cyan-400" />
                  Built for Indian businesses
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[390px]">
              <div className="absolute inset-8 animate-pulse rounded-full bg-orange-500/10 blur-3xl" />
              <div className="relative rounded-[28px] border border-white/10 bg-[#0A0E13]/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-white/35">BUSINESS OVERVIEW</p>
                    <p className="mt-1 text-sm font-semibold">Your numbers, simplified</p>
                  </div>
                  <div className="rounded-xl border border-orange-400/20 bg-orange-400/10 p-2.5 text-orange-400">
                    <BarChart3 size={20} />
                  </div>
                </div>

                <div className="py-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-white/40">Illustrative revenue index</p>
                      <p className="mt-2 text-4xl font-black tracking-tight">â‚¹ 8.4L</p>
                    </div>
                    <span className="mb-1 inline-flex items-center gap-1 rounded-lg bg-emerald-400/10 px-2.5 py-1.5 text-xs font-bold text-emerald-400">
                      <ArrowUpRight size={14} /> 18.6%
                    </span>
                  </div>

                  <div className="mt-7 flex h-28 items-end gap-2">
                    {[34, 48, 40, 62, 54, 75, 65, 91, 70, 100, 83, 96].map((height, i) => (
                      <div key={i} className="group relative flex-1 overflow-hidden rounded-t-md bg-white/[0.05]">
                        <div
                          className="absolute bottom-0 w-full rounded-t-md bg-gradient-to-t from-orange-600/70 to-amber-300 transition-all duration-700 group-hover:brightness-125"
                          style={{ height: `${height}%`, animation: `businessGrow 1s ease-out ${i * 60}ms both` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between text-[9px] font-semibold tracking-widest text-white/25">
                    <span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>DEC</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] p-4">
                    <TrendingUp size={17} className="text-emerald-400" />
                    <p className="mt-3 text-lg font-bold">Profit</p>
                    <p className="mt-1 text-[10px] text-white/40">Margin analysis</p>
                  </div>
                  <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
                    <Receipt size={17} className="text-cyan-400" />
                    <p className="mt-3 text-lg font-bold">GST</p>
                    <p className="mt-1 text-[10px] text-white/40">Tax breakdown</p>
                  </div>
                </div>
                <p className="mt-4 text-center text-[9px] tracking-wider text-white/25">ILLUSTRATIVE DISPLAY Â· NOT ACTUAL BUSINESS DATA</p>
              </div>
              <div className="absolute -right-3 top-16 hidden animate-bounce rounded-2xl border border-orange-400/20 bg-[#17130F] p-3 text-orange-300 shadow-xl sm:block">
                <CircleDollarSign size={22} />
              </div>
              <div className="absolute -bottom-4 -left-3 hidden animate-pulse rounded-2xl border border-cyan-400/20 bg-[#101820] p-3 text-cyan-300 shadow-xl sm:block">
                <Sparkles size={22} />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="group rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-400/30">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.18em] text-white/35">{stat.label}</span>
                  <Icon size={18} className={index === 1 ? "text-cyan-400" : "text-orange-400"} />
                </div>
                <p className="mt-3 text-3xl font-black tracking-tight">{stat.value}</p>
                <p className="mt-1 text-[10px] text-white/30">Explore dedicated calculators</p>
              </div>
            );
          })}
        </section>

        <section className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-orange-400">YOUR BUSINESS TOOLKIT</p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Everything in one place<span className="text-orange-400">.</span></h2>
              <p className="mt-3 text-sm text-white/45">Four focused workspaces. Twelve dedicated tools.</p>
            </div>
            <div className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/45">12 TOOLS / 04 AREAS</div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {groups.map((group, i) => {
              const Icon = group.icon;
              return (
                <div key={group.name} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-orange-400/20">
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-orange-300">
                      <Icon size={19} />
                    </div>
                    <span className="font-mono text-xs text-white/30">{group.count} / 0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-sm font-bold">{group.name}</h3>
                  <p className="mt-1 text-xs text-white/40">{group.subtitle}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="business-tools" className="mt-20 scroll-mt-8">
          {groups.map((group) => (
            <div key={group.name} className="mb-16">
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.22em] text-orange-400">{group.name.toUpperCase()}</p>
                  <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{group.subtitle}</h2>
                </div>
                <span className="font-mono text-xs text-white/30">{group.count} TOOLS</span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {tools.filter((tool) => tool.category === group.name.toUpperCase()).map((tool, index) => {
                  const Icon = tool.icon;
                  return (
                    <Link
                      key={tool.number}
                      to={tool.href}
                      className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-[24px] border border-white/[0.09] bg-white/[0.025] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.045]"
                      style={{ ["--tool-accent" as string]: tool.accent }}
                    >
                      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-0 blur-3xl transition duration-500 group-hover:opacity-20" style={{ background: tool.accent }} />
                      <div className="relative flex items-start justify-between">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition duration-300 group-hover:scale-110" style={{ color: tool.accent }}>
                          <Icon size={22} />
                        </div>
                        <span className="font-mono text-[10px] tracking-widest text-white/25">{tool.number}</span>
                      </div>
                      <div className="relative mt-7 flex-1">
                        <div className="mb-3 inline-flex rounded-full border px-2.5 py-1 text-[9px] font-bold tracking-wider" style={{ borderColor: `${tool.accent}40`, color: tool.accent, background: `${tool.accent}0D` }}>
                          {tool.tag}
                        </div>
                        <h3 className="text-lg font-bold leading-snug text-white transition-colors group-hover:text-[var(--tool-accent)]">{tool.name}</h3>
                        <p className="mt-2 text-xs leading-6 text-white/45">{tool.description}</p>
                      </div>
                      <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                        <span className="text-xs font-bold text-white/50 transition group-hover:text-white">Open workspace</span>
                        <span className="grid size-9 place-items-center rounded-full border border-white/10 text-white/50 transition duration-300 group-hover:border-transparent group-hover:bg-[var(--tool-accent)] group-hover:text-black">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <section className="relative overflow-hidden rounded-[28px] border border-orange-400/15 bg-gradient-to-r from-orange-500/[0.08] via-white/[0.02] to-cyan-500/[0.06] p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full bg-orange-400/10 blur-[80px]" />
          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-orange-300">
                <Sparkles size={14} /> YOUR NEXT MOVE
              </div>
              <h2 className="text-2xl font-black sm:text-3xl">Make your numbers work harder.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/45">
                Start with GST, understand your margins and build a clearer picture of your business finances.
              </p>
            </div>
            <a href="#business-tools" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-orange-400">
              Explore tools <ArrowRight size={17} />
            </a>
          </div>
        </section>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-[10px] tracking-wider text-white/25">
          <span>RUPEEWISE Â· BUSINESS & GST</span>
          <span>CALCULATE SMARTER. OPERATE BETTER.</span>
        </footer>
      </div>

      <style>{`
        @keyframes businessGrow {
          from { height: 0%; }
          to { height: var(--bar-height, 100%); }
        }
        html { scroll-behavior: smooth; }
      `}</style>
    </main>
  );
}

