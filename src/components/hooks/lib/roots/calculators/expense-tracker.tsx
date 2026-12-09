
import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Wallet,
  Plus,
  Search,
  Trash2,
  Pencil,
  X,
  ShoppingBasket,
  Car,
  House,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Lightbulb,
  CircleDollarSign,
  TrendingDown,
  CalendarDays,
  IndianRupee,
  Receipt,
  Sparkles,
  RotateCcw,
} from "lucide-react";

export const Route = createFileRoute("/calculators/expense-tracker")({
  component: ExpenseTracker,
});

const categories = [
  { name: "Food", icon: ShoppingBasket, color: "#f59e0b" },
  { name: "Transport", icon: Car, color: "#38bdf8" },
  { name: "Housing", icon: House, color: "#34d399" },
  { name: "Health", icon: HeartPulse, color: "#fb7185" },
  { name: "Education", icon: GraduationCap, color: "#a78bfa" },
  { name: "Shopping", icon: ShoppingBag, color: "#f472b6" },
  { name: "Bills", icon: Lightbulb, color: "#22d3ee" },
  { name: "Other", icon: CircleDollarSign, color: "#fb923c" },
];

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  note: string;
};

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const initialForm = {
  title: "",
  amount: "",
  category: "Food",
  date: today(),
  note: "",
};

function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [month, setMonth] = useState(today().slice(0, 7));
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rupeewise-expense-tracker");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setExpenses(parsed);
      }
    } catch {
      console.error("Could not load saved expenses.");
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "rupeewise-expense-tracker",
        JSON.stringify(expenses)
      );
    }
  }, [expenses, loaded]);

  const monthExpenses = useMemo(
    () => expenses.filter((item) => item.date.startsWith(month)),
    [expenses, month]
  );

  const total = monthExpenses.reduce((sum, item) => sum + item.amount, 0);

  const filteredExpenses = useMemo(
    () =>
      [...monthExpenses]
        .filter((item) => filter === "All" || item.category === filter)
        .filter((item) =>
          `${item.title} ${item.category} ${item.note}`
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .sort((a, b) => b.date.localeCompare(a.date)),
    [monthExpenses, filter, search]
  );

  const categoryTotals = categories.map((category) => ({
    ...category,
    total: monthExpenses
      .filter((item) => item.category === category.name)
      .reduce((sum, item) => sum + item.amount, 0),
  }));

  const largestCategory = [...categoryTotals].sort(
    (a, b) => b.total - a.total
  )[0];

  const saveExpense = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const amount = Number(form.amount);
    if (!form.title.trim() || !Number.isFinite(amount) || amount <= 0) return;

    if (editingId) {
      setExpenses((current) =>
        current.map((item) =>
          item.id === editingId
            ? { ...item, ...form, title: form.title.trim(), amount }
            : item
        )
      );
    } else {
      setExpenses((current) => [
        ...current,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          ...form,
          title: form.title.trim(),
          amount,
        },
      ]);
    }

    setForm({ ...initialForm, date: today() });
    setEditingId(null);
    setShowForm(false);
  };

  const editExpense = (item: Expense) => {
    setForm({
      title: item.title,
      amount: String(item.amount),
      category: item.category,
      date: item.date,
      note: item.note,
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const deleteExpense = (id: string) => {
    setExpenses((current) => current.filter((item) => item.id !== id));
  };

  const resetForm = () => {
    setForm({ ...initialForm, date: today() });
    setEditingId(null);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <style>{`
        @keyframes expense-wave {
          0%,100% { transform:scaleY(.3); opacity:.2; }
          50% { transform:scaleY(1); opacity:.7; }
        }
        @keyframes expense-glow {
          0%,100% { transform:translate(0,0); opacity:.12; }
          50% { transform:translate(35px,-25px); opacity:.28; }
        }
        @keyframes expense-line {
          from { transform:translateX(-100%); }
          to { transform:translateX(100%); }
        }
        .expense-bar {
          transform-origin:bottom;
          animation:expense-wave 3s ease-in-out infinite;
        }
        .expense-glow { animation:expense-glow 9s ease-in-out infinite; }
        .expense-line { animation:expense-line 10s linear infinite; }
        @media(prefers-reduced-motion:reduce) {
          .expense-bar,.expense-glow,.expense-line { animation:none!important; }
        }
      `}</style>

      {/* Animated financial background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="expense-glow absolute -left-40 top-32 size-[420px] rounded-full bg-emerald-400/10 blur-[110px]" />
        <div className="expense-glow absolute -right-40 top-[45%] size-[420px] rounded-full bg-cyan-400/10 blur-[110px]" />

        <div className="absolute inset-0 flex items-end justify-around gap-1 px-2 opacity-30">
          {[
            25, 48, 34, 65, 42, 78, 52, 88, 45, 70, 32, 92, 58, 75, 38, 82,
            46, 68, 30, 95, 54, 73, 41, 86, 35, 62, 48, 90, 56, 76,
          ].map((height, index) => (
            <div
              key={index}
              className="expense-bar w-full max-w-8 rounded-t-full"
              style={{
                height: `${height}%`,
                animationDelay: `${(index % 12) * -0.24}s`,
                animationDuration: `${2.5 + (index % 5) * 0.35}s`,
                background:
                  index % 2 === 0
                    ? "linear-gradient(to top,transparent,rgba(52,211,153,.5))"
                    : "linear-gradient(to top,transparent,rgba(34,211,238,.45))",
              }}
            />
          ))}
        </div>

        <div className="expense-line absolute left-0 top-[30%] h-px w-full bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
        <div className="expense-line absolute left-0 top-[70%] h-px w-full bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">
        <Link
          to="/calculators/budget-expenses"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-emerald-400"
        >
          <ArrowLeft size={17} />
          Back to Budget Studio
        </Link>

        <section className="relative mt-10 overflow-hidden rounded-3xl border border-cyan-400/25 p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-8 -top-8 text-cyan-400/10">
            <Receipt size={190} />
          </div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Sparkles size={15} />
              Budget Studio · Tool 02
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Expense <span className="text-cyan-400">Tracker.</span>
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              Every transaction tells a story. Track your daily spending,
              discover your habits and take control of your money.
            </p>

            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 px-5 py-3 font-semibold text-emerald-400 transition hover:border-emerald-400 hover:bg-emerald-400/10"
            >
              <Plus size={19} />
              Add New Expense
            </button>
          </div>
        </section>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <Summary
            label="This Month"
            value={formatINR(total)}
            icon={Wallet}
            color="text-emerald-400"
          />
          <Summary
            label="Transactions"
            value={String(monthExpenses.length)}
            icon={Receipt}
            color="text-cyan-400"
          />
          <Summary
            label="Top Spending"
            value={largestCategory.total ? largestCategory.name : "None yet"}
            icon={TrendingDown}
            color="text-orange-400"
          />
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <section className="rounded-2xl border border-border p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-cyan-400">YOUR MONEY ACTIVITY</p>
                <h2 className="mt-2 text-2xl font-bold">Transactions</h2>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
                <CalendarDays size={16} className="text-cyan-400" />
                <input
                  type="month"
                  value={month}
                  onChange={(event) => setMonth(event.target.value)}
                  className="w-36 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-border px-3 py-3">
                <Search size={17} className="shrink-0 text-muted-foreground" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search expenses..."
                  className="w-full min-w-0 bg-transparent text-sm outline-none"
                />
              </div>
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="rounded-xl border border-border bg-transparent px-3 py-3 text-sm outline-none"
              >
                <option value="All">All categories</option>
                {categories.map((category) => (
                  <option key={category.name} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 space-y-3">
              {filteredExpenses.length === 0 ? (
                <div className="py-14 text-center">
                  <Receipt size={38} className="mx-auto text-muted-foreground/50" />
                  <p className="mt-4 font-semibold">No expenses found</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Add a transaction or change your filters.
                  </p>
                </div>
              ) : (
                filteredExpenses.map((item) => {
                  const category = categories.find(
                    (entry) => entry.name === item.category
                  );
                  const Icon = category?.icon ?? CircleDollarSign;

                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center gap-3 rounded-xl border border-border p-4 transition hover:border-cyan-400/30 sm:flex-nowrap"
                    >
                      <div
                        className="grid size-11 shrink-0 place-items-center rounded-xl border"
                        style={{
                          color: category?.color,
                          borderColor: `${category?.color}55`,
                        }}
                      >
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{item.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.category} · {item.date}
                          {item.note ? ` · ${item.note}` : ""}
                        </p>
                      </div>

                      <p className="font-bold text-rose-400">
                        -{formatINR(item.amount)}
                      </p>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => editExpense(item)}
                          aria-label="Edit expense"
                          className="rounded-lg p-2 text-muted-foreground transition hover:bg-cyan-400/10 hover:text-cyan-400"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => deleteExpense(item.id)}
                          aria-label="Delete expense"
                          className="rounded-lg p-2 text-muted-foreground transition hover:bg-rose-400/10 hover:text-rose-400"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-emerald-400/25 p-6">
              <p className="text-sm font-semibold text-emerald-400">SPENDING BREAKDOWN</p>
              <h2 className="mt-2 text-2xl font-bold">Where money goes</h2>

              <div className="mt-7 space-y-5">
                {categoryTotals
                  .filter((category) => category.total > 0)
                  .sort((a, b) => b.total - a.total)
                  .map((category) => {
                    const percentage = total > 0
                      ? (category.total / total) * 100
                      : 0;
                    const Icon = category.icon;

                    return (
                      <div key={category.name}>
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="flex items-center gap-2">
                            <Icon size={16} style={{ color: category.color }} />
                            {category.name}
                          </span>
                          <span className="font-semibold">
                            {formatINR(category.total)}
                          </span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full border border-border">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${percentage}%`,
                              backgroundColor: category.color,
                            }}
                          />
                        </div>
                        <p className="mt-1 text-right text-xs text-muted-foreground">
                          {percentage.toFixed(1)}%
                        </p>
                      </div>
                    );
                  })}

                {total === 0 && (
                  <p className="py-8 text-center text-sm text-muted-foreground">
                    Your category breakdown will appear here.
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-cyan-400/25 p-6">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl border border-cyan-400/30 text-cyan-400">
                  <TrendingDown size={20} />
                </div>
                <h3 className="font-bold">Smart spending insight</h3>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {total === 0
                  ? "Start adding your daily expenses. Your spending insights will appear here."
                  : `You have recorded ${monthExpenses.length} transactions this month. Your highest spending category is ${largestCategory.name}, with ${formatINR(largestCategory.total)} spent.`}
              </p>
            </section>

            <section className="rounded-2xl border border-border p-6">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-amber-400" />
                <h3 className="font-bold">Money tip</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Small daily expenses can add up. Record every transaction,
                even the little ones, to get a clearer picture of your habits.
              </p>
            </section>
          </aside>
        </div>

        <div className="mt-10 rounded-2xl border border-border p-6">
          <p className="text-sm leading-6 text-muted-foreground">
            Your transactions are saved in this browser using local storage.
            Clearing browser data or switching devices may remove or hide this
            locally saved information.
          </p>
        </div>
      </div>

      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowForm(false);
              resetForm();
            }
          }}
        >
          <div className="absolute inset-0 bg-black/65" />

          <form
            onSubmit={saveExpense}
            className="relative my-auto w-full max-w-lg rounded-2xl border border-emerald-400/40 p-6 shadow-2xl"
            style={{
              background: "var(--background)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-emerald-400">
                  TRANSACTION DETAILS
                </p>
                <h2 className="mt-1 text-2xl font-bold">
                  {editingId ? "Edit Expense" : "Add Expense"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Expense name
                </label>
                <input
                  required
                  maxLength={70}
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="e.g. Grocery shopping"
                  className="w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Amount
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 focus-within:border-emerald-400">
                  <IndianRupee size={18} className="text-emerald-400" />
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.amount}
                    onChange={(event) =>
                      setForm({ ...form, amount: event.target.value })
                    }
                    placeholder="Enter amount"
                    className="w-full bg-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-emerald-400"
                >
                  {categories.map((category) => (
                    <option key={category.name} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Date
                </label>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(event) =>
                    setForm({ ...form, date: event.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Note (optional)
                </label>
                <input
                  maxLength={120}
                  value={form.note}
                  onChange={(event) =>
                    setForm({ ...form, note: event.target.value })
                  }
                  placeholder="Add a short note"
                  className="w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold transition hover:border-muted-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 rounded-xl border border-emerald-400/50 px-4 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400/10"
              >
                {editingId ? "Save Changes" : "Add Expense"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

function Summary({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  icon: typeof Wallet;
  color: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border p-6">
      <div className="pointer-events-none absolute -right-5 -top-5 opacity-10">
        <Icon size={90} />
      </div>
      <div className="relative">
        <div className={`mb-5 grid size-11 place-items-center rounded-xl border border-current/25 ${color}`}>
          <Icon size={21} />
        </div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className={`mt-2 break-words text-2xl font-bold ${color}`}>
          {value}
        </p>
      </div>
    </div>
  );
}
