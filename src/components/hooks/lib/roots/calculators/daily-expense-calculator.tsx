
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Banknote,
  CalendarDays,
  ChartNoAxesCombined,
  Coffee,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  Wallet,
  Utensils,
  Car,
  Home,
  HeartPulse,
  GraduationCap,
  CircleDollarSign,
  Activity,
  X,
} from "lucide-react";

export const Route = createFileRoute("/calculators/daily-expense-calculator")({
  component: DailyExpenseCalculator,
});

type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string;
};

const categories = [
  { name: "Food", icon: Utensils },
  { name: "Travel", icon: Car },
  { name: "Shopping", icon: ShoppingBag },
  { name: "Bills", icon: Home },
  { name: "Health", icon: HeartPulse },
  { name: "Education", icon: GraduationCap },
  { name: "Other", icon: CircleDollarSign },
];

const initialExpenses: Expense[] = [
  { id: 1, title: "Lunch", amount: 180, category: "Food", date: new Date().toISOString().slice(0, 10) },
  { id: 2, title: "Cab ride", amount: 120, category: "Travel", date: new Date().toISOString().slice(0, 10) },
  { id: 3, title: "Coffee", amount: 90, category: "Food", date: new Date().toISOString().slice(0, 10) },
  { id: 4, title: "Groceries", amount: 650, category: "Shopping", date: new Date().toISOString().slice(0, 10) },
];

function DailyExpenseCalculator() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [budget, setBudget] = useState(15000);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("100");
  const [category, setCategory] = useState("Food");
  const [period, setPeriod] = useState("Today");

  const today = new Date().toISOString().slice(0, 10);
  const month = today.slice(0, 7);

  const totals = useMemo(() => {
    const todayTotal = expenses
      .filter((item) => item.date === today)
      .reduce((sum, item) => sum + item.amount, 0);

    const monthTotal = expenses
      .filter((item) => item.date.startsWith(month))
      .reduce((sum, item) => sum + item.amount, 0);

    const allTotal = expenses.reduce((sum, item) => sum + item.amount, 0);
    const remaining = budget - monthTotal;

    return {
      today: todayTotal,
      month: monthTotal,
      all: allTotal,
      remaining,
      percentage: budget > 0 ? Math.min((monthTotal / budget) * 100, 100) : 0,
    };
  }, [expenses, today, month, budget]);

  const filteredExpenses = useMemo(() => {
    if (period === "Today") return expenses.filter((item) => item.date === today);
    if (period === "This month") return expenses.filter((item) => item.date.startsWith(month));
    return expenses;
  }, [expenses, period, today, month]);

  const categoryTotals = useMemo(
    () =>
      categories.map((item) => ({
        ...item,
        total: expenses
          .filter((expense) => expense.category === item.name && expense.date.startsWith(month))
          .reduce((sum, expense) => sum + expense.amount, 0),
      })),
    [expenses, month],
  );

  const maxCategory = Math.max(...categoryTotals.map((item) => item.total), 1);

  const money = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const addExpense = () => {
    const parsedAmount = Number(amount);
    if (!title.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) return;

    setExpenses((previous) => [
      {
        id: Date.now(),
        title: title.trim(),
        amount: parsedAmount,
        category,
        date: today,
      },
      ...previous,
    ]);
    setTitle("");
    setAmount("100");
    setShowForm(false);
  };

  const removeExpense = (id: number) => {
    setExpenses((previous) => previous.filter((item) => item.id !== id));
  };

  const resetExpenses = () => {
    setExpenses([]);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#111214] text-[#ededee]">
      <style>{`
        @keyframes silverFloat {
          0%,100% { transform:translate3d(0,0,0); }
          50% { transform:translate3d(0,-13px,0); }
        }
        @keyframes orbitSpin {
          from { transform:rotate(0deg); }
          to { transform:rotate(360deg); }
        }
        @keyframes orbitReverse {
          from { transform:rotate(360deg); }
          to { transform:rotate(0deg); }
        }
        @keyframes barRise {
          from { transform:scaleY(.08); opacity:.2; }
          to { transform:scaleY(1); opacity:1; }
        }
        @keyframes silverPulse {
          0%,100% { opacity:.35; }
          50% { opacity:.9; }
        }
        @keyframes scanLine {
          0% { transform:translateY(-100%); }
          100% { transform:translateY(300%); }
        }
        @keyframes particleDrift {
          0% { transform:translate(0,0); opacity:0; }
          20% { opacity:.8; }
          100% { transform:translate(35px,-65px); opacity:0; }
        }
        .silver-float { animation:silverFloat 5s ease-in-out infinite; }
        .orbit-spin { animation:orbitSpin 24s linear infinite; }
        .orbit-reverse { animation:orbitReverse 18s linear infinite; }
        .silver-pulse { animation:silverPulse 2.8s ease-in-out infinite; }
        .scan-line { animation:scanLine 5s linear infinite; }
        .silver-glass {
          background:linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.018));
          border:1px solid rgba(255,255,255,.11);
          backdrop-filter:blur(20px);
        }
        .metal-text {
          background:linear-gradient(110deg,#fff 5%,#aeb2ba 45%,#f5f5f6 70%,#777d87 100%);
          -webkit-background-clip:text;
          background-clip:text;
          color:transparent;
        }
        .expense-bar { transform-origin:bottom; animation:barRise .8s cubic-bezier(.2,.8,.2,1) both; }
        input,select { color-scheme:dark; }
      `}</style>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <Link
          to="/calculators/everyday-calculators"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={17} /> Everyday calculators
        </Link>

        <section className="relative mb-7 overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#292b30] via-[#1b1d21] to-[#111214] p-6 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-28 h-96 w-96 rounded-full bg-gray-300/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-slate-400/10 blur-[100px]" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[.24em] text-gray-300">
                <span className="h-2 w-2 rounded-full bg-gray-200 silver-pulse" />
                Personal finance workspace
              </div>
              <h1 className="max-w-xl text-4xl font-black tracking-tight md:text-6xl">
                Daily Expense <span className="metal-text">Tracker.</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 md:text-base">
                Every rupee tells a story. Track your spending, understand your
                habits and take control of your monthly budget.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                  <p className="text-xs text-gray-500">Today's spending</p>
                  <p className="mt-1 text-xl font-bold">{money(totals.today)}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                  <p className="text-xs text-gray-500">Monthly spending</p>
                  <p className="mt-1 text-xl font-bold">{money(totals.month)}</p>
                </div>
              </div>
            </div>

            <div className="relative flex min-h-[285px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#101114]/80">
              <div className="absolute inset-0 opacity-40">
                <div className="scan-line absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
              </div>
              <div className="absolute left-5 top-5 text-[10px] font-bold tracking-[.25em] text-gray-500">
                SPENDING ECOSYSTEM / LIVE
              </div>

              <div className="relative flex h-56 w-56 items-center justify-center">
                <div className="orbit-spin absolute inset-0 rounded-full border border-dashed border-gray-500/40">
                  <span className="absolute -left-1 top-1/2 h-3 w-3 rounded-full bg-gray-200 shadow-[0_0_16px_#fff]" />
                </div>
                <div className="orbit-reverse absolute inset-5 rounded-full border border-gray-400/20">
                  <span className="absolute right-3 top-5 h-2 w-2 rounded-full bg-gray-400 shadow-[0_0_12px_#aaa]" />
                </div>
                <div className="absolute inset-10 rounded-full border border-white/10 bg-gradient-to-br from-[#42454c]/70 to-[#16181c] shadow-[0_0_70px_rgba(220,225,235,.12)]" />
                <div className="silver-float relative z-10 text-center">
                  <Wallet className="mx-auto mb-2 text-gray-200" size={35} strokeWidth={1.3} />
                  <p className="text-[10px] font-bold tracking-[.25em] text-gray-500">YOUR MONEY</p>
                  <p className="mt-1 text-2xl font-black metal-text">IN MOTION</p>
                </div>
                <div className="absolute left-0 top-12 rounded-xl border border-white/10 bg-[#25272c] p-2.5 text-gray-200 shadow-xl">
                  <Coffee size={17} />
                </div>
                <div className="absolute bottom-7 right-0 rounded-xl border border-white/10 bg-[#25272c] p-2.5 text-gray-200 shadow-xl">
                  <ShoppingBag size={17} />
                </div>
                <div className="absolute right-1 top-8 rounded-xl border border-white/10 bg-[#25272c] p-2.5 text-gray-200 shadow-xl">
                  <Banknote size={17} />
                </div>
              </div>

              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] tracking-widest text-gray-600">
                <span>TRACK</span><span>ANALYSE</span><span>CONTROL</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="silver-glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs text-gray-400">Today's expenses</span>
              <CalendarDays size={18} className="text-gray-300" />
            </div>
            <p className="text-2xl font-black">{money(totals.today)}</p>
            <p className="mt-2 text-xs text-gray-500">Recorded for today</p>
          </div>
          <div className="silver-glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs text-gray-400">Monthly expenses</span>
              <ChartNoAxesCombined size={18} className="text-gray-300" />
            </div>
            <p className="text-2xl font-black">{money(totals.month)}</p>
            <p className="mt-2 text-xs text-gray-500">Current calendar month</p>
          </div>
          <div className="silver-glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs text-gray-400">Budget remaining</span>
              <Wallet size={18} className="text-gray-300" />
            </div>
            <p className={`text-2xl font-black ${totals.remaining < 0 ? "text-red-300" : "text-gray-100"}`}>
              {money(totals.remaining)}
            </p>
            <p className="mt-2 text-xs text-gray-500">Against monthly budget</p>
          </div>
          <div className="silver-glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs text-gray-400">Total transactions</span>
              <Activity size={18} className="text-gray-300" />
            </div>
            <p className="text-2xl font-black">{expenses.length}</p>
            <p className="mt-2 text-xs text-gray-500">All recorded entries</p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <section className="silver-glass rounded-3xl p-6 md:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.22em] text-gray-500">Expense management</p>
                <h2 className="mt-2 text-2xl font-bold">Your transactions</h2>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm font-bold text-[#17181b] transition hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,.18)]"
              >
                <Plus size={17} /> Add expense
              </button>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {["Today", "This month", "All"].map((item) => (
                <button
                  key={item}
                  onClick={() => setPeriod(item)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${period === item ? "bg-gray-200 text-black" : "border border-white/10 text-gray-400 hover:border-white/30"}`}
                >
                  {item}
                </button>
              ))}
            </div>

            {showForm && (
              <div className="mb-6 rounded-2xl border border-white/15 bg-black/30 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold">Add a transaction</h3>
                  <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white"><X size={19} /></button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Expense name"
                    className="min-w-0 rounded-xl border border-white/10 bg-white/[.05] px-4 py-3 text-sm outline-none focus:border-gray-400"
                  />
                  <input
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount in ₹"
                    className="min-w-0 rounded-xl border border-white/10 bg-white/[.05] px-4 py-3 text-sm outline-none focus:border-gray-400"
                  />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded-xl border border-white/10 bg-[#202126] px-4 py-3 text-sm outline-none focus:border-gray-400 sm:col-span-2"
                  >
                    {categories.map((item) => <option key={item.name}>{item.name}</option>)}
                  </select>
                </div>
                <button
                  onClick={addExpense}
                  disabled={!title.trim() || Number(amount) <= 0}
                  className="mt-4 w-full rounded-xl bg-gray-100 py-3 text-sm font-bold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Save expense
                </button>
              </div>
            )}

            <div className="space-y-2">
              {filteredExpenses.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center">
                  <Wallet className="mx-auto mb-3 text-gray-500" size={30} />
                  <p className="font-semibold text-gray-300">No expenses found</p>
                  <p className="mt-1 text-xs text-gray-500">Add a transaction to start tracking</p>
                </div>
              ) : (
                filteredExpenses.map((item) => {
                  const Icon = categories.find((cat) => cat.name === item.category)?.icon ?? CircleDollarSign;
                  return (
                    <div key={item.id} className="group flex items-center gap-3 rounded-2xl border border-white/[.06] bg-white/[.025] p-4 transition hover:border-white/20 hover:bg-white/[.05]">
                      <div className="rounded-xl border border-white/10 bg-white/[.06] p-3 text-gray-200">
                        <Icon size={19} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{item.title}</p>
                        <p className="mt-1 text-xs text-gray-500">{item.category} · {item.date}</p>
                      </div>
                      <p className="whitespace-nowrap text-sm font-bold">{money(item.amount)}</p>
                      <button
                        onClick={() => removeExpense(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="ml-1 rounded-lg p-2 text-gray-600 opacity-100 transition hover:bg-red-400/10 hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <div className="space-y-6">
            <section className="silver-glass rounded-3xl p-6 md:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.22em] text-gray-500">Monthly limit</p>
                  <h2 className="mt-2 text-2xl font-bold">Budget control</h2>
                </div>
                <Wallet className="text-gray-300" size={22} />
              </div>
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-gray-500">Monthly budget</p>
                  <p className="mt-1 text-3xl font-black">{money(budget)}</p>
                </div>
                <p className="text-sm font-bold text-gray-300">{totals.percentage.toFixed(0)}%</p>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="500"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-gray-200"
              />
              <div className="mt-2 flex justify-between text-[10px] text-gray-500">
                <span>₹1,000</span><span>₹1,00,000</span>
              </div>
              <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${totals.percentage >= 100 ? "bg-red-300" : "bg-gradient-to-r from-gray-500 via-gray-200 to-white"}`}
                  style={{ width: `${totals.percentage}%` }}
                />
              </div>
              <p className="mt-4 text-xs leading-5 text-gray-400">
                {totals.remaining >= 0
                  ? `You have ${money(totals.remaining)} left in your monthly budget.`
                  : `You have exceeded your monthly budget by ${money(Math.abs(totals.remaining))}.`}
              </p>
            </section>

            <section className="silver-glass rounded-3xl p-6 md:p-7">
              <div className="mb-6">
                <p className="text-[10px] font-bold uppercase tracking-[.22em] text-gray-500">Spending distribution</p>
                <h2 className="mt-2 text-2xl font-bold">Category analytics</h2>
              </div>
              <div className="space-y-5">
                {categoryTotals.map((item, index) => {
                  const Icon = item.icon;
                  const percentage = (item.total / maxCategory) * 100;
                  return (
                    <div key={item.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Icon size={15} className="text-gray-400" />
                          {item.name}
                        </div>
                        <span className="text-sm font-semibold">{money(item.total)}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[.07]">
                        <div
                          className="expense-bar h-full rounded-full bg-gradient-to-r from-gray-600 via-gray-300 to-white"
                          style={{ width: `${percentage}%`, animationDelay: `${index * 90}ms` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#36383e] to-[#1b1d22] p-6">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
              <div className="relative flex items-start gap-4">
                <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                  <ChartNoAxesCombined size={22} />
                </div>
                <div>
                  <p className="font-bold">Your money, your control.</p>
                  <p className="mt-2 text-xs leading-6 text-gray-300">
                    Small expenses can add up. Keep recording your spending
                    regularly to understand where your money goes.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
          <p className="text-xs text-gray-600">RupeeWise · Daily Expense Workspace</p>
          <button onClick={resetExpenses} className="inline-flex items-center gap-2 text-xs text-gray-500 transition hover:text-gray-200">
            <RotateCcw size={13} /> Clear all transactions
          </button>
        </div>
      </div>
    </main>
  );
}
