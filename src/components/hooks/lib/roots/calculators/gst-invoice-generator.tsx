
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Printer,
  FileText,
  Sparkles,
  ReceiptIndianRupee,
  Building2,
  UserRound,
  CalendarDays,
  ShieldCheck,
  Zap,
  Download,
  ScanLine,
  ArrowUpRight,
} from "lucide-react";

export const Route = createFileRoute("/calculators/gst-invoice-generator")({
  component: GSTInvoiceGenerator,
});

type InvoiceItem = {
  id: number;
  name: string;
  hsn: string;
  quantity: number;
  price: number;
  discount: number;
  gst: number;
};

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

const initialItem: InvoiceItem = {
  id: 1,
  name: "Product / Service",
  hsn: "",
  quantity: 1,
  price: 1000,
  discount: 0,
  gst: 18,
};

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full min-w-0 rounded-xl border border-white/10 bg-transparent px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/10"
      />
    </label>
  );
}

function GSTInvoiceGenerator() {
  const [seller, setSeller] = useState({
    name: "Your Business Name",
    gstin: "",
    address: "",
    phone: "",
    email: "",
  });

  const [buyer, setBuyer] = useState({
    name: "Customer Name",
    gstin: "",
    address: "",
    phone: "",
  });

  const [invoiceNumber, setInvoiceNumber] = useState("RW-2026-001");
  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [dueDate, setDueDate] = useState("");
  const [placeOfSupply, setPlaceOfSupply] = useState("");
  const [supplyType, setSupplyType] = useState<"intra" | "inter">("intra");
  const [notes, setNotes] = useState("Thank you for your business!");
  const [items, setItems] = useState<InvoiceItem[]>([initialItem]);
  const [activeTab, setActiveTab] = useState<"details" | "items">("details");

  const totals = useMemo(() => {
    const calculated = items.map((item) => {
      const quantity = Math.max(0, Number(item.quantity) || 0);
      const price = Math.max(0, Number(item.price) || 0);
      const discount = Math.min(100, Math.max(0, Number(item.discount) || 0));
      const taxable = quantity * price * (1 - discount / 100);
      const gstAmount = taxable * (Math.max(0, item.gst) / 100);

      return {
        ...item,
        quantity,
        price,
        discount,
        taxable,
        gstAmount,
        total: taxable + gstAmount,
      };
    });

    const subtotal = calculated.reduce((sum, item) => sum + item.taxable, 0);
    const tax = calculated.reduce((sum, item) => sum + item.gstAmount, 0);

    return {
      items: calculated,
      subtotal,
      tax,
      cgst: supplyType === "intra" ? tax / 2 : 0,
      sgst: supplyType === "intra" ? tax / 2 : 0,
      igst: supplyType === "inter" ? tax : 0,
      grandTotal: subtotal + tax,
    };
  }, [items, supplyType]);

  const updateSeller = (key: keyof typeof seller, value: string) =>
    setSeller((previous) => ({ ...previous, [key]: value }));

  const updateBuyer = (key: keyof typeof buyer, value: string) =>
    setBuyer((previous) => ({ ...previous, [key]: value }));

  const updateItem = (
    id: number,
    key: keyof InvoiceItem,
    value: string | number
  ) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const addItem = () => {
    setItems((previous) => [
      ...previous,
      {
        id: Math.max(0, ...previous.map((item) => item.id)) + 1,
        name: "",
        hsn: "",
        quantity: 1,
        price: 0,
        discount: 0,
        gst: 18,
      },
    ]);
    setActiveTab("items");
  };

  const removeItem = (id: number) => {
    if (items.length === 1) return;
    setItems((previous) => previous.filter((item) => item.id !== id));
  };

  const printInvoice = () => window.print();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b13] text-white">
      <style>{`
        @keyframes invoice-drift {
          0% { transform: translate3d(-4%, 0, 0) rotate(-8deg); }
          50% { transform: translate3d(4%, -18px, 0) rotate(5deg); }
          100% { transform: translate3d(-4%, 0, 0) rotate(-8deg); }
        }
        @keyframes invoice-scan {
          0% { transform: translateY(-110vh); }
          100% { transform: translateY(110vh); }
        }
        @keyframes invoice-grid {
          from { background-position: 0 0; }
          to { background-position: 80px 80px; }
        }
        @keyframes invoice-pulse {
          0%, 100% { opacity: .2; }
          50% { opacity: .7; }
        }
        @keyframes invoice-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .invoice-grid {
          background-image:
            linear-gradient(rgba(34,211,238,.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,.055) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: invoice-grid 16s linear infinite;
        }
        .invoice-paper {
          animation: invoice-drift 9s ease-in-out infinite;
        }
        .invoice-scanner {
          animation: invoice-scan 9s linear infinite;
        }
        .invoice-orbit {
          animation: invoice-orbit 38s linear infinite;
        }
        .invoice-glow {
          animation: invoice-pulse 4s ease-in-out infinite;
        }
        @media print {
          @page { size: A4; margin: 12mm; }
          body { background: white !important; }
          body * { visibility: hidden !important; }
          #invoice-print, #invoice-print * { visibility: visible !important; }
          #invoice-print {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            background: white !important;
            color: #111827 !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          #invoice-print .print-dark { color: #111827 !important; }
          #invoice-print .print-muted { color: #4b5563 !important; }
          #invoice-print .print-line { border-color: #d1d5db !important; }
          #invoice-print .print-bg { background: #f3f4f6 !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Full-page animated atmosphere */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="invoice-grid absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-[15%] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.07] blur-[130px]" />
        <div className="absolute -right-40 top-[35%] h-[500px] w-[500px] rounded-full bg-violet-500/[0.07] blur-[140px]" />
        <div className="absolute bottom-[-200px] left-[25%] h-[500px] w-[500px] rounded-full bg-orange-500/[0.055] blur-[130px]" />

        <div className="invoice-scanner absolute left-0 top-0 h-36 w-full bg-gradient-to-b from-transparent via-cyan-300/[0.055] to-transparent" />

        <div className="invoice-paper absolute left-[7%] top-[18%] hidden h-52 w-40 rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.015] p-5 opacity-50 lg:block">
          <div className="h-2 w-16 rounded-full bg-cyan-300/20" />
          <div className="mt-6 h-px w-full bg-white/10" />
          <div className="mt-4 h-1.5 w-24 rounded-full bg-white/10" />
          <div className="mt-3 h-1.5 w-16 rounded-full bg-white/10" />
          <div className="mt-8 h-1.5 w-20 rounded-full bg-cyan-300/20" />
        </div>

        <div className="invoice-paper absolute right-[7%] top-[55%] hidden h-48 w-36 rounded-2xl border border-orange-300/10 bg-orange-300/[0.015] p-5 opacity-40 lg:block [animation-delay:-4s]">
          <div className="h-2 w-14 rounded-full bg-orange-300/20" />
          <div className="mt-6 space-y-3">
            <div className="h-px w-full bg-white/10" />
            <div className="h-px w-full bg-white/10" />
            <div className="h-px w-3/4 bg-white/10" />
            <div className="h-px w-full bg-white/10" />
          </div>
        </div>

        <div className="invoice-orbit absolute -right-44 top-[-220px] h-[540px] w-[540px] rounded-full border border-cyan-300/[0.07]" />
        <div className="invoice-orbit absolute -right-28 top-[-156px] h-[410px] w-[410px] rounded-full border border-orange-300/[0.07]" />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-4 py-7 sm:px-7 lg:px-10">
        <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/calculators/business-gst"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-4 py-2.5 text-sm text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-200"
          >
            <ArrowLeft size={16} />
            Business & GST
          </Link>

          <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-slate-500">
            <span className="invoice-glow h-2 w-2 rounded-full bg-cyan-300" />
            RUPEEWISE / INVOICE STUDIO
          </div>
        </div>

        {/* Hero */}
        <section className="no-print relative mb-10 grid gap-8 lg:grid-cols-[1fr_330px] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-transparent px-4 py-2 text-xs font-semibold tracking-[0.2em] text-cyan-200">
              <ScanLine size={14} />
              BUSINESS TOOL 02
              <span className="h-1 w-1 rounded-full bg-cyan-300" />
              LIVE WORKSPACE
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              Invoice
              <span className="block bg-gradient-to-r from-cyan-200 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                Generator.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              Create detailed GST invoices with automatic tax calculations,
              item-wise pricing and a live professional document preview.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-transparent p-5">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/[0.06] to-transparent" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.18em] text-slate-500">
                  DOCUMENT STATUS
                </span>
                <Zap size={17} className="text-cyan-300" />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 text-cyan-200">
                  <FileText size={22} />
                </div>
                <div>
                  <p className="font-bold text-white">Live invoice</p>
                  <p className="text-xs text-slate-500">Auto-calculated preview</p>
                </div>
              </div>
              <div className="mt-5 h-px bg-gradient-to-r from-cyan-300/40 via-white/10 to-transparent" />
              <p className="mt-4 text-xs text-slate-500">
                Every edit updates your invoice instantly.
              </p>
            </div>
          </div>
        </section>

        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-white/10 py-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("details")}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeTab === "details"
                  ? "border-cyan-300/40 text-cyan-200"
                  : "border-white/10 text-slate-500 hover:text-white"
              }`}
            >
              01 / Business details
            </button>
            <button
              onClick={() => setActiveTab("items")}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeTab === "items"
                  ? "border-cyan-300/40 text-cyan-200"
                  : "border-white/10 text-slate-500 hover:text-white"
              }`}
            >
              02 / Line items
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            Changes saved in this session
          </div>
        </div>

        <div className="grid items-start gap-7 xl:grid-cols-[0.92fr_1.08fr]">
          {/* Editor */}
          <section className="no-print space-y-6">
            {activeTab === "details" && (
              <>
                <div className="rounded-3xl border border-white/10 bg-transparent p-5 sm:p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 text-cyan-200">
                      <Building2 size={21} />
                    </div>
                    <div>
                      <h2 className="font-bold text-white">Your business</h2>
                      <p className="text-xs text-slate-500">
                        Seller and GST registration details
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field
                        label="Business name"
                        value={seller.name}
                        onChange={(v) => updateSeller("name", v)}
                        placeholder="Company / Business name"
                      />
                    </div>
                    <Field
                      label="GSTIN"
                      value={seller.gstin}
                      onChange={(v) => updateSeller("gstin", v.toUpperCase())}
                      placeholder="15-character GSTIN"
                    />
                    <Field
                      label="Phone"
                      value={seller.phone}
                      onChange={(v) => updateSeller("phone", v)}
                      placeholder="+91 XXXXX XXXXX"
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Email"
                        value={seller.email}
                        onChange={(v) => updateSeller("email", v)}
                        placeholder="business@example.com"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Field
                        label="Business address"
                        value={seller.address}
                        onChange={(v) => updateSeller("address", v)}
                        placeholder="Full registered business address"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-transparent p-5 sm:p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 text-violet-200">
                      <UserRound size={21} />
                    </div>
                    <div>
                      <h2 className="font-bold text-white">Bill to</h2>
                      <p className="text-xs text-slate-500">
                        Customer billing information
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field
                        label="Customer name"
                        value={buyer.name}
                        onChange={(v) => updateBuyer("name", v)}
                        placeholder="Customer / Company name"
                      />
                    </div>
                    <Field
                      label="Customer GSTIN"
                      value={buyer.gstin}
                      onChange={(v) => updateBuyer("gstin", v.toUpperCase())}
                      placeholder="Optional GSTIN"
                    />
                    <Field
                      label="Phone"
                      value={buyer.phone}
                      onChange={(v) => updateBuyer("phone", v)}
                      placeholder="Customer phone"
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Billing address"
                        value={buyer.address}
                        onChange={(v) => updateBuyer("address", v)}
                        placeholder="Customer billing address"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-transparent p-5 sm:p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-300/20 text-orange-200">
                      <CalendarDays size={21} />
                    </div>
                    <div>
                      <h2 className="font-bold text-white">Invoice settings</h2>
                      <p className="text-xs text-slate-500">
                        Document number, dates and supply type
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Invoice number"
                      value={invoiceNumber}
                      onChange={setInvoiceNumber}
                      placeholder="RW-001"
                    />
                    <Field
                      label="Invoice date"
                      type="date"
                      value={invoiceDate}
                      onChange={setInvoiceDate}
                    />
                    <Field
                      label="Due date"
                      type="date"
                      value={dueDate}
                      onChange={setDueDate}
                    />
                    <Field
                      label="Place of supply"
                      value={placeOfSupply}
                      onChange={setPlaceOfSupply}
                      placeholder="State / UT"
                    />
                  </div>

                  <div className="mt-6">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Tax treatment
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setSupplyType("intra")}
                        className={`rounded-xl border p-4 text-left transition ${
                          supplyType === "intra"
                            ? "border-cyan-300/40 text-cyan-200"
                            : "border-white/10 text-slate-400"
                        }`}
                      >
                        <span className="block text-sm font-bold">
                          Intra-state
                        </span>
                        <span className="mt-1 block text-xs opacity-60">
                          CGST + SGST
                        </span>
                      </button>
                      <button
                        onClick={() => setSupplyType("inter")}
                        className={`rounded-xl border p-4 text-left transition ${
                          supplyType === "inter"
                            ? "border-cyan-300/40 text-cyan-200"
                            : "border-white/10 text-slate-400"
                        }`}
                      >
                        <span className="block text-sm font-bold">
                          Inter-state
                        </span>
                        <span className="mt-1 block text-xs opacity-60">
                          IGST
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab("items")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/30 bg-transparent py-4 text-sm font-bold text-cyan-200 transition hover:bg-cyan-300/[0.06]"
                >
                  Continue to line items <ArrowUpRight size={17} />
                </button>
              </>
            )}

            {activeTab === "items" && (
              <div className="rounded-3xl border border-white/10 bg-transparent p-5 sm:p-7">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">Invoice line items</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Add products and services to your invoice
                    </p>
                  </div>
                  <button
                    onClick={addItem}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/30 px-4 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-300/[0.07]"
                  >
                    <Plus size={15} /> Add item
                  </button>
                </div>

                <div className="space-y-5">
                  {items.map((item, index) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-transparent p-4 sm:p-5"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs font-bold tracking-widest text-cyan-200">
                          ITEM / {String(index + 1).padStart(2, "0")}
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          disabled={items.length === 1}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-red-400/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-20"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <Field
                            label="Product / Service name"
                            value={item.name}
                            onChange={(v) => updateItem(item.id, "name", v)}
                            placeholder="Enter item description"
                          />
                        </div>
                        <Field
                          label="HSN / SAC code"
                          value={item.hsn}
                          onChange={(v) => updateItem(item.id, "hsn", v)}
                          placeholder="Optional code"
                        />
                        <Field
                          label="Quantity"
                          type="number"
                          value={String(item.quantity)}
                          onChange={(v) =>
                            updateItem(item.id, "quantity", Number(v))
                          }
                        />
                        <Field
                          label="Unit price (₹)"
                          type="number"
                          value={String(item.price)}
                          onChange={(v) =>
                            updateItem(item.id, "price", Number(v))
                          }
                        />
                        <Field
                          label="Discount (%)"
                          type="number"
                          value={String(item.discount)}
                          onChange={(v) =>
                            updateItem(item.id, "discount", Number(v))
                          }
                        />
                      </div>

                      <div className="mt-4">
                        <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          GST rate
                        </span>
                        <div className="grid grid-cols-5 gap-2">
                          {[0, 5, 12, 18, 28].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => updateItem(item.id, "gst", rate)}
                              className={`rounded-lg border py-2.5 text-xs font-bold transition ${
                                item.gst === rate
                                  ? "border-cyan-300/50 text-cyan-200"
                                  : "border-white/10 text-slate-500 hover:text-white"
                              }`}
                            >
                              {rate}%
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs text-slate-500">
                          Item total including GST
                        </span>
                        <span className="font-bold text-cyan-200">
                          {formatINR(
                            totals.items.find((x) => x.id === item.id)?.total ?? 0
                          )}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={addItem}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-300/30 py-4 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300/[0.04]"
                >
                  <Plus size={17} /> Add another product / service
                </button>

                <div className="mt-7">
                  <Field
                    label="Additional notes / payment terms"
                    value={notes}
                    onChange={setNotes}
                    placeholder="Payment terms, bank details or thank-you note"
                  />
                </div>

                <button
                  onClick={() => setActiveTab("details")}
                  className="mt-5 text-xs font-semibold text-slate-400 transition hover:text-cyan-200"
                >
                  ← Back to business details
                </button>
              </div>
            )}
          </section>

          {/* Live invoice preview */}
          <section className="min-w-0">
            <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-cyan-200">
                  LIVE DOCUMENT
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Your invoice updates as you edit
                </p>
              </div>
              <button
                onClick={printInvoice}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/30 bg-transparent px-4 py-3 text-xs font-bold text-cyan-200 transition hover:bg-cyan-300/[0.08]"
              >
                <Printer size={16} /> Print / Save PDF
              </button>
            </div>

            <div
              id="invoice-print"
              className="overflow-hidden rounded-3xl border border-white/15 bg-transparent p-5 shadow-2xl shadow-black/20 sm:p-8"
            >
              <div className="border-b border-white/15 pb-6 print-line">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div>
                    <div className="mb-4 inline-flex items-center gap-2 text-cyan-200 print-dark">
                      <ReceiptIndianRupee size={25} />
                      <span className="text-lg font-black tracking-tight">
                        RUPEEWISE
                      </span>
                    </div>
                    <h2 className="text-3xl font-black tracking-tight print-dark">
                      TAX INVOICE
                    </h2>
                    <p className="mt-2 text-xs tracking-widest text-slate-500 print-muted">
                      ORIGINAL FOR RECIPIENT
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="rounded-full border border-cyan-300/25 px-3 py-1 text-[10px] font-bold tracking-widest text-cyan-200 print-dark">
                      GST INVOICE
                    </span>
                    <p className="mt-4 text-xs text-slate-500 print-muted">
                      Invoice number
                    </p>
                    <p className="mt-1 break-all text-sm font-bold print-dark">
                      {invoiceNumber || "—"}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 print-muted">
                      Invoice date
                    </p>
                    <p className="mt-1 text-sm font-semibold print-dark">
                      {invoiceDate || "—"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 border-b border-white/15 py-6 sm:grid-cols-2 print-line">
                <div>
                  <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-cyan-200 print-dark">
                    FROM / SELLER
                  </p>
                  <p className="break-words font-bold text-white print-dark">
                    {seller.name || "Business name"}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-5 text-slate-400 print-muted">
                    {seller.address || "Business address"}
                  </p>
                  <p className="mt-2 break-all text-xs text-slate-400 print-muted">
                    GSTIN: {seller.gstin || "—"}
                  </p>
                  <p className="mt-1 break-all text-xs text-slate-400 print-muted">
                    {seller.phone} {seller.email && `· ${seller.email}`}
                  </p>
                </div>

                <div>
                  <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-violet-200 print-dark">
                    BILL TO / CUSTOMER
                  </p>
                  <p className="break-words font-bold text-white print-dark">
                    {buyer.name || "Customer name"}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-5 text-slate-400 print-muted">
                    {buyer.address || "Customer address"}
                  </p>
                  <p className="mt-2 break-all text-xs text-slate-400 print-muted">
                    GSTIN: {buyer.gstin || "—"}
                  </p>
                  <p className="mt-1 break-all text-xs text-slate-400 print-muted">
                    {buyer.phone}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-white/15 py-5 print-line">
                <div>
                  <p className="text-[10px] tracking-widest text-slate-500 print-muted">
                    PLACE OF SUPPLY
                  </p>
                  <p className="mt-1 text-xs font-semibold print-dark">
                    {placeOfSupply || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-widest text-slate-500 print-muted">
                    SUPPLY TYPE
                  </p>
                  <p className="mt-1 text-xs font-semibold print-dark">
                    {supplyType === "intra"
                      ? "Intra-state"
                      : "Inter-state"}
                  </p>
                </div>
                {dueDate && (
                  <div className="col-span-2">
                    <p className="text-[10px] tracking-widest text-slate-500 print-muted">
                      DUE DATE
                    </p>
                    <p className="mt-1 text-xs font-semibold print-dark">
                      {dueDate}
                    </p>
                  </div>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="mt-6 w-full min-w-[470px] text-left">
                  <thead>
                    <tr className="border-b border-white/15 text-[9px] tracking-wider text-slate-500 print-line print-muted">
                      <th className="pb-3 pr-2">DESCRIPTION</th>
                      <th className="pb-3 px-2 text-right">QTY</th>
                      <th className="pb-3 px-2 text-right">PRICE</th>
                      <th className="pb-3 px-2 text-right">GST</th>
                      <th className="pb-3 pl-2 text-right">TOTAL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {totals.items.map((item, index) => (
                      <tr
                        key={item.id}
                        className="border-b border-white/[0.07] print-line"
                      >
                        <td className="py-4 pr-2">
                          <p className="max-w-[150px] break-words text-xs font-semibold text-white print-dark">
                            {item.name || `Item ${index + 1}`}
                          </p>
                          {item.hsn && (
                            <p className="mt-1 text-[9px] text-slate-500 print-muted">
                              HSN/SAC: {item.hsn}
                            </p>
                          )}
                        </td>
                        <td className="px-2 py-4 text-right text-xs print-dark">
                          {item.quantity}
                        </td>
                        <td className="px-2 py-4 text-right text-xs print-dark">
                          {formatINR(item.price)}
                        </td>
                        <td className="px-2 py-4 text-right text-xs print-dark">
                          {item.gst}%
                        </td>
                        <td className="py-4 pl-2 text-right text-xs font-bold text-white print-dark">
                          {formatINR(item.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="ml-auto mt-7 max-w-[300px] space-y-3">
                <div className="flex justify-between gap-3 text-xs">
                  <span className="text-slate-400 print-muted">
                    Taxable subtotal
                  </span>
                  <span className="font-semibold print-dark">
                    {formatINR(totals.subtotal)}
                  </span>
                </div>

                {supplyType === "intra" ? (
                  <>
                    <div className="flex justify-between gap-3 text-xs">
                      <span className="text-slate-400 print-muted">CGST</span>
                      <span className="font-semibold print-dark">
                        {formatINR(totals.cgst)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3 text-xs">
                      <span className="text-slate-400 print-muted">SGST</span>
                      <span className="font-semibold print-dark">
                        {formatINR(totals.sgst)}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between gap-3 text-xs">
                    <span className="text-slate-400 print-muted">IGST</span>
                    <span className="font-semibold print-dark">
                      {formatINR(totals.igst)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between gap-3 border-t border-white/15 pt-4 print-line">
                  <span className="text-xs font-bold text-white print-dark">
                    Grand total
                  </span>
                  <span className="text-lg font-black text-cyan-200 print-dark">
                    {formatINR(totals.grandTotal)}
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5 print-line">
                <p className="text-[10px] font-bold tracking-widest text-slate-400 print-muted">
                  NOTES & TERMS
                </p>
                <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-6 text-slate-400 print-muted">
                  {notes || "—"}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-5 print-line">
                <div>
                  <p className="text-[9px] tracking-widest text-slate-500 print-muted">
                    POWERED BY
                  </p>
                  <p className="mt-1 text-sm font-black tracking-widest text-cyan-200 print-dark">
                    RUPEEWISE
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-300 print-dark">
                    Authorised Signatory
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500 print-muted">
                    {seller.name || "Business representative"}
                  </p>
                </div>
              </div>
            </div>

            <div className="no-print mt-5 flex items-start gap-3 rounded-2xl border border-amber-300/15 bg-transparent p-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-amber-200" />
              <p className="text-xs leading-5 text-slate-500">
                This is an invoice template, not a GST compliance validator.
                Confirm invoice particulars, applicable HSN/SAC, place of
                supply, tax rate and statutory requirements before issuing.
              </p>
            </div>
          </section>
        </div>

        <footer className="no-print mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-[10px] tracking-widest text-slate-600">
          <span>RUPEEWISE / BUSINESS TOOLS / 02</span>
          <span className="flex items-center gap-2">
            <Sparkles size={13} /> BUILT FOR SMARTER BUSINESS
          </span>
        </footer>
      </div>
    </main>
  );
}
