
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  IndianRupee,
  ReceiptIndianRupee,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/calculators/gst-calculator")({
  component: GSTCalculatorPage,
});

type GSTMode = "add" | "remove";
type SupplyType = "intra" | "inter";

const rates = [0, 5, 12, 18, 28];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

function GSTCalculatorPage() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<GSTMode>("add");
  const [supplyType, setSupplyType] = useState<SupplyType>("intra");
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const entered = Math.max(0, Number(amount) || 0);
    const multiplier = 1 + rate / 100;

    const taxableAmount =
      mode === "add" ? entered : entered / multiplier;

    const gstAmount = taxableAmount * (rate / 100);
    const totalAmount =
      mode === "add" ? entered + gstAmount : entered;

    const cgst = supplyType === "intra" ? gstAmount / 2 : 0;
    const sgst = supplyType === "intra" ? gstAmount / 2 : 0;
    const igst = supplyType === "inter" ? gstAmount : 0;

    return {
      entered,
      taxableAmount,
      gstAmount,
      totalAmount,
      cgst,
      sgst,
      igst,
      effectiveRate: rate,
    };
  }, [amount, rate, mode, supplyType]);

  const summary = [
    ["Taxable amount", money(result.taxableAmount)],
    ["GST rate", `${rate}%`],
    ["GST amount", money(result.gstAmount)],
    [
      supplyType === "intra" ? "CGST" : "IGST",
      money(supplyType === "intra" ? result.cgst : result.igst),
    ],
    ...(supplyType === "intra"
      ? [["SGST", money(result.sgst)]]
      : []),
    ["Final amount", money(result.totalAmount)],
  ];

  const copyResult = async () => {
    const text = [
      "RupeeWise GST Calculation",
      ...summary.map(([label, value]) => `${label}: ${value}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const exportCSV = () => {
    const rows = [
      ["RupeeWise GST Calculation"],
      ["Calculation mode", mode === "add" ? "Add GST" : "Remove GST"],
      ["Supply type", supplyType === "intra" ? "Intra-state" : "Inter-state"],
      ["Entered amount", result.entered.toFixed(2)],
      ["GST rate", `${rate}%`],
      ["Taxable amount", result.taxableAmount.toFixed(2)],
      ["GST amount", result.gstAmount.toFixed(2)],
      ["CGST", result.cgst.toFixed(2)],
      ["SGST", result.sgst.toFixed(2)],
      ["IGST", result.igst.toFixed(2)],
      ["Final amount", result.totalAmount.toFixed(2)],
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rupeewise-gst-calculation.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setAmount("10000");
    setRate(18);
    setMode("add");
    setSupplyType("intra");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b12] text-white">
      <div className="pointer-events-none absolute -left-40 top-32 h-96 w-96 rounded-full bg-orange-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 top-[35%] h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Link
          to="/calculators/business-gst"
          className="mb-9 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 transition hover:border-orange-400/40 hover:text-orange-300"
        >
          <ArrowLeft size={16} />
          Business & GST
        </Link>

        <section className="mb-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.08] px-3 py-1.5 text-xs font-semibold tracking-wider text-orange-300">
              <Sparkles size={14} />
              BUSINESS TOOL 01
            </div>

            <h1 className="max-w-2xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              GST{" "}
              <span className="bg-gradient-to-r from-orange-300 via-amber-300 to-yellow-200 bg-clip-text text-transparent">
                Calculator
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
              Calculate GST instantly. Add tax to your price, remove GST from
              an inclusive amount, and understand your complete tax breakdown.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2">
                <Zap size={14} className="text-amber-300" />
                Live calculation
              </span>
              <span className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2">
                <ReceiptIndianRupee size={14} className="text-cyan-300" />
                CGST / SGST / IGST
              </span>
              <span className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2">
                <FileSpreadsheet size={14} className="text-green-300" />
                CSV export
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-orange-300/15 bg-gradient-to-br from-orange-400/[0.12] via-white/[0.035] to-cyan-400/[0.08] p-7 sm:p-9">
            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-orange-300/10" />
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-orange-300/10" />

            <div className="relative">
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-300/20 bg-orange-300/10 text-orange-300">
                  <IndianRupee size={24} />
                </div>
                <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-xs text-green-300">
                  Live result
                </span>
              </div>

              <p className="text-sm text-slate-400">Final amount</p>
              <div className="mt-2 break-all text-3xl font-black tracking-tight text-white sm:text-4xl">
                {money(result.totalAmount)}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs text-slate-500">Taxable value</p>
                  <p className="mt-2 text-lg font-bold text-slate-100">
                    {money(result.taxableAmount)}
                  </p>
                </div>
                <div className="rounded-2xl border border-orange-300/15 bg-orange-300/[0.07] p-4">
                  <p className="text-xs text-orange-200/70">Total GST</p>
                  <p className="mt-2 text-lg font-bold text-orange-200">
                    {money(result.gstAmount)}
                  </p>
                </div>
              </div>

              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-200 transition-all duration-500"
                  style={{
                    width: `${
                      result.totalAmount > 0
                        ? Math.min(
                            100,
                            (result.gstAmount / result.totalAmount) * 100
                          )
                        : 0
                    }%`,
                  }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                GST represents{" "}
                {result.totalAmount > 0
                  ? ((result.gstAmount / result.totalAmount) * 100).toFixed(2)
                  : "0.00"}
                % of the final amount
              </p>
            </div>
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 shadow-2xl shadow-black/20 sm:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-orange-300">
                  INPUT PANEL
                </p>
                <h2 className="mt-2 text-2xl font-bold">Configure GST</h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-orange-300">
                <Calculator size={21} />
              </div>
            </div>

            <div className="mb-7">
              <label className="mb-3 block text-sm font-medium text-slate-300">
                Calculation type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setMode("add")}
                  className={`rounded-2xl border p-4 text-left transition duration-300 ${
                    mode === "add"
                      ? "border-orange-400/50 bg-orange-400/10 text-orange-200 shadow-lg shadow-orange-950/20"
                      : "border-white/10 bg-black/20 text-slate-400 hover:border-white/20"
                  }`}
                >
                  <ArrowUpRight size={20} className="mb-3" />
                  <span className="block font-bold">Add GST</span>
                  <span className="mt-1 block text-xs opacity-65">
                    Exclusive price
                  </span>
                </button>

                <button
                  onClick={() => setMode("remove")}
                  className={`rounded-2xl border p-4 text-left transition duration-300 ${
                    mode === "remove"
                      ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-200 shadow-lg shadow-cyan-950/20"
                      : "border-white/10 bg-black/20 text-slate-400 hover:border-white/20"
                  }`}
                >
                  <ArrowDownLeft size={20} className="mb-3" />
                  <span className="block font-bold">Remove GST</span>
                  <span className="mt-1 block text-xs opacity-65">
                    Inclusive price
                  </span>
                </button>
              </div>
            </div>

            <div className="mb-7">
              <label className="mb-3 block text-sm font-medium text-slate-300">
                {mode === "add" ? "Amount before GST" : "Amount including GST"}
              </label>
              <div className="flex items-center rounded-2xl border border-white/10 bg-black/30 px-4 transition focus-within:border-orange-400/50 focus-within:ring-2 focus-within:ring-orange-400/10">
                <IndianRupee size={19} className="shrink-0 text-orange-300" />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                  className="w-full bg-transparent px-3 py-4 text-xl font-bold text-white outline-none placeholder:text-slate-600"
                />
                <span className="text-xs text-slate-500">INR</span>
              </div>
            </div>

            <div className="mb-7">
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-300">
                  GST rate
                </label>
                <span className="rounded-lg bg-orange-400/10 px-3 py-1 text-sm font-bold text-orange-300">
                  {rate}%
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {rates.map((item) => (
                  <button
                    key={item}
                    onClick={() => setRate(item)}
                    className={`rounded-xl border py-3 text-sm font-bold transition duration-200 ${
                      rate === item
                        ? "scale-[1.03] border-orange-400/60 bg-orange-400 text-[#17100a] shadow-lg shadow-orange-500/20"
                        : "border-white/10 bg-black/20 text-slate-400 hover:border-orange-400/30 hover:text-orange-200"
                    }`}
                  >
                    {item}%
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Select the applicable GST rate for your goods or services.
              </p>
            </div>

            <div className="mb-8">
              <label className="mb-3 block text-sm font-medium text-slate-300">
                Type of supply
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSupplyType("intra")}
                  className={`rounded-xl border px-3 py-4 text-sm font-semibold transition ${
                    supplyType === "intra"
                      ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                      : "border-white/10 bg-black/20 text-slate-400"
                  }`}
                >
                  Intra-state
                  <span className="mt-1 block text-xs font-normal opacity-60">
                    CGST + SGST
                  </span>
                </button>
                <button
                  onClick={() => setSupplyType("inter")}
                  className={`rounded-xl border px-3 py-4 text-sm font-semibold transition ${
                    supplyType === "inter"
                      ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                      : "border-white/10 bg-black/20 text-slate-400"
                  }`}
                >
                  Inter-state
                  <span className="mt-1 block text-xs font-normal opacity-60">
                    IGST
                  </span>
                </button>
              </div>
            </div>

            <button
              onClick={reset}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm font-semibold text-slate-400 transition hover:border-orange-400/30 hover:text-orange-200"
            >
              <RefreshCw size={15} />
              Reset calculator
            </button>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.055] to-white/[0.02] p-5 sm:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300">
                  CALCULATION REPORT
                </p>
                <h2 className="mt-2 text-2xl font-bold">Tax breakdown</h2>
              </div>
              <TrendingUp size={23} className="text-cyan-300" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="text-sm text-slate-400">Entered amount</span>
                <span className="font-semibold text-slate-200">
                  {money(result.entered)}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="text-sm text-slate-400">Taxable amount</span>
                <span className="font-semibold text-white">
                  {money(result.taxableAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="text-sm text-slate-400">GST rate</span>
                <span className="rounded-lg bg-orange-400/10 px-3 py-1 text-sm font-bold text-orange-300">
                  {rate}%
                </span>
              </div>

              <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.045] p-4">
                <p className="mb-4 text-xs font-bold tracking-wider text-cyan-200">
                  TAX COMPONENTS
                </p>
                {supplyType === "intra" ? (
                  <>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-slate-400">
                        CGST ({rate / 2}%)
                      </span>
                      <span className="font-semibold text-slate-200">
                        {money(result.cgst)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">
                        SGST ({rate / 2}%)
                      </span>
                      <span className="font-semibold text-slate-200">
                        {money(result.sgst)}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      IGST ({rate}%)
                    </span>
                    <span className="font-semibold text-slate-200">
                      {money(result.igst)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="text-sm text-slate-400">Total GST</span>
                <span className="text-lg font-bold text-orange-300">
                  {money(result.gstAmount)}
                </span>
              </div>

              <div className="rounded-2xl border border-orange-300/25 bg-gradient-to-r from-orange-400/[0.12] to-amber-300/[0.05] p-5">
                <p className="text-xs font-semibold tracking-wider text-orange-200/70">
                  {mode === "add" ? "AMOUNT INCLUDING GST" : "TAXABLE VALUE"}
                </p>
                <p className="mt-2 break-all text-3xl font-black text-white">
                  {money(mode === "add" ? result.totalAmount : result.taxableAmount)}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {mode === "add"
                    ? "Total amount payable after adding GST"
                    : "Original value before GST was applied"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={copyResult}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/30 hover:bg-cyan-300/10"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied!" : "Copy result"}
                </button>
                <button
                  onClick={exportCSV}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-amber-300 py-3 text-sm font-bold text-[#21140a] transition hover:brightness-110"
                >
                  <Download size={16} />
                  Export CSV
                </button>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-7 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-lg bg-amber-300/10 p-2 text-amber-300">
              <ReceiptIndianRupee size={18} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">
                Important GST note
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                This calculator provides an estimate based on the rate you
                select. Actual GST applicability and rates depend on the
                relevant goods or services, HSN/SAC classification, place of
                supply and applicable notifications. Verify the correct rate
                with official GST guidance before invoicing or filing returns.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-slate-600">
          <span>RupeeWise · Business & GST tools</span>
          <span>Calculate smarter. Run your business better.</span>
        </div>
      </div>
    </main>
  );
}
