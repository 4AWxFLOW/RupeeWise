
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity, ArrowLeft, ArrowRight, BarChart3, Building2,
  Calculator, CheckCircle2, Download, Gauge, PieChart,
  Plus, Receipt, RefreshCw, Sparkles, Trash2, TrendingDown,
  Wallet, Zap, BriefcaseBusiness, ShoppingBag, Users,
  Monitor, Truck, Megaphone, MoreHorizontal, Lightbulb,
} from "lucide-react";

export const Route = createFileRoute("/calculators/business-expense-calculator")({
  component: BusinessExpenseCalculator,
});

type Expense = {
  id: number;
  name: string;
  category: string;
  type: "Fixed" | "Variable" | "One-time";
  amount: number;
};

const categories = [
  "Rent & Utilities",
  "Salaries",
  "Marketing",
  "Software & Technology",
  "Inventory & Supplies",
  "Transport",
  "Professional Services",
  "Other",
];

const initialExpenses: Expense[] = [
  { id: 1, name: "Office rent", category: "Rent & Utilities", type: "Fixed", amount: 18000 },
  { id: 2, name: "Team salaries", category: "Salaries", type: "Fixed", amount: 35000 },
  { id: 3, name: "Digital marketing", category: "Marketing", type: "Variable", amount: 12000 },
  { id: 4, name: "Software subscriptions", category: "Software & Technology", type: "Fixed", amount: 3500 },
  { id: 5, name: "Raw materials", category: "Inventory & Supplies", type: "Variable", amount: 15000 },
  { id: 6, name: "Delivery expenses", category: "Transport", type: "Variable", amount: 5000 },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const compact = (value: number) => {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
  return `₹${Math.round(value)}`;
};

const categoryIcons: Record<string, typeof Building2> = {
  "Rent & Utilities": Building2,
  Salaries: Users,
  Marketing: Megaphone,
  "Software & Technology": Monitor,
  "Inventory & Supplies": ShoppingBag,
  Transport: Truck,
  "Professional Services": BriefcaseBusiness,
  Other: MoreHorizontal,
};

function BusinessExpenseCalculator() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [budget, setBudget] = useState("120000");
  const [period, setPeriod] = useState<"monthly" | "quarterly" | "yearly">("monthly");
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [type, setType] = useState<Expense["type"]>("Fixed");
  const [amount, setAmount] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const multiplier = period === "monthly" ? 1 : period === "quarterly" ? 3 : 12;

  const totals = useMemo(() => {
    const monthly = expenses.reduce((sum, item) => sum + item.amount, 0);
    const fixed = expenses
      .filter((item) => item.type === "Fixed")
      .reduce((sum, item) => sum + item.amount, 0);
    const variable = expenses
      .filter((item) => item.type === "Variable")
      .reduce((sum, item) => sum + item.amount, 0);
    const oneTime = expenses
      .filter((item) => item.type === "One-time")
      .reduce((sum, item) => sum + item.amount, 0);

    const grouped = categories.map((item) => ({
      name: item,
      amount: expenses
        .filter((expense) => expense.category === item)
        .reduce((sum, expense) => sum + expense.amount, 0),
    })).filter((item) => item.amount > 0)
      .sort((a, b) => b.amount - a.amount);

    const budgetValue = Math.max(0, Number(budget) || 0);
    const remaining = budgetValue - monthly;
    const utilization = budgetValue > 0 ? monthly / budgetValue * 100 : 0;

    return {
      monthly,
      total: monthly * multiplier,
      fixed,
      variable,
      oneTime,
      grouped,
      remaining,
      utilization,
      budgetValue,
    };
  }, [expenses, budget, multiplier]);

  const addExpense = () => {
    const cleanName = name.trim();
    const value = Number(amount);

    if (!cleanName || !Number.isFinite(value) || value <= 0) {
      setMessage("Enter an expense name and a valid amount greater than zero.");
      return;
    }

    setExpenses((current) => [
      ...current,
      {
        id: Date.now(),
        name: cleanName,
        category,
        type,
        amount: value,
      },
    ]);

    setName("");
    setAmount("");
    setShowForm(false);
    setMessage("Expense added successfully.");
  };

  const removeExpense = (id: number) => {
    setExpenses((current) => current.filter((item) => item.id !== id));
    setMessage("Expense removed.");
  };

  const reset = () => {
    setExpenses(initialExpenses);
    setBudget("120000");
    setPeriod("monthly");
    setMessage("Expense data reset.");
  };

  const exportCSV = () => {
    const rows = [
      ["Expense", "Category", "Type", "Monthly Amount"],
      ...expenses.map((item) => [
        item.name,
        item.category,
        item.type,
        item.amount.toString(),
      ]),
      [],
      ["Total monthly expenses", "", "", totals.monthly.toString()],
      ["Selected period total", period, "", totals.total.toString()],
      ["Monthly budget", "", "", totals.budgetValue.toString()],
      ["Budget remaining", "", "", totals.remaining.toString()],
    ];

    const csv = rows.map((row) =>
      row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rupeewise-business-expenses.csv";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Expense report exported.");
  };

  const colors = [
    "#a78bfa", "#38bdf8", "#34d399", "#fbbf24",
    "#fb7185", "#c084fc", "#2dd4bf", "#f97316",
  ];

  let accumulated = 0;
  const circumference = 2 * Math.PI * 76;
  const segments = totals.grouped.map((item, index) => {
    const length = totals.monthly > 0
      ? item.amount / totals.monthly * circumference
      : 0;
    const segment = {
      ...item,
      color: colors[index % colors.length],
      length,
      offset: accumulated,
    };
    accumulated += length;
    return segment;
  });

  const inputClass =
    "w-full rounded-xl border border-violet-300/20 bg-[#100d25]/80 px-3 py-3 text-sm text-white outline-none transition focus:border-violet-300/70";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080617] text-white">
      <style>{`
        @keyframes expense-grid {
          from { background-position:0 0; }
          to { background-position:60px 60px; }
        }
        @keyframes expense-scan {
          from { transform:translateY(-120%); }
          to { transform:translateY(650%); }
        }
        @keyframes expense-orbit {
          from { transform:rotate(0deg); }
          to { transform:rotate(360deg); }
        }
        @keyframes expense-pulse {
          0%,100% { opacity:.3; transform:scale(.85); }
          50% { opacity:1; transform:scale(1.2); }
        }
        @keyframes expense-stream {
          from { transform:translateX(-30%); }
          to { transform:translateX(30%); }
        }
        @keyframes expense-rise {
          0% { transform:translateY(20px); opacity:0; }
          50% { opacity:.8; }
          100% { transform:translateY(-35px); opacity:0; }
        }
        @keyframes expense-laser {
          0%,100% { opacity:.15; }
          50% { opacity:.9; }
        }
        @keyframes expense-wheel {
          from { stroke-dashoffset:0; }
          to { stroke-dashoffset:-90; }
        }
        .expense-grid {
          background-image:linear-gradient(rgba(167,139,250,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,.1) 1px,transparent 1px);
          background-size:30px 30px;
          animation:expense-grid 10s linear infinite;
        }
        .expense-orbit { animation:expense-orbit 18s linear infinite; }
        .expense-pulse { animation:expense-pulse 2.5s ease-in-out infinite; }
        .expense-stream { animation:expense-stream 8s ease-in-out infinite alternate; }
        .expense-rise { animation:expense-rise 5s ease-in-out infinite; }
        .expense-laser { animation:expense-laser 3s ease-in-out infinite; }
        .expense-wheel { animation:expense-wheel 14s linear infinite; }
      `}</style>

      {/* Animated expense scanner background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,#25154d_0%,#100b27_45%,#080617_100%)]" />
        <div className="expense-grid absolute inset-0 opacity-60" />

        <div className="absolute -left-40 top-[10%] h-[430px] w-[430px] rounded-full bg-violet-500/20 blur-[110px]" />
        <div className="absolute -right-40 top-[45%] h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-[110px]" />

        {/* Moving scanner beams */}
        <div className="expense-scan absolute left-0 top-0 h-28 w-full bg-gradient-to-b from-transparent via-violet-300/[0.09] to-transparent" />
        <div className="expense-laser absolute left-0 top-[31%] h-px w-full bg-gradient-to-r from-transparent via-violet-300/70 to-transparent shadow-[0_0_20px_#a78bfa]" />
        <div className="expense-laser absolute left-0 top-[68%] h-px w-full bg-gradient-to-r from-transparent via-blue-300/60 to-transparent shadow-[0_0_20px_#60a5fa]" style={{ animationDelay: "1s" }} />

        {/* Rotating scanner rings */}
        <div className="absolute right-[12%] top-[14%] hidden h-56 w-56 rounded-full border border-violet-300/15 md:block">
          <div className="expense-orbit absolute inset-0 rounded-full border border-dashed border-violet-300/35">
            <span className="absolute -top-1 left-1/2 h-3 w-3 rounded-full bg-violet-300 shadow-[0_0_20px_#a78bfa]" />
          </div>
          <div className="expense-orbit absolute inset-7 rounded-full border border-blue-300/25" style={{ animationDirection: "reverse", animationDuration: "13s" }}>
            <span className="absolute right-2 top-1/2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_#67e8f9]" />
          </div>
          <div className="absolute inset-16 rounded-full border border-violet-200/20" />
          <div className="expense-pulse absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_35px_#a78bfa]" />
        </div>

        {/* Data streams */}
        <div className="expense-stream absolute left-[-10%] top-[46%] h-px w-[120%] bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
        <div className="expense-stream absolute left-[-10%] top-[49%] h-px w-[120%] bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" style={{ animationDelay: "-3s" }} />

        {/* Floating scanner particles */}
        {Array.from({ length: 24 }).map((_, index) => (
          <span
            key={index}
            className="expense-rise absolute h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_12px_#a78bfa]"
            style={{
              left: `${(index * 41) % 100}%`,
              top: `${(index * 17) % 100}%`,
              animationDelay: `${index * 0.3}s`,
            }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-[#080617]/20 via-transparent to-[#080617]/95" />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-4 py-7 sm:px-7 lg:px-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-black/20 px-4 py-2.5 text-sm text-white/70 backdrop-blur-xl transition hover:border-violet-300/60 hover:text-violet-200"
          >
            <ArrowLeft size={16} /> Business & GST
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.2em] text-violet-200">
            <Activity size={17} /> RUPEEWISE / EXPENSE CONTROL
            <span className="rounded-full border border-violet-300/30 px-2 py-1">LIVE</span>
          </div>
        </header>

        {/* Hero */}
        <section className="mb-10 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-violet-300/[0.06] px-4 py-2 text-[10px] font-bold tracking-[.2em] text-violet-200">
              <Sparkles size={15} /> TOOL 09 / BUSINESS FINANCE
            </div>
            <h1 className="text-4xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Business Expense
              <span className="block bg-gradient-to-r from-violet-300 via-blue-200 to-cyan-200 bg-clip-text text-transparent">
                Control Center.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
              Track business spending, organize expense categories and monitor
              your budget with a live financial overview.
            </p>
          </div>

          <div className="rounded-3xl border border-violet-300/20 bg-[#100d25]/60 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between text-violet-200">
              <span className="text-[10px] font-bold tracking-[.2em]">SCANNER STATUS</span>
              <Activity size={20} />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-violet-300/30 bg-violet-300/10">
                <Receipt size={24} className="text-violet-200" />
              </div>
              <div>
                <p className="font-bold">Expense scanner</p>
                <p className="mt-1 text-xs text-emerald-300">● Tracking active</p>
              </div>
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
            </div>
          </div>
        </section>

        {/* Main metrics */}
        <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Monthly Expenses", value: totals.monthly, icon: Wallet, color: "text-violet-200" },
            { label: "Fixed Expenses", value: totals.fixed, icon: Building2, color: "text-blue-200" },
            { label: "Variable Expenses", value: totals.variable, icon: TrendingDown, color: "text-cyan-200" },
            { label: "Budget Remaining", value: totals.remaining, icon: Gauge, color: totals.remaining >= 0 ? "text-emerald-200" : "text-orange-200" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-3xl border border-white/15 bg-transparent p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-300/35">
                <div className="flex items-center justify-between gap-2 text-xs text-white/45">
                  {item.label}
                  <Icon size={19} className={item.color} />
                </div>
                <p className="mt-5 break-all text-2xl font-black">{money(item.value)}</p>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" style={{ width: `${Math.min(100, totals.budgetValue > 0 ? Math.max(0, item.value) / totals.budgetValue * 100 : 0)}%` }} />
                </div>
              </div>
            );
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
          {/* Expense list */}
          <div className="rounded-3xl border border-violet-300/20 bg-[#100d25]/70 p-5 backdrop-blur-xl sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-violet-200">
                  <Receipt size={17} />
                  <span className="text-[10px] font-bold tracking-[.2em]">EXPENSE REGISTER</span>
                </div>
                <h2 className="mt-2 text-2xl font-black">Your expenses</h2>
              </div>
              <button
                onClick={() => setShowForm(!showForm)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-blue-300 px-4 py-3 text-xs font-black text-[#100d25] transition hover:brightness-110"
              >
                <Plus size={16} /> Add Expense
              </button>
            </div>

            {showForm && (
              <div className="mb-6 rounded-2xl border border-violet-300/25 bg-violet-300/[0.05] p-4">
                <h3 className="mb-4 font-bold text-violet-100">New expense entry</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs text-white/55">
                    Expense name
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Internet bill" className={`${inputClass} mt-2`} />
                  </label>
                  <label className="text-xs text-white/55">
                    Amount (₹)
                    <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" className={`${inputClass} mt-2`} />
                  </label>
                  <label className="text-xs text-white/55">
                    Category
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className={`${inputClass} mt-2`}>
                      {categories.map((item) => <option key={item} value={item} className="bg-[#100d25]">{item}</option>)}
                    </select>
                  </label>
                  <label className="text-xs text-white/55">
                    Expense type
                    <select value={type} onChange={(e) => setType(e.target.value as Expense["type"])} className={`${inputClass} mt-2`}>
                      <option className="bg-[#100d25]">Fixed</option>
                      <option className="bg-[#100d25]">Variable</option>
                      <option className="bg-[#100d25]">One-time</option>
                    </select>
                  </label>
                </div>
                <div className="mt-4 flex gap-2">
                  <button onClick={addExpense} className="rounded-xl bg-violet-300 px-5 py-3 text-xs font-black text-[#100d25]">Add to register</button>
                  <button onClick={() => setShowForm(false)} className="rounded-xl border border-white/15 px-5 py-3 text-xs text-white/60">Cancel</button>
                </div>
              </div>
            )}

            <div className="mb-3 grid grid-cols-[1fr_auto] text-[10px] font-bold tracking-wider text-white/35">
              <span>EXPENSE / CATEGORY</span>
              <span>MONTHLY COST</span>
            </div>

            <div className="max-h-[440px] space-y-2 overflow-y-auto pr-1">
              {expenses.map((item) => {
                const Icon = categoryIcons[item.category] || Receipt;
                return (
                  <div key={item.id} className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3 transition hover:border-violet-300/25 hover:bg-violet-300/[0.04]">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-violet-300/20 bg-violet-300/[0.07] text-violet-200">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">{item.name}</p>
                        <p className="mt-1 truncate text-[10px] text-white/35">{item.category} · {item.type}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-sm font-black">{money(item.amount)}</span>
                      <button onClick={() => removeExpense(item.id)} title="Remove expense" className="rounded-lg p-2 text-white/20 opacity-60 transition hover:bg-red-400/10 hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
              {expenses.length === 0 && (
                <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center text-sm text-white/35">
                  No expenses added. Start by adding your first expense.
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <span className="text-xs text-white/45">{expenses.length} expense entries</span>
              <span className="text-lg font-black text-violet-200">{money(totals.monthly)} / month</span>
            </div>
          </div>

          {/* Expense analytics */}
          <div className="space-y-5">
            <div className="rounded-3xl border border-blue-300/20 bg-[#100d25]/70 p-5 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-blue-200">
                    <PieChart size={17} />
                    <span className="text-[10px] font-bold tracking-[.2em]">EXPENSE DISTRIBUTION</span>
                  </div>
                  <h2 className="mt-2 text-xl font-black">Category breakdown</h2>
                </div>
                <span className="rounded-full border border-blue-300/20 px-3 py-2 text-[10px] text-blue-100/60">LIVE</span>
              </div>

              <div className="my-7 flex flex-wrap items-center justify-center gap-7">
                <div className="relative h-52 w-52 shrink-0">
                  <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90 overflow-visible">
                    <circle cx="90" cy="90" r="76" fill="none" stroke="#ffffff" strokeOpacity=".07" strokeWidth="17" />
                    {segments.map((segment) => (
                      <circle
                        key={segment.name}
                        cx="90"
                        cy="90"
                        r="76"
                        fill="none"
                        stroke={segment.color}
                        strokeWidth="17"
                        strokeDasharray={`${segment.length} ${circumference - segment.length}`}
                        strokeDashoffset={-segment.offset}
                        strokeLinecap="butt"
                        className="transition-all duration-700"
                      />
                    ))}
                    <circle cx="90" cy="90" r="62" fill="#100d25" />
                    <circle cx="90" cy="90" r="48" fill="none" stroke="#a78bfa" strokeOpacity=".3" strokeDasharray="3 6" strokeWidth="1.5" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10px] text-white/40">MONTHLY TOTAL</span>
                    <b className="mt-2 text-xl font-black">{compact(totals.monthly)}</b>
                    <span className="mt-1 text-[9px] text-violet-200">100% Expenses</span>
                  </div>
                </div>

                <div className="min-w-[130px] flex-1 space-y-3">
                  {segments.slice(0, 5).map((segment) => (
                    <div key={segment.name}>
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="flex min-w-0 items-center gap-2 text-white/55">
                          <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: segment.color }} />
                          <span className="truncate">{segment.name}</span>
                        </span>
                        <b>{totals.monthly > 0 ? (segment.amount / totals.monthly * 100).toFixed(0) : 0}%</b>
                      </div>
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${totals.monthly > 0 ? segment.amount / totals.monthly * 100 : 0}%`, background: segment.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {totals.grouped.length > 5 && (
                <p className="text-center text-[10px] text-white/35">Additional categories are included in the total.</p>
              )}
            </div>

            {/* Budget control */}
            <div className="rounded-3xl border border-violet-300/20 bg-[#100d25]/70 p-5 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-violet-200">
                  <Gauge size={18} />
                  <span className="text-[10px] font-bold tracking-[.2em]">BUDGET CONTROL</span>
                </div>
                <Activity size={19} className="text-violet-300" />
              </div>
              <label className="mt-5 block text-xs text-white/55">
                Monthly expense budget (₹)
                <input type="number" min="0" value={budget} onChange={(e) => setBudget(e.target.value)} className={`${inputClass} mt-2`} />
              </label>

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] text-white/40">Budget utilization</p>
                  <p className="mt-1 text-3xl font-black">{totals.utilization.toFixed(1)}%</p>
                </div>
                <span className={`rounded-full px-3 py-2 text-[10px] font-bold ${totals.utilization > 100 ? "bg-red-400/10 text-red-300" : totals.utilization >= 85 ? "bg-orange-300/10 text-orange-200" : "bg-emerald-300/10 text-emerald-200"}`}>
                  {totals.utilization > 100 ? "Over budget" : totals.utilization >= 85 ? "Near limit" : "Within budget"}
                </span>
              </div>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${totals.utilization > 100 ? "bg-red-400" : totals.utilization >= 85 ? "bg-orange-300" : "bg-gradient-to-r from-violet-400 to-blue-300"}`}
                  style={{ width: `${Math.min(100, Math.max(0, totals.utilization))}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between text-[10px] text-white/40">
                <span>Spent: {money(totals.monthly)}</span>
                <span>Budget: {money(totals.budgetValue)}</span>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 p-4">
                <p className="text-[10px] text-white/40">Remaining budget</p>
                <p className={`mt-2 text-2xl font-black ${totals.remaining >= 0 ? "text-emerald-200" : "text-red-300"}`}>
                  {money(totals.remaining)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Forecast */}
        <section className="mt-6 rounded-3xl border border-cyan-300/20 bg-[#100d25]/70 p-5 backdrop-blur-xl sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-200">
                <BarChart3 size={18} />
                <span className="text-[10px] font-bold tracking-[.2em]">EXPENSE FORECAST</span>
              </div>
              <h2 className="mt-2 text-2xl font-black">Plan your spending horizon</h2>
            </div>
            <div className="flex rounded-full border border-white/10 p-1">
              {(["monthly", "quarterly", "yearly"] as const).map((item) => (
                <button key={item} onClick={() => setPeriod(item)} className={`rounded-full px-3 py-2 text-[10px] font-bold capitalize transition ${period === item ? "bg-cyan-300 text-[#080617]" : "text-white/45 hover:text-white"}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Monthly Expenses", value: totals.monthly },
              { label: "Quarterly Expenses", value: totals.monthly * 3 },
              { label: "Annual Expenses", value: totals.monthly * 12 },
            ].map((item, index) => (
              <div key={item.label} className="rounded-2xl border border-white/10 p-5">
                <p className="text-xs text-white/45">{item.label}</p>
                <p className="mt-4 break-all text-2xl font-black">{money(item.value)}</p>
                <div className="mt-4 flex h-12 items-end gap-1">
                  {Array.from({ length: 12 }).map((_, bar) => (
                    <div key={bar} className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-500/30 to-cyan-300/80 transition-all" style={{ height: `${25 + ((bar * 17 + index * 23) % 70)}%` }} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[10px] text-white/35">
            Forecast assumes the current monthly expense pattern remains unchanged.
          </p>
        </section>

        {/* Insights */}
        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-violet-300/20 bg-violet-300/[0.04] p-5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Lightbulb size={20} className="text-yellow-200" />
              <h3 className="font-black">Expense Insights</h3>
            </div>
            <div className="mt-5 space-y-3 text-xs leading-5 text-white/60">
              <p className="flex gap-2"><CheckCircle2 size={15} className="shrink-0 text-violet-200" /> {totals.fixed > totals.variable ? "Fixed costs make up the larger share of your expenses." : "Variable costs make up the larger share of your expenses."}</p>
              <p className="flex gap-2"><CheckCircle2 size={15} className="shrink-0 text-violet-200" /> {totals.utilization > 100 ? "Your spending is above your monthly budget. Review optional expenses." : "Your current spending is within your entered budget."}</p>
              <p className="flex gap-2"><CheckCircle2 size={15} className="shrink-0 text-violet-200" /> {totals.grouped[0] ? `${totals.grouped[0].name} is your largest expense category.` : "Add expenses to see your largest spending category."}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-300/20 bg-blue-300/[0.04] p-5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Zap size={20} className="text-cyan-200" />
              <h3 className="font-black">Quick Actions</h3>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={exportCSV} className="flex items-center justify-center gap-2 rounded-xl border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-3 text-xs font-bold text-cyan-100 transition hover:bg-cyan-300/15">
                <Download size={15} /> Export CSV
              </button>
              <button onClick={reset} className="flex items-center justify-center gap-2 rounded-xl border border-violet-300/20 bg-violet-300/[0.07] px-3 py-3 text-xs font-bold text-violet-100 transition hover:bg-violet-300/15">
                <RefreshCw size={15} /> Reset Data
              </button>
            </div>
            {message && <p className="mt-4 text-center text-[10px] text-emerald-200/80">{message}</p>}
          </div>
        </section>

        <footer className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7">
          <span className="text-[10px] tracking-[.2em] text-white/35">RUPEEWISE / EXPENSE CONTROL CENTER</span>
          <Link to="/calculators/business-loan-emi-calculator" className="inline-flex items-center gap-2 rounded-xl border border-violet-300/25 px-5 py-3 text-xs font-bold text-violet-100 transition hover:bg-violet-300/10">
            Next Tool: Business Loan EMI <ArrowRight size={15} />
          </Link>
        </footer>

        <p className="pb-5 text-center text-[10px] leading-5 text-white/30">
          Expense estimates are based on the entries you provide. This tool does not
          automatically determine GST eligibility, tax deductions or statutory accounting treatment.
        </p>
      </div>
    </main>
  );
}

