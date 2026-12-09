
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Wallet,
  Receipt,
  PieChart,
  Target,
  ShieldCheck,
  CreditCard,
  CalendarDays,
  ChartNoAxesCombined,
  Sparkles,
  TrendingUp,
  IndianRupee,
  Coins,
  CircleCheck,
} from "lucide-react";

export const Route = createFileRoute("/calculators/budget-expenses")({
  component: BudgetExpensesPage,
});

const tools = [
  {
    name: "Monthly Budget Planner",
    description: "Plan your monthly income across rent, food, bills, travel and savings.",
    icon: Wallet,
    color: "text-emerald-400",
    type: "bars",
    href: "/calculators/monthly-budget-planner",
  },
  {
    name: "Expense Tracker",
    description: "Track daily spending and understand exactly where your money goes.",
    icon: Receipt,
    color: "text-blue-400",
    type: "transactions",
    href: "/calculators/expense-tracker",
  },
  {
    name: "50/30/20 Budget Calculator",
    description: "Divide your income into needs, wants and savings using the 50/30/20 rule.",
    icon: PieChart,
    color: "text-violet-400",
    type: "pie",
    href: "/calculators/50-30-20-budget-calculator",
  },
  {
    name: "Savings Goal Calculator",
    description: "Calculate how much you need to save every month to reach your goal.",
    icon: Target,
    color: "text-amber-400",
    type: "goal",
    href: "/calculators/savings-goal-calculator",
  },
  {
    name: "Emergency Fund Calculator",
    description: "Estimate the emergency savings you need to cover essential expenses.",
    icon: ShieldCheck,
    color: "text-cyan-400",
    type: "shield",
    href: "/calculators/emergency-fund-calculator",
  },
  {
    name: "Debt Payoff Planner",
    description: "Plan your repayments and work towards becoming debt-free.",
    icon: CreditCard,
    color: "text-rose-400",
    type: "debt",
    href: "/calculators/debt-payoff-planner",
  },
  {
    name: "Monthly Bills Planner",
    description: "Organise recurring bills, payment dates and monthly commitments.",
    icon: CalendarDays,
    color: "text-orange-400",
    type: "calendar",
    href: "/calculators/monthly-bills-planner",
  },
  {
    name: "Net Worth Calculator",
    description: "Compare your assets and liabilities to understand your financial position.",
    icon: ChartNoAxesCombined,
    color: "text-indigo-400",
    type: "graph",
    href: "/calculators/net-worth-calculator",
  },
];

const faqs = [
  {
    question: "What is a monthly budget?",
    answer: "A monthly budget is a plan for how you will use your income. It helps you manage expenses, save money and avoid unnecessary spending.",
  },
  {
    question: "How much of my income should I save?",
    answer: "A common starting point is saving 20% of your income. The right amount depends on your expenses, goals and financial situation.",
  },
  {
    question: "What is the 50/30/20 rule?",
    answer: "It is a budgeting method that allocates 50% of income to needs, 30% to wants and 20% to savings or debt repayment.",
  },
  {
    question: "Why should I track my expenses?",
    answer: "Tracking expenses helps you identify spending patterns, control unnecessary purchases and make better financial decisions.",
  },
];

function ToolAnimation({ type, color }: { type: string; color: string }) {
  return (
    <div className={`rw-visual ${color}`} aria-hidden="true">
      {type === "bars" && (
        <div className="rw-bars">
          {[35, 65, 45, 85, 55, 100, 72].map((h, i) => (
            <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }} />
          ))}
        </div>
      )}

      {type === "transactions" && (
        <div className="rw-transactions">
          {[1, 2, 3].map((n) => (
            <div key={n}>
              <i />
              <span />
              <b style={{ animationDelay: `${n * 0.3}s` }} />
            </div>
          ))}
        </div>
      )}

      {type === "pie" && (
        <div className="rw-pie">
          <div className="rw-pie-ring" />
          <span>50/30/20</span>
        </div>
      )}

      {type === "goal" && (
        <div className="rw-goal">
          <div className="rw-goal-ring">
            <Target size={38} />
          </div>
          <span className="rw-goal-dot" />
        </div>
      )}

      {type === "shield" && (
        <div className="rw-shield">
          <ShieldCheck size={72} strokeWidth={1.2} />
          <span />
        </div>
      )}

      {type === "debt" && (
        <div className="rw-debt">
          {[100, 80, 60, 42, 25].map((h, i) => (
            <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      )}

      {type === "calendar" && (
        <div className="rw-calendar">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <span key={n} style={{ animationDelay: `${n * 0.12}s` }}>
              {n === 3 || n === 7 ? <CircleCheck size={12} /> : ""}
            </span>
          ))}
        </div>
      )}

      {type === "graph" && (
        <svg viewBox="0 0 220 100" className="rw-graph">
          <path d="M5 85 L35 70 L65 75 L95 45 L125 55 L155 25 L185 35 L215 8" />
          <path d="M5 85 L35 70 L65 75 L95 45 L125 55 L155 25 L185 35 L215 8 L215 100 L5 100 Z" className="rw-graph-fill" />
        </svg>
      )}
    </div>
  );
}

function BudgetExpensesPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-foreground">
      <style>{`
        @keyframes rw-float {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-13px); }
        }
        @keyframes rw-pulse {
          0%,100% { opacity:.12; transform:scale(.92); }
          50% { opacity:.34; transform:scale(1.12); }
        }
        @keyframes rw-bar {
          0%,100% { transform:scaleY(.4); }
          50% { transform:scaleY(1); }
        }
        @keyframes rw-slide {
          0% { transform:translateX(-110%); opacity:0; }
          35%,75% { opacity:1; }
          100% { transform:translateX(110%); opacity:0; }
        }
        @keyframes rw-spin {
          to { transform:rotate(360deg); }
        }
        @keyframes rw-grow {
          0%,100% { transform:scale(.88); }
          50% { transform:scale(1.08); }
        }
        @keyframes rw-dot {
          0%,100% { opacity:.25; transform:scale(.8); }
          50% { opacity:1; transform:scale(1.3); }
        }
        @keyframes rw-draw {
          from { stroke-dashoffset:500; }
          to { stroke-dashoffset:0; }
        }

        .rw-float { animation:rw-float 5s ease-in-out infinite; }
        .rw-pulse { animation:rw-pulse 5s ease-in-out infinite; }
        .rw-spin { animation:rw-spin 18s linear infinite; }
        .rw-visual { position:absolute; inset:0; overflow:hidden; pointer-events:none; opacity:.32; }
        .rw-bars { position:absolute; right:18px; top:25px; height:90px; display:flex; align-items:end; gap:8px; }
        .rw-bars span { width:9px; border-radius:8px 8px 2px 2px; background:currentColor; transform-origin:bottom; animation:rw-bar 2.5s ease-in-out infinite; }
        .rw-transactions { position:absolute; right:16px; top:25px; width:135px; display:grid; gap:12px; }
        .rw-transactions div { height:12px; display:flex; align-items:center; gap:7px; overflow:hidden; }
        .rw-transactions i { width:9px; height:9px; border:1px solid currentColor; border-radius:50%; }
        .rw-transactions span { width:60px; height:4px; border-radius:5px; background:currentColor; opacity:.5; }
        .rw-transactions b { height:4px; width:25px; background:currentColor; border-radius:5px; animation:rw-slide 3s ease-in-out infinite; }
        .rw-pie { position:absolute; right:28px; top:15px; width:105px; height:105px; display:grid; place-items:center; }
        .rw-pie-ring { position:absolute; inset:5px; border:9px dashed currentColor; border-radius:50%; animation:rw-spin 16s linear infinite; }
        .rw-pie span { font-size:11px; font-weight:800; }
        .rw-goal { position:absolute; right:40px; top:18px; }
        .rw-goal-ring { width:85px; height:85px; border:3px dashed currentColor; border-radius:50%; display:grid; place-items:center; animation:rw-grow 3s ease-in-out infinite; }
        .rw-goal-dot { position:absolute; width:10px; height:10px; border-radius:50%; background:currentColor; right:0; top:5px; animation:rw-dot 2s infinite; }
        .rw-shield { position:absolute; right:38px; top:25px; animation:rw-float 4s infinite; }
        .rw-shield span { position:absolute; inset:0; border-radius:50%; background:currentColor; filter:blur(28px); opacity:.2; }
        .rw-debt { position:absolute; right:25px; top:25px; height:80px; display:flex; align-items:end; gap:8px; }
        .rw-debt span { width:12px; border-radius:5px 5px 0 0; background:currentColor; animation:rw-bar 3s ease-in-out infinite alternate; }
        .rw-calendar { position:absolute; right:25px; top:22px; width:100px; display:grid; grid-template-columns:repeat(3,1fr); gap:7px; }
        .rw-calendar span { height:24px; border:1px solid currentColor; border-radius:5px; display:grid; place-items:center; animation:rw-dot 3s infinite; }
        .rw-graph { position:absolute; right:8px; top:25px; width:180px; overflow:visible; }
        .rw-graph path:first-child { fill:none; stroke:currentColor; stroke-width:3; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:500; animation:rw-draw 6s ease-in-out infinite alternate; }
        .rw-graph-fill { fill:currentColor; opacity:.09; stroke:none; }
        .rw-grid { background-image:linear-gradient(to right,currentColor 1px,transparent 1px),linear-gradient(to bottom,currentColor 1px,transparent 1px); background-size:65px 65px; mask-image:linear-gradient(to bottom,black,transparent 85%); }
        @media(prefers-reduced-motion:reduce) {
          .rw-float,.rw-pulse,.rw-spin,.rw-bars span,.rw-transactions b,.rw-goal-ring,.rw-goal-dot,.rw-shield,.rw-debt span,.rw-calendar span,.rw-graph path { animation:none!important; }
        }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="rw-grid absolute inset-0 opacity-[0.07]" />
        <div className="rw-pulse absolute -left-32 top-20 size-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="rw-pulse absolute -right-32 top-[500px] size-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="rw-float absolute left-[8%] top-[35%] text-emerald-500/15"><IndianRupee size={48} /></div>
        <div className="rw-spin absolute right-[8%] top-[65%] text-violet-500/10"><ChartNoAxesCombined size={100} /></div>
        <div className="rw-float absolute right-[18%] top-[15%] text-cyan-500/15"><Coins size={45} /></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 px-4 py-2 text-sm font-semibold text-emerald-400">
              <Sparkles size={16} />
              Budget & Expense Management
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Take control of your <span className="text-emerald-400">money.</span>
              <br />Build better habits.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Plan your monthly budget, track expenses, set savings goals and make smarter financial decisions with RupeeWise.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#budget-tools" className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/50 px-6 py-3.5 font-bold text-emerald-400 transition hover:border-emerald-400 hover:text-emerald-300">
                Explore tools <ArrowRight size={18} />
              </a>
              <div className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-semibold">
                <ShieldCheck size={18} className="text-emerald-400" />
                Free financial tools
              </div>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-5">
              <div><p className="text-2xl font-black">08</p><p className="mt-1 text-xs text-muted-foreground">Budget tools</p></div>
              <div><p className="text-2xl font-black">100%</p><p className="mt-1 text-xs text-muted-foreground">Free to use</p></div>
              <div><p className="text-2xl font-black">Smart</p><p className="mt-1 text-xs text-muted-foreground">Money planning</p></div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="rw-float relative rounded-3xl border border-border bg-transparent p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly overview</p>
                  <h2 className="mt-1 text-2xl font-black">Your finances</h2>
                </div>
                <div className="rounded-xl border border-emerald-500/30 p-3 text-emerald-400"><Wallet size={25} /></div>
              </div>
              <div className="mt-8">
                <p className="text-sm text-muted-foreground">Sample monthly income</p>
                <p className="mt-1 text-4xl font-black">₹50,000</p>
              </div>
              <div className="mt-8 space-y-5">
                {[
                  { name: "Needs", amount: "50%", width: "50%", color: "bg-emerald-400" },
                  { name: "Wants", amount: "30%", width: "30%", color: "bg-blue-400" },
                  { name: "Savings", amount: "20%", width: "20%", color: "bg-violet-400" },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex justify-between text-sm"><span className="font-medium">{item.name}</span><span className="text-muted-foreground">{item.amount}</span></div>
                    <div className="h-2 overflow-hidden rounded-full border border-border"><div className={`h-full rounded-full ${item.color}`} style={{ width: item.width }} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-3 border-t border-border pt-5">
                <TrendingUp size={22} className="text-emerald-400" />
                <p className="text-sm text-muted-foreground">Small steps today, stronger finances tomorrow.</p>
              </div>
            </div>
            <div className="rw-float absolute -right-5 -top-7 rounded-2xl border border-border bg-transparent p-4 text-emerald-400"><IndianRupee size={25} /></div>
            <div className="rw-float absolute -bottom-5 -left-5 rounded-2xl border border-border bg-transparent p-4 text-blue-400"><Target size={25} /></div>
          </div>
        </section>

        <section id="budget-tools" className="mt-28 scroll-mt-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold tracking-widest text-emerald-400">RUPEEWISE TOOLKIT</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">Budget & Expense Tools</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">Everything you need to organise your money in one place.</p>
            </div>
            <span className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">8 tools</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <article key={tool.name} className="group relative isolate min-h-[290px] overflow-hidden rounded-2xl border border-border bg-transparent p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50">
                  <ToolAnimation type={tool.type} color={tool.color} />
                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-between">
                      <div className={`grid size-12 place-items-center rounded-xl border border-current/30 ${tool.color}`}><Icon size={24} /></div>
                      <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted-foreground">{tool.href ? "Available" : "Coming soon"}</span>
                    </div>
                    <p className={`mb-2 text-xs font-semibold tracking-widest ${tool.color}`}>TOOL 0{index + 1}</p>
                    <h3 className="text-xl font-bold">{tool.name}</h3>
                    <p className="mt-3 min-h-14 text-sm leading-6 text-muted-foreground">{tool.description}</p>
                    {tool.href ? (
                      <Link to={tool.href} className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${tool.color} transition group-hover:gap-3`}>
                        Open planner <ArrowRight size={17} />
                      </Link>
                    ) : (
                      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">Coming soon <ArrowRight size={17} /></div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-28">
          <div className="mb-8">
            <p className="text-sm font-bold tracking-widest text-emerald-400">SMART MONEY HABITS</p>
            <h2 className="mt-3 text-3xl font-black">Build a stronger financial future</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: "Set clear goals", description: "Give every savings target a number and a timeline. Track your progress regularly." },
              { icon: Receipt, title: "Know your spending", description: "Review your expenses to spot patterns and identify where you can save more." },
              { icon: TrendingUp, title: "Grow consistently", description: "Build sustainable habits by reviewing your budget and savings every month." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-border bg-transparent p-7">
                  <Icon size={28} className="text-emerald-400" />
                  <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-28">
          <div className="mb-8">
            <p className="text-sm font-bold tracking-widest text-emerald-400">QUICK KNOWLEDGE</p>
            <h2 className="mt-3 text-3xl font-black">Budgeting FAQs</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group rounded-2xl border border-border bg-transparent p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  <span><span className="mr-3 text-emerald-400">0{index + 1}.</span>{faq.question}</span>
                  <span className="text-xl text-emerald-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-4xl pl-9 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mt-20 border-t border-border pt-8 text-center">
          <p className="text-sm leading-7 text-muted-foreground">RupeeWise budgeting tools are for educational and planning purposes only. Actual financial needs and outcomes may vary.</p>
          <p className="mt-3 text-xs text-muted-foreground">© RupeeWise · Make your money work smarter.</p>
        </footer>
      </div>
    </main>
  );
}
