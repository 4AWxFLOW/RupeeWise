
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  ChartNoAxesCombined,
  CheckCircle2,
  Clock3,
  Coins,
  IndianRupee,
  Landmark,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/senior-citizens-savings-calculator"
)({
  component: SeniorCitizensSavingsCalculator,
});

const SCSS_RATE = 8.2;
const MIN_INVESTMENT = 1000;
const MAX_INVESTMENT = 3000000;
const TENURE_YEARS = 5;

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function SeniorCitizensSavingsCalculator() {
  const [investment, setInvestment] = useState(1000000);
  const [rate, setRate] = useState(SCSS_RATE);
  const [frequency, setFrequency] = useState<
    "monthly" | "quarterly" | "half-yearly" | "yearly"
  >("monthly");

  const results = useMemo(() => {
    const principal = Math.max(0, investment);
    const quarterlyInterest = (principal * rate) / 400;
    const annualInterest = quarterlyInterest * 4;
    const totalInterest = annualInterest * TENURE_YEARS;

    const payout =
      frequency === "monthly"
        ? annualInterest / 12
        : frequency === "quarterly"
          ? quarterlyInterest
          : frequency === "half-yearly"
            ? annualInterest / 2
            : annualInterest;

    return {
      quarterlyInterest,
      annualInterest,
      totalInterest,
      payout,
      maturity: principal,
    };
  }, [investment, rate, frequency]);

  const validInvestment =
    investment >= MIN_INVESTMENT && investment <= MAX_INVESTMENT;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071426] text-white">
      <style>{`
        @keyframes scss-float {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        @keyframes scss-glow {
          0%,100% { opacity:.25; }
          50% { opacity:.65; }
        }
        @keyframes scss-enter {
          from { opacity:0; transform:translateY(22px); }
          to { opacity:1; transform:translateY(0); }
        }
        .scss-float { animation: scss-float 7s ease-in-out infinite; }
        .scss-glow { animation: scss-glow 5s ease-in-out infinite; }
        .scss-enter { animation: scss-enter .8s ease both; }
        .scss-glass {
          background:rgba(255,255,255,.045);
          border:1px solid rgba(224,190,119,.16);
          backdrop-filter:blur(18px);
        }
        .scss-input {
          width:100%; background:rgba(255,255,255,.06);
          border:1px solid rgba(255,255,255,.13);
          border-radius:14px; padding:15px 16px;
          color:white; outline:none; transition:.25s;
        }
        .scss-input:focus {
          border-color:#d8b875;
          box-shadow:0 0 0 3px rgba(216,184,117,.12);
        }
        .scss-range { accent-color:#d8b875; width:100%; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="scss-glow absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#b98c45]/20 blur-[120px]" />
        <div className="scss-glow absolute -left-48 top-[45%] h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="scss-float absolute right-[12%] top-[24%] h-3 w-3 rounded-full bg-[#e7c98d] shadow-[0_0_30px_#e7c98d]" />
        <div className="scss-float absolute left-[8%] top-[65%] h-2 w-2 rounded-full bg-[#e7c98d] shadow-[0_0_25px_#e7c98d]" />
        <div className="absolute inset-0 opacity-[0.035]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
          backgroundSize: "54px 54px"
        }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Link
          to="/calculators/government-savings"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 transition hover:border-[#d8b875]/50 hover:text-[#e8ca91]"
        >
          <ArrowLeft size={16} /> Government Savings
        </Link>

        <section className="scss-enter grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8b875]/25 bg-[#d8b875]/10 px-4 py-2 text-xs font-semibold tracking-[.2em] text-[#e7c98d]">
              <Sparkles size={14} /> RETIREMENT INCOME PLANNER
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Your savings.
              <span className="block bg-gradient-to-r from-[#f7e7bd] via-[#d8b875] to-[#a87936] bg-clip-text text-transparent">
                Your golden years.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Estimate your Senior Citizens Savings Scheme returns and plan a
              dependable stream of interest income throughout retirement.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="scss-glass rounded-2xl px-4 py-3">
                <p className="text-xs text-slate-400">Illustrative rate</p>
                <p className="mt-1 text-xl font-semibold text-[#e8ca91]">
                  {SCSS_RATE}% p.a.
                </p>
              </div>
              <div className="scss-glass rounded-2xl px-4 py-3">
                <p className="text-xs text-slate-400">Scheme tenure</p>
                <p className="mt-1 text-xl font-semibold">5 years</p>
              </div>
              <div className="scss-glass rounded-2xl px-4 py-3">
                <p className="text-xs text-slate-400">Interest payout</p>
                <p className="mt-1 text-xl font-semibold">Quarterly</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="scss-float relative rounded-[32px] border border-[#d8b875]/25 bg-gradient-to-br from-[#1c3045] via-[#14263a] to-[#101d30] p-7 shadow-[0_30px_100px_rgba(0,0,0,.4)] sm:p-9">
              <div className="absolute right-7 top-7 rounded-full border border-[#d8b875]/25 p-3 text-[#e7c98d]">
                <Landmark size={24} />
              </div>
              <div className="mt-8">
                <p className="text-sm tracking-widest text-slate-400">
                  RETIREMENT SECURITY
                </p>
                <div className="my-8 flex items-center justify-center">
                  <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#d8b875]/30 bg-[#d8b875]/[0.06]">
                    <div className="absolute inset-3 rounded-full border border-dashed border-[#d8b875]/30" />
                    <div className="absolute inset-7 rounded-full border border-[#d8b875]/20" />
                    <div className="text-center">
                      <Coins className="mx-auto mb-3 text-[#e8ca91]" size={38} />
                      <p className="text-4xl font-bold text-[#f5dfad]">SCSS</p>
                      <p className="mt-1 text-xs tracking-[.2em] text-slate-400">
                        PLAN SMARTER
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-slate-400">Government-backed</p>
                    <p className="mt-1 font-medium">Savings scheme</p>
                  </div>
                  <ShieldCheck className="text-[#d8b875]" size={30} />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl border border-[#d8b875]/25 bg-[#182b40] px-5 py-3 shadow-xl">
              <p className="text-xs text-slate-400">Designed for</p>
              <p className="font-semibold text-[#e8ca91]">Senior citizens</p>
            </div>
          </div>
        </section>

        <section className="scss-enter mt-20 grid gap-7 lg:grid-cols-[1fr_1fr]">
          <div className="scss-glass rounded-[28px] p-6 sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[.2em] text-[#d8b875]">
                  CUSTOMISE YOUR PLAN
                </p>
                <h2 className="mt-2 text-2xl font-semibold">Investment details</h2>
              </div>
              <div className="rounded-2xl bg-[#d8b875]/10 p-3 text-[#e8ca91]">
                <Wallet size={24} />
              </div>
            </div>

            <label className="mb-3 block text-sm text-slate-300">
              Investment amount
            </label>
            <div className="relative">
              <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d8b875]" size={19} />
              <input
                className="scss-input pl-11 text-xl font-semibold"
                type="number"
                min={MIN_INVESTMENT}
                max={MAX_INVESTMENT}
                step={1000}
                value={investment}
                onChange={(e) => setInvestment(Number(e.target.value))}
              />
            </div>
            <input
              aria-label="Investment amount slider"
              className="scss-range mt-5"
              type="range"
              min={MIN_INVESTMENT}
              max={MAX_INVESTMENT}
              step={1000}
              value={Math.min(MAX_INVESTMENT, Math.max(MIN_INVESTMENT, investment))}
              onChange={(e) => setInvestment(Number(e.target.value))}
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>₹1,000</span>
              <span>₹30 lakh</span>
            </div>
            {!validInvestment && (
              <p className="mt-3 text-sm text-red-300">
                Enter an amount between ₹1,000 and ₹30,00,000.
              </p>
            )}

            <div className="my-8 border-t border-white/10" />

            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm text-slate-300">
                Expected interest rate
              </label>
              <span className="text-lg font-semibold text-[#e8ca91]">
                {rate.toFixed(2)}%
              </span>
            </div>
            <input
              aria-label="Expected interest rate"
              className="scss-range"
              type="range"
              min={5}
              max={12}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>5%</span>
              <span>12%</span>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              The default rate is an illustrative 8.2% p.a. Actual notified
              rates can change for new deposits. Verify the applicable rate
              before investing.
            </p>

            <div className="my-8 border-t border-white/10" />

            <label className="mb-3 block text-sm text-slate-300">
              View interest income as
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(["monthly", "quarterly", "half-yearly", "yearly"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setFrequency(item)}
                  className={`rounded-xl border px-2 py-3 text-xs font-medium capitalize transition ${
                    frequency === item
                      ? "border-[#d8b875] bg-[#d8b875]/15 text-[#f0d69f]"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/30"
                  }`}
                >
                  {item.replace("-", " ")}
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#d8b875]/15 bg-[#d8b875]/[0.06] p-4">
              <CalendarDays className="mt-1 shrink-0 text-[#d8b875]" size={19} />
              <p className="text-xs leading-6 text-slate-400">
                SCSS has a standard 5-year tenure. Interest is paid quarterly;
                the other payout views shown here are equivalent averages,
                not actual scheme payment schedules.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[#d8b875]/30 bg-gradient-to-br from-[#263b4d] via-[#192d41] to-[#122338] p-7 sm:p-8">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#d8b875]/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-sm text-[#e8ca91]">
                  <Sparkles size={17} /> ESTIMATED INTEREST INCOME
                </div>
                <p className="mt-7 text-sm text-slate-400">
                  {frequency.charAt(0).toUpperCase() + frequency.slice(1)} equivalent
                </p>
                <p className="mt-2 break-words text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {validInvestment ? money(results.payout) : "—"}
                </p>
                <p className="mt-3 text-sm text-slate-400">
                  {frequency === "monthly"
                    ? "Average monthly equivalent"
                    : `${frequency} interest equivalent`}
                </p>
                <div className="mt-8 flex items-center gap-2 rounded-xl border border-[#d8b875]/20 bg-black/10 px-4 py-3 text-sm text-slate-300">
                  <BadgeCheck size={17} className="text-[#e8ca91]" />
                  Based on your selected investment and rate
                </div>
              </div>
            </div>

            <div className="scss-glass rounded-[26px] p-6">
              <h3 className="mb-5 flex items-center gap-2 font-semibold">
                <ChartNoAxesCombined className="text-[#d8b875]" size={20} />
                Your estimated returns
              </h3>
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Initial investment</span>
                  <strong>{validInvestment ? money(investment) : "—"}</strong>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Quarterly interest</span>
                  <strong className="text-[#e8ca91]">
                    {validInvestment ? money(results.quarterlyInterest) : "—"}
                  </strong>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Annual interest</span>
                  <strong>{validInvestment ? money(results.annualInterest) : "—"}</strong>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Total interest over 5 years</span>
                  <strong className="text-[#e8ca91]">
                    {validInvestment ? money(results.totalInterest) : "—"}
                  </strong>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Principal returned at maturity</span>
                  <strong>{validInvestment ? money(results.maturity) : "—"}</strong>
                </div>
              </div>
            </div>

            <div className="scss-glass rounded-[26px] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold">5-year income snapshot</h3>
                <Clock3 className="text-[#d8b875]" size={20} />
              </div>
              <div className="flex h-32 items-end gap-3">
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-lg border border-[#d8b875]/30 bg-gradient-to-t from-[#8f6630] to-[#e5c78e] transition-all duration-700"
                      style={{ height: `${35 + index * 13}%` }}
                    />
                    <span className="text-xs text-slate-500">Y{index + 1}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Interest is assumed constant for illustration. Actual payouts
                depend on the rate applicable to your deposit.
              </p>
            </div>
          </div>
        </section>

        <section className="scss-enter mt-16 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Government-backed",
              text: "A small-savings scheme backed by the Government of India.",
            },
            {
              icon: Banknote,
              title: "Regular payouts",
              text: "Interest is credited quarterly to the linked savings account.",
            },
            {
              icon: CheckCircle2,
              title: "Clear planning",
              text: "Estimate income before deciding how much to invest.",
            },
          ].map((item) => (
            <div key={item.title} className="scss-glass rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[#d8b875]/40">
              <item.icon className="mb-4 text-[#d8b875]" size={25} />
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
            </div>
          ))}
        </section>

        <section className="scss-glass mt-10 rounded-[28px] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">Important scheme details</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold text-[#e8ca91]">Who can invest?</h3>
              <p className="text-sm leading-7 text-slate-400">
                Generally, individuals aged 60 years or above. Certain retired
                civilian employees aged 55 to 60 and retired defence personnel
                aged 50 to 60 may qualify subject to scheme conditions and
                applicable time limits.
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-[#e8ca91]">Deposit limits</h3>
              <p className="text-sm leading-7 text-slate-400">
                Minimum deposit is ₹1,000 and the maximum aggregate deposit
                limit is ₹30 lakh, subject to the scheme rules.
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-[#e8ca91]">Tenure and extension</h3>
              <p className="text-sm leading-7 text-slate-400">
                The standard account tenure is 5 years. Extension is available
                in eligible 3-year blocks under the applicable rules.
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-[#e8ca91]">Tax treatment</h3>
              <p className="text-sm leading-7 text-slate-400">
                Interest is taxable as per applicable income-tax rules.
                Eligibility for deductions and TDS depends on current law and
                individual circumstances.
              </p>
            </div>
          </div>
          <a
            href="https://www.indiapost.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#d8b875]/30 bg-[#d8b875]/10 px-5 py-3 text-sm font-semibold text-[#e8ca91] transition hover:bg-[#d8b875]/20"
          >
            India Post official website <ArrowUpRight size={16} />
          </a>
        </section>

        <footer className="mt-12 border-t border-white/10 py-7 text-center text-xs leading-6 text-slate-500">
          <p>
            RupeeWise calculator provides estimates for educational purposes only.
            It is not an official SCSS quotation or investment recommendation.
          </p>
          <p className="mt-2">
            Verify current interest rates, eligibility and rules with India Post
            or an authorised bank before investing.
          </p>
        </footer>
      </div>
    </main>
  );
}
