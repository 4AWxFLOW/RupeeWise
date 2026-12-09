
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowDownRight,
  ArrowUpRight,
  Wallet,
  Landmark,
  TrendingUp,
  Building2,
  Car,
  Gem,
  BriefcaseBusiness,
  CreditCard,
  Home,
  GraduationCap,
  Plus,
  Trash2,
  Sparkles,
  ShieldCheck,
  CircleDollarSign,
  ChartNoAxesCombined,
  ChevronRight,
  X,
  Coins,
  PiggyBank,
  Layers3,
} from "lucide-react";

export const Route = createFileRoute("/calculators/net-worth-calculator")({
  component: NetWorthCalculator,
});

type EntryType = "asset" | "liability";

type Entry = {
  id: number;
  name: string;
  category: string;
  amount: number;
  type: EntryType;
};

const assetCategories = [
  { name: "Cash", icon: Wallet },
  { name: "Bank Balance", icon: Landmark },
  { name: "Investments", icon: TrendingUp },
  { name: "Property", icon: Building2 },
  { name: "Vehicles", icon: Car },
  { name: "Gold & Jewellery", icon: Gem },
  { name: "Business", icon: BriefcaseBusiness },
  { name: "Other Assets", icon: Layers3 },
];

const liabilityCategories = [
  { name: "Home Loan", icon: Home },
  { name: "Personal Loan", icon: CreditCard },
  { name: "Education Loan", icon: GraduationCap },
  { name: "Credit Card", icon: CreditCard },
  { name: "Vehicle Loan", icon: Car },
  { name: "Other Liabilities", icon: CircleDollarSign },
];

const initialEntries: Entry[] = [
  { id: 1, name: "Savings Account", category: "Bank Balance", amount: 350000, type: "asset" },
  { id: 2, name: "Mutual Funds", category: "Investments", amount: 275000, type: "asset" },
  { id: 3, name: "Gold Jewellery", category: "Gold & Jewellery", amount: 125000, type: "asset" },
  { id: 4, name: "Cash in Hand", category: "Cash", amount: 25000, type: "asset" },
  { id: 5, name: "Home Loan", category: "Home Loan", amount: 450000, type: "liability" },
  { id: 6, name: "Credit Card Dues", category: "Credit Card", amount: 35000, type: "liability" },
];

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const formatCompact = (value: number) => {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
  return formatINR(value);
};

function NetWorthCalculator() {
  const [entries, setEntries] = useState<Entry[]>(initialEntries);
  const [activeTab, setActiveTab] = useState<EntryType>("asset");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Cash");
  const [amount, setAmount] = useState("");
  const [filter, setFilter] = useState<"all" | EntryType>("all");

  const totals = useMemo(() => {
    const assets = entries
      .filter((entry) => entry.type === "asset")
      .reduce((sum, entry) => sum + entry.amount, 0);

    const liabilities = entries
      .filter((entry) => entry.type === "liability")
      .reduce((sum, entry) => sum + entry.amount, 0);

    return {
      assets,
      liabilities,
      netWorth: assets - liabilities,
    };
  }, [entries]);

  const assetGroups = useMemo(() => {
    return assetCategories
      .map((item) => ({
        ...item,
        amount: entries
          .filter((entry) => entry.type === "asset" && entry.category === item.name)
          .reduce((sum, entry) => sum + entry.amount, 0),
      }))
      .filter((item) => item.amount > 0)
      .sort((a, b) => b.amount - a.amount);
  }, [entries]);

  const liabilityGroups = useMemo(() => {
    return liabilityCategories
      .map((item) => ({
        ...item,
        amount: entries
          .filter((entry) => entry.type === "liability" && entry.category === item.name)
          .reduce((sum, entry) => sum + entry.amount, 0),
      }))
      .filter((item) => item.amount > 0)
      .sort((a, b) => b.amount - a.amount);
  }, [entries]);

  const assetShare =
    totals.assets + totals.liabilities > 0
      ? (totals.assets / (totals.assets + totals.liabilities)) * 100
      : 0;

  const addEntry = () => {
    const parsedAmount = Number(amount);

    if (!name.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return;
    }

    setEntries((current) => [
      ...current,
      {
        id: Date.now(),
        name: name.trim(),
        category,
        amount: parsedAmount,
        type: activeTab,
      },
    ]);

    setName("");
    setAmount("");
    setShowForm(false);
  };

  const removeEntry = (id: number) => {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  };

  const categories =
    activeTab === "asset" ? assetCategories : liabilityCategories;

  const visibleEntries = entries.filter((entry) =>
    filter === "all" ? true : entry.type === filter,
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07130f] text-[#edf5e9]">
      <style>{`
        @keyframes vaultFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-13px); }
        }
        @keyframes vaultSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes vaultPulse {
          0%, 100% { opacity: .25; transform: scale(.94); }
          50% { opacity: .65; transform: scale(1.04); }
        }
        @keyframes vaultReveal {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes vaultShimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .vault-reveal { animation: vaultReveal .7s ease both; }
        .vault-float { animation: vaultFloat 6s ease-in-out infinite; }
        .vault-spin { animation: vaultSpin 35s linear infinite; }
        .vault-pulse { animation: vaultPulse 5s ease-in-out infinite; }
        .vault-shimmer {
          background: linear-gradient(100deg, transparent 20%, rgba(211,183,119,.12) 50%, transparent 80%);
          background-size: 200% 100%;
          animation: vaultShimmer 5s linear infinite;
        }
        .vault-input {
          width: 100%;
          background: transparent;
          border: 1px solid rgba(198,176,119,.22);
          border-radius: 13px;
          padding: 13px 14px;
          color: #edf5e9;
          outline: none;
          transition: border-color .2s;
        }
        .vault-input:focus { border-color: #c8ae72; }
        .vault-input option { background: #10231b; color: #edf5e9; }
        .vault-scroll::-webkit-scrollbar { width: 5px; }
        .vault-scroll::-webkit-scrollbar-thumb { background: #526c56; border-radius: 10px; }
      `}</style>

      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full border border-[#c9ad70]/10 vault-spin" />
        <div className="absolute -right-24 -top-16 h-[390px] w-[390px] rounded-full border border-dashed border-[#c9ad70]/15 vault-spin" style={{ animationDirection: "reverse", animationDuration: "48s" }} />
        <div className="absolute -left-48 top-[38%] h-[480px] w-[480px] rounded-full bg-[#1d6243]/10 blur-[100px] vault-pulse" />
        <div className="absolute right-[12%] top-[35%] h-2 w-2 rounded-full bg-[#d5b979] shadow-[0_0_25px_8px_rgba(213,185,121,.2)] vault-float" />
        <div className="absolute left-[18%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#d5b979] vault-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-[15%] right-[35%] h-1.5 w-1.5 rounded-full bg-[#8ebc91] vault-float" style={{ animationDelay: "2.5s" }} />
        <div className="absolute inset-0 opacity-[.035]" style={{ backgroundImage: "radial-gradient(#d8c99e 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        {/* Navigation */}
        <div className="mb-12 flex items-center justify-between">
          <Link
            to="/calculators/budget-expenses"
            className="group inline-flex items-center gap-2 text-sm text-[#9eaf9e] transition hover:text-[#e1c98f]"
          >
            <ArrowLeft size={16} className="transition group-hover:-translate-x-1" />
            Budget & Expenses
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.25em] text-[#c8b57d]">
            <ShieldCheck size={15} />
            Private Wealth Space
          </div>
        </div>

        {/* Hero */}
        <section className="vault-reveal relative mb-12 grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c9ad70]/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.24em] text-[#c9ad70]">
              <Sparkles size={13} />
              Tool 08 · Wealth Intelligence
            </div>
            <h1 className="max-w-2xl text-5xl font-light leading-[1.08] tracking-[-.055em] sm:text-6xl lg:text-7xl">
              Know your
              <span className="block font-semibold text-[#d8c28c]">true worth.</span>
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#9eafa0] sm:text-base">
              Your wealth is more than what you earn. Bring your assets and
              liabilities together to see your complete financial picture.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setActiveTab("asset");
                  setCategory("Cash");
                  setShowForm(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#d3bd87] px-6 py-3 text-sm font-semibold text-[#102219] transition hover:bg-[#ead7a7] hover:shadow-[0_0_30px_rgba(211,189,135,.2)]"
              >
                <Plus size={16} />
                Add an entry
              </button>
              <a
                href="#breakdown"
                className="inline-flex items-center gap-2 rounded-full border border-[#d3bd87]/25 px-6 py-3 text-sm text-[#d9d6c7] transition hover:border-[#d3bd87]/60"
              >
                Explore breakdown
                <ChevronRight size={15} />
              </a>
            </div>
          </div>

          {/* Decorative wealth vault */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center">
            <div className="absolute inset-[8%] rounded-full border border-[#c9ad70]/15 vault-spin" />
            <div className="absolute inset-[17%] rounded-full border border-dashed border-[#c9ad70]/25 vault-spin" style={{ animationDirection: "reverse", animationDuration: "28s" }} />
            <div className="absolute inset-[27%] rounded-full border border-[#8ebc91]/20" />
            <div className="absolute inset-[34%] rounded-full bg-[#173b2a]/40 blur-2xl" />
            <div className="relative flex h-40 w-40 flex-col items-center justify-center rounded-full border border-[#d2ba80]/35 bg-[#10271b] shadow-[0_0_75px_rgba(166,139,79,.13)] vault-float sm:h-48 sm:w-48">
              <div className="absolute inset-3 rounded-full border border-[#d2ba80]/15" />
              <Gem size={30} strokeWidth={1.1} className="mb-3 text-[#d7c28e]" />
              <span className="text-[9px] uppercase tracking-[.25em] text-[#9bad91]">Your wealth</span>
              <span className="mt-2 text-2xl font-light text-[#e8d5a2]">
                {totals.netWorth < 0 ? "−" : ""}{formatCompact(Math.abs(totals.netWorth))}
              </span>
            </div>
            <div className="absolute right-[4%] top-[23%] rounded-full border border-[#c9ad70]/20 bg-[#102219] p-3 text-[#d5bc81]">
              <Coins size={17} />
            </div>
            <div className="absolute bottom-[17%] left-[5%] rounded-full border border-[#8ebc91]/20 bg-[#102219] p-3 text-[#8ebc91]">
              <TrendingUp size={17} />
            </div>
            <div className="absolute bottom-[12%] right-[15%] rounded-full border border-[#c9ad70]/20 bg-[#102219] p-2.5 text-[#d5bc81]">
              <Sparkles size={15} />
            </div>
          </div>
        </section>

        {/* Net worth overview */}
        <section className="vault-reveal mb-12" style={{ animationDelay: ".12s" }}>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#b7a16c]">Your financial snapshot</p>
              <h2 className="mt-2 text-2xl font-light tracking-tight text-[#e7eadf]">The bigger picture</h2>
            </div>
            <span className="text-xs text-[#819484]">Live calculation · Updates automatically</span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative overflow-hidden border-b border-[#8dbb91]/35 py-6 md:pr-6">
              <div className="absolute right-3 top-5 text-[#8ebc91]/30">
                <ArrowUpRight size={34} strokeWidth={1} />
              </div>
              <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[.18em] text-[#91b99a]">
                <span className="h-2 w-2 rounded-full bg-[#83b68d]" />
                Total assets
              </div>
              <p className="text-3xl font-light tracking-tight text-[#dce9d8] sm:text-4xl">{formatINR(totals.assets)}</p>
              <p className="mt-3 text-xs text-[#829887]">Everything you own</p>
            </div>

            <div className="relative overflow-hidden border-b border-[#c68b69]/35 py-6 md:px-6">
              <div className="absolute right-3 top-5 text-[#c68b69]/30">
                <ArrowDownRight size={34} strokeWidth={1} />
              </div>
              <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[.18em] text-[#c99578]">
                <span className="h-2 w-2 rounded-full bg-[#c68b69]" />
                Total liabilities
              </div>
              <p className="text-3xl font-light tracking-tight text-[#e8d4c8] sm:text-4xl">{formatINR(totals.liabilities)}</p>
              <p className="mt-3 text-xs text-[#9b887d]">Everything you owe</p>
            </div>

            <div className="relative overflow-hidden border-b border-[#d3bd87]/45 py-6 md:pl-6">
              <div className="absolute right-3 top-5 text-[#d3bd87]/30">
                <ChartNoAxesCombined size={34} strokeWidth={1} />
              </div>
              <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[.18em] text-[#d3bd87]">
                <span className="h-2 w-2 rounded-full bg-[#d3bd87]" />
                Net worth
              </div>
              <p className={`text-3xl font-light tracking-tight sm:text-4xl ${totals.netWorth >= 0 ? "text-[#e5d19b]" : "text-[#e5a18b]"}`}>
                {formatINR(totals.netWorth)}
              </p>
              <p className="mt-3 text-xs text-[#9b987e]">Assets minus liabilities</p>
            </div>
          </div>
        </section>

        {/* Asset / liability comparison */}
        <section className="vault-reveal mb-14 border-y border-[#c9ad70]/15 py-8" style={{ animationDelay: ".2s" }}>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[.23em] text-[#b7a16c]">Balance composition</p>
              <h2 className="mt-2 text-xl font-light">Assets vs liabilities</h2>
            </div>
            <span className="text-xs text-[#8fa08e]">{entries.length} entries</span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-[#29392d]">
            <div className="vault-shimmer h-full rounded-full bg-[#a5c69b] transition-all duration-700" style={{ width: `${assetShare}%` }} />
          </div>
          <div className="mt-4 flex flex-wrap justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 text-[#a8c6a1]">
              <span className="h-2 w-2 rounded-full bg-[#a5c69b]" />
              Assets · {assetShare.toFixed(1)}%
            </span>
            <span className="flex items-center gap-2 text-[#d19a7b]">
              <span className="h-2 w-2 rounded-full bg-[#c68b69]" />
              Liabilities · {(100 - assetShare).toFixed(1)}%
            </span>
          </div>
        </section>

        {/* Add entry form */}
        {showForm && (
          <section className="vault-reveal mb-12 border border-[#c9ad70]/25 p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[.24em] text-[#b7a16c]">New record</p>
                <h2 className="mt-2 text-xl font-light">Add to your balance sheet</h2>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-full p-2 text-[#9eafa0] transition hover:bg-[#d3bd87]/10 hover:text-white" aria-label="Close form">
                <X size={19} />
              </button>
            </div>

            <div className="mb-6 flex gap-3">
              <button
                onClick={() => {
                  setActiveTab("asset");
                  setCategory("Cash");
                }}
                className={`flex-1 rounded-xl border px-4 py-3 text-sm transition ${activeTab === "asset" ? "border-[#9cbd91]/60 text-[#b9d4ad]" : "border-[#8b9c8b]/15 text-[#899b8b]"}`}
              >
                <ArrowUpRight size={16} className="mr-2 inline" /> Asset
              </button>
              <button
                onClick={() => {
                  setActiveTab("liability");
                  setCategory("Home Loan");
                }}
                className={`flex-1 rounded-xl border px-4 py-3 text-sm transition ${activeTab === "liability" ? "border-[#c68b69]/60 text-[#d9a78c]" : "border-[#8b9c8b]/15 text-[#899b8b]"}`}
              >
                <ArrowDownRight size={16} className="mr-2 inline" /> Liability
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <label className="text-xs text-[#a6b3a2]">
                Entry name
                <input
                  className="vault-input mt-2"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. HDFC Savings Account"
                />
              </label>
              <label className="text-xs text-[#a6b3a2]">
                Category
                <select className="vault-input mt-2" value={category} onChange={(event) => setCategory(event.target.value)}>
                  {categories.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs text-[#a6b3a2]">
                Current value (₹)
                <input
                  className="vault-input mt-2"
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button onClick={() => setShowForm(false)} className="rounded-full px-5 py-3 text-sm text-[#9eafa0] transition hover:text-white">Cancel</button>
              <button onClick={addEntry} disabled={!name.trim() || !amount || Number(amount) <= 0} className="rounded-full bg-[#d3bd87] px-6 py-3 text-sm font-semibold text-[#102219] transition hover:bg-[#ead7a7] disabled:cursor-not-allowed disabled:opacity-40">
                <Plus size={15} className="mr-2 inline" /> Save entry
              </button>
            </div>
          </section>
        )}

        {/* Breakdown */}
        <section id="breakdown" className="vault-reveal mb-14 grid gap-12 lg:grid-cols-2" style={{ animationDelay: ".28s" }}>
          <div>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[.24em] text-[#91b99a]">What you own</p>
                <h2 className="mt-2 text-2xl font-light">Asset portfolio</h2>
              </div>
              <span className="text-sm text-[#a8c6a1]">{assetGroups.length} categories</span>
            </div>

            {assetGroups.length === 0 ? (
              <p className="py-8 text-sm text-[#829887]">No assets added yet.</p>
            ) : (
              <div className="space-y-6">
                {assetGroups.map((item, index) => {
                  const Icon = item.icon;
                  const percentage = totals.assets > 0 ? (item.amount / totals.assets) * 100 : 0;
                  return (
                    <div key={item.name} className="vault-reveal" style={{ animationDelay: `${index * 70}ms` }}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="flex items-center gap-3 text-sm text-[#c6d2c2]">
                          <Icon size={16} className="text-[#9ebd94]" />
                          {item.name}
                        </span>
                        <span className="text-sm text-[#e0e7d8]">{formatINR(item.amount)}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#29392d]">
                        <div className="h-full rounded-full bg-[#91b78a] transition-all duration-700" style={{ width: `${percentage}%` }} />
                      </div>
                      <p className="mt-1 text-right text-[10px] text-[#788d7c]">{percentage.toFixed(1)}% of assets</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[.24em] text-[#c99578]">What you owe</p>
                <h2 className="mt-2 text-2xl font-light">Liability portfolio</h2>
              </div>
              <span className="text-sm text-[#c99578]">{liabilityGroups.length} categories</span>
            </div>

            {liabilityGroups.length === 0 ? (
              <p className="py-8 text-sm text-[#829887]">No liabilities added yet.</p>
            ) : (
              <div className="space-y-6">
                {liabilityGroups.map((item, index) => {
                  const Icon = item.icon;
                  const percentage = totals.liabilities > 0 ? (item.amount / totals.liabilities) * 100 : 0;
                  return (
                    <div key={item.name} className="vault-reveal" style={{ animationDelay: `${index * 70}ms` }}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="flex items-center gap-3 text-sm text-[#c6d2c2]">
                          <Icon size={16} className="text-[#c99578]" />
                          {item.name}
                        </span>
                        <span className="text-sm text-[#e0d2c8]">{formatINR(item.amount)}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#29392d]">
                        <div className="h-full rounded-full bg-[#c68b69] transition-all duration-700" style={{ width: `${percentage}%` }} />
                      </div>
                      <p className="mt-1 text-right text-[10px] text-[#9b887d]">{percentage.toFixed(1)}% of liabilities</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Entry management */}
        <section className="vault-reveal mb-14" style={{ animationDelay: ".34s" }}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[.24em] text-[#b7a16c]">Your records</p>
              <h2 className="mt-2 text-2xl font-light">Balance sheet entries</h2>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9ad70]/35 px-5 py-2.5 text-xs text-[#d8c28c] transition hover:bg-[#c9ad70]/10"
            >
              <Plus size={15} /> Add new
            </button>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {(["all", "asset", "liability"] as const).map((value) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={`rounded-full px-4 py-2 text-xs capitalize transition ${filter === value ? "bg-[#d3bd87] text-[#102219]" : "border border-[#c9ad70]/15 text-[#9eafa0] hover:border-[#c9ad70]/40"}`}
              >
                {value === "all" ? "All entries" : `${value}s`}
              </button>
            ))}
          </div>

          <div className="vault-scroll max-h-[460px] overflow-y-auto">
            {visibleEntries.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#829887]">No entries in this section. Add one to get started.</div>
            ) : (
              <div className="divide-y divide-[#c9ad70]/10">
                {visibleEntries.map((entry) => (
                  <div key={entry.id} className="group flex items-center justify-between gap-4 py-4 transition hover:bg-[#c9ad70]/[.025]">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${entry.type === "asset" ? "border-[#91b99a]/25 text-[#a7c59e]" : "border-[#c99578]/25 text-[#d09b7e]"}`}>
                        {entry.type === "asset" ? <ArrowUpRight size={17} /> : <ArrowDownRight size={17} />}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm text-[#dce5d8]">{entry.name}</p>
                        <p className="mt-1 text-[10px] text-[#829887]">{entry.category} · {entry.type}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className={`text-sm ${entry.type === "asset" ? "text-[#b7d1ae]" : "text-[#d6a18a]"}`}>
                        {entry.type === "asset" ? "+" : "−"}{formatINR(entry.amount)}
                      </span>
                      <button
                        onClick={() => removeEntry(entry.id)}
                        aria-label={`Delete ${entry.name}`}
                        className="rounded-full p-2 text-[#718477] opacity-70 transition hover:bg-red-400/10 hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Final insight */}
        <section className="vault-reveal relative overflow-hidden border border-[#c9ad70]/20 px-6 py-8 sm:px-10 sm:py-10" style={{ animationDelay: ".4s" }}>
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-[#c9ad70]/15" />
          <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-dashed border-[#c9ad70]/15 vault-spin" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[.25em] text-[#c9ad70]">
                <PiggyBank size={15} /> Wealth perspective
              </div>
              <h2 className="text-2xl font-light sm:text-3xl">
                {totals.netWorth >= 0 ? "Your wealth is taking shape." : "Your liabilities are ahead of your assets."}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#9eafa0]">
                {totals.netWorth >= 0
                  ? "Keep tracking what you own and what you owe. A clear picture is the first step towards smarter financial decisions."
                  : "Review your outstanding balances and build a plan to strengthen your financial position over time."}
              </p>
            </div>
            <div className="relative shrink-0">
              <div className="text-[10px] uppercase tracking-[.2em] text-[#8fa08e]">Current net worth</div>
              <div className="mt-2 text-3xl font-light text-[#e2ce98]">{formatCompact(totals.netWorth)}</div>
            </div>
          </div>
        </section>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#c9ad70]/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] tracking-[.12em] text-[#718477]">RUPEEWISE · YOUR WEALTH, IN PERSPECTIVE</p>
          <p className="text-[10px] text-[#718477]">Values are based on the amounts you enter.</p>
        </footer>
      </div>
    </main>
  );
}
