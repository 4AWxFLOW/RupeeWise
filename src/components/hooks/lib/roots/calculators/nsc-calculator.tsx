
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowUpRight, Award, Banknote, Building2, Calculator,
  CheckCircle2, ChevronRight, Coins, Download, ExternalLink,
  FileText, Landmark, LockKeyhole, Percent, ShieldCheck, Sparkles,
  TrendingUp, Wallet, ChartNoAxesCombined,
} from "lucide-react";

export const Route = createFileRoute("/calculators/nsc-calculator")({
  component: NSCCalculator,
});

const RATE = 7.7;
const TENURE = 5;

const money = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

const banks = [
  { name: "State Bank of India", short: "SBI", url: "https://sbi.co.in/", color: "#72c8ff" },
  { name: "Punjab National Bank", short: "PNB", url: "https://www.pnbindia.in/", color: "#f5c46b" },
  { name: "Bank of Baroda", short: "BOB", url: "https://www.bankofbaroda.in/", color: "#ff986e" },
  { name: "Canara Bank", short: "CANARA", url: "https://canarabank.com/", color: "#9bd9bd" },
  { name: "Indian Bank", short: "INDIAN", url: "https://indianbank.bank.in/", color: "#c4a6ff" },
];

function NSCCalculator() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(RATE);
  const [showTable, setShowTable] = useState(true);

  const valid = amount >= 1000 && amount <= 100000000;

  const result = useMemo(() => {
    const yearly = [];
    let balance = amount;

    for (let year = 1; year <= TENURE; year++) {
      const opening = balance;
      const interest = opening * (rate / 100);
      balance = opening + interest;

      yearly.push({
        year,
        opening,
        interest,
        closing: balance,
      });
    }

    return {
      maturity: balance,
      interest: balance - amount,
      yearly,
    };
  }, [amount, rate]);

  const downloadCSV = () => {
    const rows = [
      ["Year", "Opening Balance", "Interest", "Closing Balance"],
      ...result.yearly.map((r) => [
        r.year,
        Math.round(r.opening),
        Math.round(r.interest),
        Math.round(r.closing),
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "RupeeWise-NSC-Projection.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100d20] text-white">
      <style>{`
        @keyframes nsc-float {
          0%,100% { transform:translateY(0) rotate(0deg); }
          50% { transform:translateY(-17px) rotate(5deg); }
        }
        @keyframes nsc-pulse {
          0%,100% { opacity:.25; transform:scale(.95); }
          50% { opacity:.65; transform:scale(1.08); }
        }
        @keyframes nsc-in {
          from { opacity:0; transform:translateY(20px); }
          to { opacity:1; transform:translateY(0); }
        }
        .nsc-float { animation:nsc-float 7s ease-in-out infinite; }
        .nsc-pulse { animation:nsc-pulse 6s ease-in-out infinite; }
        .nsc-in { animation:nsc-in .8s ease both; }
        .nsc-glass {
          background:rgba(255,255,255,.045);
          border:1px solid rgba(174,145,255,.17);
          backdrop-filter:blur(18px);
        }
        .nsc-input {
          width:100%; border-radius:15px;
          border:1px solid rgba(174,145,255,.2);
          background:rgba(255,255,255,.055);
          color:white; padding:15px 17px; outline:none;
          transition:.25s;
        }
        .nsc-input:focus {
          border-color:#8cddff;
          box-shadow:0 0 0 3px rgba(140,221,255,.1);
        }
        .nsc-range { width:100%; accent-color:#83dfff; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="nsc-pulse absolute -right-40 -top-32 h-[550px] w-[550px] rounded-full bg-purple-600/20 blur-[130px]" />
        <div className="nsc-pulse absolute -left-40 top-[45%] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[.035]" style={{
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }} />
        <div className="nsc-float absolute right-[17%] top-[17%] text-cyan-300/30">
          <Coins size={34} />
        </div>
        <div className="nsc-float absolute left-[8%] top-[55%] text-purple-300/30">
          <Sparkles size={25} />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Link
          to="/calculators/government-savings"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-200"
        >
          <ArrowLeft size={16} /> Government Savings
        </Link>

        <section className="nsc-in grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.07] px-4 py-2 text-xs font-bold tracking-[.2em] text-cyan-200">
              <Sparkles size={14} /> CERTIFICATE INVESTMENT STUDIO
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
              Build wealth.
              <span className="block bg-gradient-to-r from-cyan-200 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                One certificate at a time.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Explore your National Savings Certificate returns, understand
              yearly compounding and discover official banking resources.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="nsc-glass rounded-2xl px-5 py-4">
                <p className="text-xs text-slate-400">Interest rate</p>
                <p className="mt-1 text-2xl font-bold text-cyan-200">7.7%</p>
              </div>
              <div className="nsc-glass rounded-2xl px-5 py-4">
                <p className="text-xs text-slate-400">Maturity period</p>
                <p className="mt-1 text-2xl font-bold text-purple-200">5 Years</p>
              </div>
              <div className="nsc-glass rounded-2xl px-5 py-4">
                <p className="text-xs text-slate-400">Compounding</p>
                <p className="mt-1 text-2xl font-bold text-pink-200">Annual</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="nsc-float relative overflow-hidden rounded-[30px] border border-purple-300/30 bg-gradient-to-br from-[#302454] via-[#211b3d] to-[#15152b] p-8 shadow-[0_30px_100px_rgba(0,0,0,.4)]">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-cyan-200/15" />
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-cyan-200/15" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-cyan-200/20 bg-cyan-200/10 p-3 text-cyan-200">
                    <Award size={27} />
                  </div>
                  <span className="rounded-full border border-green-300/20 bg-green-300/10 px-3 py-1 text-xs text-green-200">
                    Government Scheme
                  </span>
                </div>
                <p className="mt-10 text-xs tracking-[.3em] text-slate-400">
                  NATIONAL SAVINGS CERTIFICATE
                </p>
                <h2 className="mt-3 text-6xl font-black tracking-tight text-white">
                  NSC<span className="text-cyan-300">.</span>
                </h2>
                <div className="my-8 h-px bg-gradient-to-r from-cyan-300/50 via-purple-300/50 to-transparent" />
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Annual interest</p>
                    <p className="mt-1 text-3xl font-bold text-cyan-200">7.7%</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-purple-200">
                    <LockKeyhole size={29} />
                  </div>
                </div>
                <div className="mt-7 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck size={16} className="text-cyan-300" />
                  Small Savings Scheme of Government of India
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-cyan-200/20 bg-[#211d3b] px-5 py-3 shadow-xl">
              <p className="text-xs text-slate-400">Investment horizon</p>
              <p className="font-semibold text-cyan-200">5 years</p>
            </div>
          </div>
        </section>

        <section className="nsc-in mt-20 grid gap-7 lg:grid-cols-[.9fr_1.1fr]">
          <div className="nsc-glass rounded-[28px] p-6 sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[.2em] text-cyan-200">
                  YOUR INVESTMENT
                </p>
                <h2 className="mt-2 text-2xl font-bold">Calculate returns</h2>
              </div>
              <Calculator className="text-purple-200" size={27} />
            </div>

            <label className="mb-3 block text-sm text-slate-300">
              Initial deposit amount
            </label>
            <input
              className="nsc-input text-xl font-bold"
              type="number"
              min={1000}
              max={100000000}
              step={100}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
            <input
              className="nsc-range mt-5"
              aria-label="Investment amount slider"
              type="range"
              min={1000}
              max={1000000}
              step={1000}
              value={Math.min(1000000, Math.max(1000, amount))}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>₹1,000</span>
              <span>₹10 lakh slider limit</span>
            </div>
            {!valid && (
              <p className="mt-3 text-sm text-red-300">
                Enter a deposit of at least ₹1,000.
              </p>
            )}

            <div className="my-8 h-px bg-white/10" />

            <div className="flex items-center justify-between gap-3">
              <label className="text-sm text-slate-300">Annual interest rate</label>
              <span className="text-xl font-bold text-cyan-200">{rate.toFixed(2)}%</span>
            </div>
            <input
              className="nsc-range mt-5"
              aria-label="Annual interest rate"
              type="range"
              min={5}
              max={10}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>5%</span><span>10%</span>
            </div>
            <p className="mt-4 rounded-xl border border-purple-300/15 bg-purple-300/[.06] p-4 text-xs leading-6 text-slate-400">
              Default rate is 7.7%, applicable to eligible NSC deposits in
              October–December 2026. The actual rate is fixed according to
              the rules applicable when the certificate is purchased.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[.025] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Scheme tenure</span>
                <span className="font-semibold text-purple-200">5 years (fixed)</span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-slate-400">Compounding frequency</span>
                <span className="font-semibold text-cyan-200">Annually</span>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-[28px] border border-cyan-300/25 bg-gradient-to-br from-[#20374b] via-[#202443] to-[#30204b] p-7 sm:p-9">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
                  <TrendingUp size={18} /> ESTIMATED MATURITY VALUE
                </div>
                <p className="mt-8 text-sm text-slate-400">After 5 years</p>
                <p className="mt-2 break-all text-4xl font-black tracking-tight sm:text-5xl">
                  {valid ? money(result.maturity) : "—"}
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
                    <p className="text-xs text-slate-400">Invested amount</p>
                    <p className="mt-2 text-lg font-bold">
                      {valid ? money(amount) : "—"}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-cyan-200/15 bg-cyan-200/[.06] p-4">
                    <p className="text-xs text-slate-400">Interest earned</p>
                    <p className="mt-2 text-lg font-bold text-cyan-200">
                      {valid ? money(result.interest) : "—"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="nsc-glass rounded-[26px] p-6">
              <h3 className="mb-6 flex items-center gap-2 font-bold">
                <ChartNoAxesCombined size={20} className="text-cyan-200" />
                Investment composition
              </h3>
              <div className="flex h-5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-purple-400 to-purple-300 transition-all duration-700"
                  style={{
                    width: valid
                      ? `${(amount / result.maturity) * 100}%`
                      : "0%",
                  }}
                />
                <div className="h-full flex-1 bg-gradient-to-r from-cyan-300 to-blue-300" />
              </div>
              <div className="mt-5 flex flex-wrap justify-between gap-4 text-sm">
                <span className="flex items-center gap-2 text-slate-400">
                  <span className="h-3 w-3 rounded-sm bg-purple-300" />
                  Principal
                </span>
                <span className="flex items-center gap-2 text-slate-400">
                  <span className="h-3 w-3 rounded-sm bg-cyan-300" />
                  Interest
                </span>
              </div>
            </div>

            <div className="nsc-glass rounded-[26px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold">Year-wise growth</h3>
                <button
                  onClick={() => setShowTable(!showTable)}
                  className="text-xs font-semibold text-cyan-200 hover:text-white"
                >
                  {showTable ? "Hide table" : "Show table"}
                </button>
              </div>
              {showTable && (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead className="text-xs text-slate-500">
                      <tr>
                        <th className="pb-3">Year</th>
                        <th className="pb-3">Interest</th>
                        <th className="pb-3 text-right">Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {valid && result.yearly.map((row) => (
                        <tr key={row.year} className="border-t border-white/[.07]">
                          <td className="py-3 text-slate-300">Year {row.year}</td>
                          <td className="py-3 text-cyan-200">{money(row.interest)}</td>
                          <td className="py-3 text-right font-semibold">
                            {money(row.closing)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <button
                onClick={downloadCSV}
                disabled={!valid}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-200/[.07] px-4 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-200/15 disabled:opacity-40"
              >
                <Download size={16} /> Download projection CSV
              </button>
            </div>
          </div>
        </section>

        <section className="nsc-in mt-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[.2em] text-purple-200">
                BANKING DIRECTORY
              </p>
              <h2 className="mt-2 text-3xl font-bold">Explore banking portals</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                Official bank websites for banking information and customer
                services. Contact the bank to confirm whether it offers NSC
                services at your branch.
              </p>
            </div>
            <Building2 className="text-cyan-200" size={34} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {banks.map((bank) => (
              <a
                key={bank.short}
                href={bank.url}
                target="_blank"
                rel="noreferrer"
                className="nsc-glass group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/40"
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[.05] text-sm font-black"
                  style={{ color: bank.color }}
                >
                  {bank.short}
                </div>
                <h3 className="text-sm font-semibold">{bank.name}</h3>
                <p className="mt-3 flex items-center gap-2 text-xs text-cyan-200">
                  Official website <ExternalLink size={13} />
                </p>
              </a>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-cyan-200/15 bg-cyan-200/[.04] p-5">
            <div className="flex items-start gap-3">
              <Landmark className="mt-1 shrink-0 text-cyan-200" size={22} />
              <div>
                <h3 className="font-semibold">Where to check NSC purchase?</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  India Post is the primary official channel for NSC accounts.
                  Visit an authorised Post Office to confirm purchase
                  requirements and documentation.
                </p>
                <a
                  href="https://www.indiapost.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white"
                >
                  Visit India Post <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="nsc-glass mt-12 rounded-[28px] p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Know your NSC</h2>
          <div className="mt-7 grid gap-7 sm:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center gap-2 text-purple-200">
                <Wallet size={20} />
                <h3 className="font-semibold">Minimum investment</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                Minimum deposit is ₹1,000, generally in multiples of ₹100.
                There is no maximum investment limit under the scheme rules.
              </p>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-cyan-200">
                <Percent size={20} />
                <h3 className="font-semibold">Tax considerations</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                Eligible investment may qualify under Section 80C, subject
                to the applicable tax regime, limits and rules. Interest
                is taxable under applicable income-tax provisions.
              </p>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-pink-200">
                <FileText size={20} />
                <h3 className="font-semibold">Who can open an account?</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                Eligible individuals can open accounts individually or
                jointly. A guardian can open an account on behalf of a minor
                under the applicable scheme rules.
              </p>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-green-200">
                <CheckCircle2 size={20} />
                <h3 className="font-semibold">Maturity and withdrawal</h3>
              </div>
              <p className="text-sm leading-7 text-slate-400">
                Standard maturity is five years. Premature encashment is
                restricted and allowed only in specified circumstances
                under the rules.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-white/10 py-8 text-center text-xs leading-6 text-slate-500">
          <p>
            RupeeWise provides an illustrative calculation, not an official
            NSC quotation or investment recommendation.
          </p>
          <p className="mt-2">
            Interest rate, eligibility, tax treatment and withdrawal rules
            should be verified with India Post or the relevant authority.
          </p>
          <p className="mt-3">
            Reference: National Savings Institute and India Post.
          </p>
        </footer>
      </div>
    </main>
  );
}
