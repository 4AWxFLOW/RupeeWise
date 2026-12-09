
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  CreditCard,
  Plus,
  Receipt,
  Repeat2,
  Sparkles,
  Trash2,
  Wallet,
  X,
} from "lucide-react";

export const Route = createFileRoute("/calculators/monthly-bills-planner")({
  component: MonthlyBillsPlanner,
});

type Frequency = "Monthly" | "Quarterly" | "Yearly";
type Category =
  | "Housing"
  | "Utilities"
  | "Subscriptions"
  | "Insurance"
  | "Other";

type Bill = {
  id: number;
  name: string;
  category: Category;
  amount: number;
  dueDate: string;
  frequency: Frequency;
  paid: boolean;
};

const initialBills: Bill[] = [
  {
    id: 1,
    name: "Home Rent",
    category: "Housing",
    amount: 14500,
    dueDate: "2026-12-10",
    frequency: "Monthly",
    paid: false,
  },
  {
    id: 2,
    name: "Electricity",
    category: "Utilities",
    amount: 1850,
    dueDate: "2026-12-12",
    frequency: "Monthly",
    paid: false,
  },
  {
    id: 3,
    name: "Internet",
    category: "Utilities",
    amount: 999,
    dueDate: "2026-12-15",
    frequency: "Monthly",
    paid: true,
  },
  {
    id: 4,
    name: "OTT Subscription",
    category: "Subscriptions",
    amount: 649,
    dueDate: "2026-12-18",
    frequency: "Monthly",
    paid: false,
  },
  {
    id: 5,
    name: "Health Insurance",
    category: "Insurance",
    amount: 6000,
    dueDate: "2026-12-22",
    frequency: "Quarterly",
    paid: false,
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

const dateLabel = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function MonthlyBillsPlanner() {
  const [bills, setBills] = useState<Bill[]>(initialBills);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newDate, setNewDate] = useState(todayString);
  const [newFrequency, setNewFrequency] = useState<Frequency>("Monthly");
  const [newCategory, setNewCategory] = useState<Category>("Utilities");

  const monthlyTotal = useMemo(
    () =>
      bills.reduce((sum, bill) => {
        const monthlyAmount =
          bill.frequency === "Yearly"
            ? bill.amount / 12
            : bill.frequency === "Quarterly"
              ? bill.amount / 3
              : bill.amount;
        return sum + monthlyAmount;
      }, 0),
    [bills],
  );

  const pendingBills = bills.filter((bill) => !bill.paid);
  const paidBills = bills.filter((bill) => bill.paid);
  const pendingTotal = pendingBills.reduce((sum, bill) => sum + bill.amount, 0);
  const paidTotal = paidBills.reduce((sum, bill) => sum + bill.amount, 0);

  const visibleBills = bills
    .filter((bill) => {
      if (filter === "Paid") return bill.paid;
      if (filter === "Pending") return !bill.paid;
      return true;
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const upcoming = pendingBills
    .filter((bill) => bill.dueDate >= todayString)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const nextBill = upcoming[0];

  const getDaysLeft = (date: string) => {
    const start = new Date(`${todayString}T00:00:00`).getTime();
    const end = new Date(`${date}T00:00:00`).getTime();
    return Math.ceil((end - start) / 86400000);
  };

  const addBill = () => {
    if (!newName.trim() || !newAmount || Number(newAmount) <= 0 || !newDate) {
      return;
    }

    setBills((current) => [
      ...current,
      {
        id: Date.now(),
        name: newName.trim(),
        category: newCategory,
        amount: Number(newAmount),
        dueDate: newDate,
        frequency: newFrequency,
        paid: false,
      },
    ]);

    setNewName("");
    setNewAmount("");
    setNewDate(todayString);
    setNewFrequency("Monthly");
    setNewCategory("Utilities");
    setShowForm(false);
  };

  const togglePaid = (id: number) => {
    setBills((current) =>
      current.map((bill) =>
        bill.id === id ? { ...bill, paid: !bill.paid } : bill,
      ),
    );
  };

  const deleteBill = (id: number) => {
    setBills((current) => current.filter((bill) => bill.id !== id));
  };

  const categoryIcon = (category: Category) => {
    switch (category) {
      case "Housing":
        return Wallet;
      case "Utilities":
        return CircleDollarSign;
      case "Subscriptions":
        return Sparkles;
      case "Insurance":
        return Receipt;
      default:
        return CreditCard;
    }
  };

  const categoryColor = (category: Category) => {
    switch (category) {
      case "Housing":
        return "text-[#c68a55]";
      case "Utilities":
        return "text-[#a5b98b]";
      case "Subscriptions":
        return "text-[#d5b87a]";
      case "Insurance":
        return "text-[#8ba99a]";
      default:
        return "text-[#c5a77e]";
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101b16] text-[#f1eee4] selection:bg-[#b9c9a5] selection:text-[#17221b]">
      <style>{`
        @keyframes billFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes billReveal {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes billSweep {
          0% { transform: translateX(-120%) rotate(12deg); }
          100% { transform: translateX(220%) rotate(12deg); }
        }
        @keyframes billPulse {
          0%, 100% { opacity: .35; }
          50% { opacity: .9; }
        }
        @keyframes billRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .bill-reveal { animation: billReveal .7s ease both; }
        .bill-delay-1 { animation-delay: .12s; }
        .bill-delay-2 { animation-delay: .22s; }
        .bill-delay-3 { animation-delay: .32s; }
        .bill-float { animation: billFloat 6s ease-in-out infinite; }
        .bill-sweep { animation: billSweep 7s ease-in-out infinite; }
        .bill-orbit { animation: billRotate 35s linear infinite; }
        .bill-pulse { animation: billPulse 3s ease-in-out infinite; }
        .bill-input {
          width: 100%;
          background: transparent;
          border: 1px solid rgba(195, 177, 137, .25);
          border-radius: 12px;
          padding: 12px 14px;
          color: #f1eee4;
          outline: none;
          transition: border-color .2s, background .2s;
        }
        .bill-input:focus {
          border-color: #b6c69e;
          background: rgba(182, 198, 158, .045);
        }
        .bill-input option {
          background: #17251d;
          color: #f1eee4;
        }
        .bill-scroll::-webkit-scrollbar { width: 5px; }
        .bill-scroll::-webkit-scrollbar-thumb {
          background: #667c61;
          border-radius: 10px;
        }
      `}</style>

      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 top-20 h-[550px] w-[550px] rounded-full border border-[#a6b88e]/10 bill-orbit" />
        <div className="absolute -left-32 top-36 h-[400px] w-[400px] rounded-full border border-[#b77c4d]/10 bill-orbit" />
        <div className="absolute right-[-180px] top-[350px] h-[520px] w-[520px] rounded-full border border-[#a6b88e]/10 bill-orbit" />
        <div className="absolute left-[15%] top-[10%] h-2 w-2 rounded-full bg-[#c28a5c] blur-[2px] bill-pulse" />
        <div className="absolute right-[18%] top-[20%] h-1.5 w-1.5 rounded-full bg-[#b6c69e] bill-pulse" />
        <div className="absolute bottom-[15%] left-[65%] h-2 w-2 rounded-full bg-[#c28a5c] bill-pulse" />
        <div className="absolute inset-0 opacity-[0.035]" style={{
          backgroundImage:
            "linear-gradient(rgba(205,197,170,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(205,197,170,.5) 1px, transparent 1px)",
          backgroundSize: "58px 58px",
        }} />
        <div className="absolute right-[8%] top-[12%] h-48 w-48 rounded-full bg-[#9eae7c]/10 blur-[100px]" />
        <div className="absolute bottom-[5%] left-[10%] h-56 w-56 rounded-full bg-[#a76e42]/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1450px] px-5 py-7 sm:px-8 lg:px-12">
        {/* Top navigation */}
        <nav className="mb-12 flex items-center justify-between border-b border-[#d1c4a5]/15 pb-5">
          <Link
            to="/calculators/budget-expenses"
            className="group flex items-center gap-3 text-sm text-[#c5c2b4]/70 transition hover:text-[#e4d5b7]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c5b48f]/25 transition group-hover:border-[#b6c69e]/60">
              <ArrowLeft size={16} />
            </span>
            Back to Budget & Expenses
          </Link>

          <div className="flex items-center gap-2 text-xs tracking-[.22em] text-[#c9b58d]/70">
            <span className="h-2 w-2 rounded-full bg-[#a6b88e] bill-pulse" />
            RUPEEWISE / PLANNER 07
          </div>
        </nav>

        {/* Hero */}
        <section className="relative mb-12 grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div className="bill-reveal">
            <div className="mb-6 inline-flex items-center gap-2 border-b border-[#b78a60]/40 pb-2 text-[10px] font-semibold tracking-[.3em] text-[#c99c70]">
              <CalendarDays size={14} />
              YOUR MONTHLY MONEY ROUTINE
            </div>

            <h1 className="max-w-3xl font-serif text-5xl font-medium leading-[1.08] tracking-[-.045em] text-[#f0ecdf] sm:text-6xl lg:text-[76px]">
              Every bill.
              <br />
              <span className="italic text-[#b6c69e]">In its place.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#c5c2b4]/65 sm:text-base">
              Keep your recurring payments organised, stay ahead of due dates
              and bring every monthly commitment into one calm, clear space.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowForm(true)}
                className="group inline-flex items-center gap-3 rounded-full bg-[#b6c69e] px-6 py-3.5 text-sm font-semibold text-[#19251d] transition duration-300 hover:-translate-y-1 hover:bg-[#d0dbbf]"
              >
                <Plus size={17} />
                Add a new bill
                <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              <div className="flex items-center gap-2 text-xs text-[#c5c2b4]/45">
                <Repeat2 size={15} />
                Recurring payments, simplified
              </div>
            </div>
          </div>

          {/* Decorative calendar artwork */}
          <div className="relative mx-auto flex h-[300px] w-full max-w-[390px] items-center justify-center bill-reveal bill-delay-1">
            <div className="absolute h-[280px] w-[280px] rounded-full border border-dashed border-[#b6c69e]/20 bill-orbit" />
            <div className="absolute h-[225px] w-[225px] rounded-full border border-[#b78a60]/20" />
            <div className="absolute right-[12%] top-[12%] h-3 w-3 rounded-full bg-[#b6c69e] shadow-[0_0_20px_#b6c69e]" />
            <div className="absolute bottom-[16%] left-[12%] h-2 w-2 rounded-full bg-[#c28a5c] shadow-[0_0_15px_#c28a5c]" />

            <div className="relative w-[245px] rotate-[-5deg] border border-[#c5b48f]/30 bg-[#18261e] p-5 shadow-[0_25px_90px_rgba(0,0,0,.3)] bill-float">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[9px] tracking-[.25em] text-[#b6c69e]/60">PAYMENT CALENDAR</p>
                  <p className="mt-1 font-serif text-2xl text-[#f0ecdf]">
                    December <span className="text-[#c28a5c]">2026</span>
                  </p>
                </div>
                <CalendarDays className="text-[#b6c69e]" size={23} />
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-[9px] text-[#c5c2b4]/40">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                  <span key={i}>{day}</span>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-7 gap-2 text-center text-[11px]">
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 1;
                  const valid = day >= 1 && day <= 31;
                  const marked = [10, 12, 15, 18, 22].includes(day);
                  return (
                    <span
                      key={i}
                      className={`relative flex h-7 items-center justify-center ${
                        !valid ? "text-transparent" : "text-[#e6e0d1]/65"
                      } ${marked ? "rounded-full border border-[#b6c69e]/60 text-[#d7e0c9]" : ""}`}
                    >
                      {valid ? day : ""}
                      {marked && (
                        <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#c28a5c]" />
                      )}
                    </span>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#c5b48f]/15 pt-4">
                <span className="text-[9px] tracking-[.18em] text-[#c5c2b4]/45">PAYMENT MARKERS</span>
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b6c69e]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c28a5c]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b6c69e]" />
                </span>
              </div>
            </div>

            <div className="absolute bottom-5 right-0 flex items-center gap-2 border border-[#c5b48f]/20 bg-[#18261e] px-3 py-2 text-[10px] text-[#b6c69e]">
              <CheckCircle2 size={13} />
              Stay organised
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="mb-12 grid gap-8 border-y border-[#c5b48f]/15 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bill-reveal">
            <div className="mb-3 flex items-center gap-2 text-[10px] tracking-[.2em] text-[#c5c2b4]/45">
              <Wallet size={14} />
              MONTHLY COMMITMENT
            </div>
            <p className="font-serif text-3xl text-[#f0ecdf]">{money(monthlyTotal)}</p>
            <p className="mt-2 text-xs text-[#b6c69e]/65">Estimated monthly equivalent</p>
          </div>

          <div className="bill-reveal bill-delay-1">
            <div className="mb-3 flex items-center gap-2 text-[10px] tracking-[.2em] text-[#c5c2b4]/45">
              <Clock3 size={14} />
              PAYMENT PENDING
            </div>
            <p className="font-serif text-3xl text-[#d4a477]">{money(pendingTotal)}</p>
            <p className="mt-2 text-xs text-[#c5c2b4]/50">{pendingBills.length} unpaid bills</p>
          </div>

          <div className="bill-reveal bill-delay-2">
            <div className="mb-3 flex items-center gap-2 text-[10px] tracking-[.2em] text-[#c5c2b4]/45">
              <CheckCircle2 size={14} />
              ALREADY PAID
            </div>
            <p className="font-serif text-3xl text-[#b6c69e]">{money(paidTotal)}</p>
            <p className="mt-2 text-xs text-[#c5c2b4]/50">{paidBills.length} completed payments</p>
          </div>

          <div className="bill-reveal bill-delay-3">
            <div className="mb-3 flex items-center gap-2 text-[10px] tracking-[.2em] text-[#c5c2b4]/45">
              <CalendarDays size={14} />
              NEXT PAYMENT
            </div>
            <p className="font-serif text-3xl text-[#f0ecdf]">
              {nextBill ? dateLabel(nextBill.dueDate).split(" ").slice(0, 2).join(" ") : "All clear"}
            </p>
            <p className="mt-2 text-xs text-[#c5c2b4]/50">
              {nextBill
                ? `${nextBill.name} · ${getDaysLeft(nextBill.dueDate) === 0 ? "Due today" : `${getDaysLeft(nextBill.dueDate)} days left`}`
                : "No upcoming unpaid bills"}
            </p>
          </div>
        </section>

        {/* Main content */}
        <section className="grid gap-12 lg:grid-cols-[1.45fr_.75fr]">
          <div className="bill-reveal bill-delay-1">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[10px] tracking-[.25em] text-[#c28a5c]">YOUR PAYMENT REGISTER</p>
                <h2 className="font-serif text-3xl text-[#f0ecdf]">Monthly obligations</h2>
                <p className="mt-2 text-xs text-[#c5c2b4]/45">Manage every payment from one place.</p>
              </div>

              <div className="flex items-center gap-1 rounded-full border border-[#c5b48f]/20 p-1">
                {["All", "Pending", "Paid"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-full px-4 py-2 text-[11px] transition ${
                      filter === item
                        ? "bg-[#b6c69e] font-semibold text-[#19251d]"
                        : "text-[#c5c2b4]/55 hover:text-[#f0ecdf]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#c5b48f]/20">
              {visibleBills.length === 0 ? (
                <div className="py-16 text-center">
                  <Receipt size={30} className="mx-auto mb-4 text-[#b6c69e]/50" />
                  <p className="font-serif text-xl text-[#f0ecdf]">Nothing here yet</p>
                  <p className="mt-2 text-xs text-[#c5c2b4]/45">Add a bill or change the filter.</p>
                </div>
              ) : (
                visibleBills.map((bill, index) => {
                  const Icon = categoryIcon(bill.category);
                  const days = getDaysLeft(bill.dueDate);
                  const overdue = !bill.paid && days < 0;

                  return (
                    <div
                      key={bill.id}
                      className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-[#c5b48f]/15 py-5 transition hover:bg-[#b6c69e]/[0.025] sm:grid-cols-[auto_1fr_auto_auto]"
                      style={{ animation: `billReveal .5s ease ${index * 70}ms both` }}
                    >
                      <div className={`flex h-11 w-11 items-center justify-center border border-[#c5b48f]/20 ${categoryColor(bill.category)}`}>
                        <Icon size={19} strokeWidth={1.5} />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-sm font-medium text-[#eee9dc]">{bill.name}</p>
                          {overdue && (
                            <span className="text-[9px] tracking-wider text-[#d49a72]">OVERDUE</span>
                          )}
                        </div>
                        <p className="mt-1 text-[10px] text-[#c5c2b4]/45">
                          {bill.category} · {bill.frequency} · Due {dateLabel(bill.dueDate)}
                        </p>
                        <p className={`mt-1 text-[10px] ${bill.paid ? "text-[#b6c69e]" : overdue ? "text-[#d49a72]" : "text-[#c5c2b4]/45"}`}>
                          {bill.paid
                            ? "Payment completed"
                            : overdue
                              ? `${Math.abs(days)} days overdue`
                              : days === 0
                                ? "Due today"
                                : `${days} days remaining`}
                        </p>
                      </div>

                      <div className="hidden text-right sm:block">
                        <p className="font-serif text-lg text-[#f0ecdf]">{money(bill.amount)}</p>
                        <p className="text-[9px] text-[#c5c2b4]/40">{bill.frequency}</p>
                      </div>

                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => togglePaid(bill.id)}
                          title={bill.paid ? "Mark as unpaid" : "Mark as paid"}
                          className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                            bill.paid
                              ? "border-[#b6c69e]/50 bg-[#b6c69e]/10 text-[#b6c69e]"
                              : "border-[#c5b48f]/25 text-[#c5c2b4]/60 hover:border-[#b6c69e] hover:text-[#b6c69e]"
                          }`}
                        >
                          <Check size={15} />
                        </button>
                        <button
                          onClick={() => deleteBill(bill.id)}
                          title="Delete bill"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[#c5c2b4]/30 transition hover:border-[#c28a5c]/30 hover:text-[#d49a72]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="col-span-3 -mt-2 text-right sm:hidden">
                        <span className="font-serif text-base text-[#f0ecdf]">{money(bill.amount)}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="mt-6 flex w-full items-center justify-center gap-2 border border-dashed border-[#b6c69e]/30 py-4 text-xs text-[#b6c69e]/80 transition hover:border-[#b6c69e] hover:bg-[#b6c69e]/[0.04]"
            >
              <Plus size={15} />
              Add another recurring payment
            </button>
          </div>

          {/* Right column */}
          <aside className="bill-reveal bill-delay-2 space-y-10">
            <div>
              <p className="mb-2 text-[10px] tracking-[.25em] text-[#c28a5c]">COMING UP NEXT</p>
              <h2 className="font-serif text-2xl text-[#f0ecdf]">Payment timeline</h2>

              <div className="relative mt-7 space-y-0">
                <div className="absolute bottom-5 left-[7px] top-3 w-px bg-[#b6c69e]/20" />
                {upcoming.slice(0, 5).map((bill, index) => {
                  const days = getDaysLeft(bill.dueDate);
                  return (
                    <div key={bill.id} className="relative flex gap-5 pb-7">
                      <div className={`relative z-10 mt-1.5 h-[15px] w-[15px] rounded-full border-2 ${index === 0 ? "border-[#b6c69e] bg-[#b6c69e]/30 shadow-[0_0_15px_#b6c69e66]" : "border-[#c28a5c]/60 bg-[#101b16]"}`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm text-[#eee9dc]">{bill.name}</p>
                            <p className="mt-1 text-[10px] text-[#c5c2b4]/45">{dateLabel(bill.dueDate)}</p>
                          </div>
                          <p className="font-serif text-base text-[#d9c9a9]">{money(bill.amount)}</p>
                        </div>
                        <p className="mt-2 text-[10px] text-[#b6c69e]/70">
                          {days === 0 ? "Due today" : `${days} days to go`}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {upcoming.length === 0 && (
                  <p className="py-5 text-xs text-[#c5c2b4]/45">No upcoming unpaid payments.</p>
                )}
              </div>
            </div>

            <div className="relative overflow-hidden border-y border-[#b6c69e]/25 py-7">
              <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full border border-[#b6c69e]/15" />
              <div className="pointer-events-none absolute -right-4 -top-6 h-24 w-24 rounded-full border border-[#b6c69e]/10" />

              <div className="relative">
                <div className="mb-5 flex items-center gap-2 text-[10px] tracking-[.22em] text-[#b6c69e]">
                  <Bell size={14} />
                  MONTHLY OVERVIEW
                </div>
                <p className="font-serif text-4xl text-[#f0ecdf]">{bills.length}</p>
                <p className="mt-1 text-xs text-[#c5c2b4]/50">Total registered bills</p>

                <div className="mt-7 flex h-1.5 overflow-hidden bg-[#c5b48f]/10">
                  <div
                    className="h-full bg-[#b6c69e] transition-all duration-700"
                    style={{ width: `${bills.length ? (paidBills.length / bills.length) * 100 : 0}%` }}
                  />
                  <div className="h-full flex-1 bg-[#c28a5c]/40" />
                </div>

                <div className="mt-3 flex justify-between text-[10px] text-[#c5c2b4]/50">
                  <span>{paidBills.length} paid</span>
                  <span>{pendingBills.length} pending</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Sparkles size={17} className="mt-0.5 shrink-0 text-[#c28a5c]" />
              <p className="text-xs leading-6 text-[#c5c2b4]/55">
                <span className="text-[#d9c9a9]">A small reminder:</span> Mark
                each bill as paid once you complete the payment. Your overview
                will update automatically.
              </p>
            </div>
          </aside>
        </section>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#c5b48f]/15 pt-6 text-[10px] tracking-[.15em] text-[#c5c2b4]/35">
          <span>© RUPEEWISE · MONTHLY BILLS PLANNER</span>
          <span>PLAN WELL. PAY ON TIME.</span>
        </footer>
      </div>

      {/* Add bill modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#080f0b]/90 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowForm(false);
          }}
        >
          <div className="relative my-auto w-full max-w-lg border border-[#b6c69e]/25 bg-[#17251d] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
            <div className="mb-7 flex items-start justify-between">
              <div>
                <p className="mb-2 text-[10px] tracking-[.25em] text-[#c28a5c]">NEW ENTRY</p>
                <h2 className="font-serif text-3xl text-[#f0ecdf]">Add a bill</h2>
                <p className="mt-2 text-xs text-[#c5c2b4]/50">Enter your payment details below.</p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c5b48f]/20 text-[#c5c2b4]/60 transition hover:text-white"
              >
                <X size={17} />
              </button>
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-[10px] tracking-[.15em] text-[#c5c2b4]/55">BILL NAME</span>
                <input
                  className="bill-input"
                  placeholder="e.g. Electricity bill"
                  value={newName}
                  onChange={(event) => setNewName(event.target.value)}
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label>
                  <span className="mb-2 block text-[10px] tracking-[.15em] text-[#c5c2b4]/55">AMOUNT (₹)</span>
                  <input
                    className="bill-input"
                    type="number"
                    min="1"
                    placeholder="2500"
                    value={newAmount}
                    onChange={(event) => setNewAmount(event.target.value)}
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] tracking-[.15em] text-[#c5c2b4]/55">DUE DATE</span>
                  <input
                    className="bill-input"
                    type="date"
                    value={newDate}
                    onChange={(event) => setNewDate(event.target.value)}
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label>
                  <span className="mb-2 block text-[10px] tracking-[.15em] text-[#c5c2b4]/55">CATEGORY</span>
                  <select
                    className="bill-input"
                    value={newCategory}
                    onChange={(event) => setNewCategory(event.target.value as Category)}
                  >
                    <option>Housing</option>
                    <option>Utilities</option>
                    <option>Subscriptions</option>
                    <option>Insurance</option>
                    <option>Other</option>
                  </select>
                </label>

                <label>
                  <span className="mb-2 block text-[10px] tracking-[.15em] text-[#c5c2b4]/55">FREQUENCY</span>
                  <select
                    className="bill-input"
                    value={newFrequency}
                    onChange={(event) => setNewFrequency(event.target.value as Frequency)}
                  >
                    <option>Monthly</option>
                    <option>Quarterly</option>
                    <option>Yearly</option>
                  </select>
                </label>
              </div>

              <button
                onClick={addBill}
                disabled={!newName.trim() || !newAmount || Number(newAmount) <= 0 || !newDate}
                className="mt-3 flex w-full items-center justify-center gap-2 bg-[#b6c69e] py-4 text-sm font-semibold text-[#17251d] transition hover:bg-[#d0dbbf] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus size={17} />
                Save this bill
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
