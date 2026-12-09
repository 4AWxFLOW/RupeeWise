
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Landmark,
  Wallet,
  CalendarDays,
  TrendingUp,
  RotateCcw,
  Info,
  IndianRupee,
} from "lucide-react";
import FDVaultAnimation from "../../../../Rupeewise/FDVaultAnimation";

export const Route = createFileRoute("/calculators/fd-calculator")({
  component: FDCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const glassCard =
  "rounded-3xl border border-amber-300/20 bg-[#21180d]/45 p-6 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:border-amber-300/35 hover:bg-[#24190d]/55 md:p-8";

function FDCalculator() {
  const [deposit, setDeposit] = useState(100000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);
  const [frequency, setFrequency] = useState(4);

  const result = useMemo(() => {
    const maturity =
      deposit * Math.pow(1 + rate / 100 / frequency, frequency * years);

    const yearlyGrowth = Array.from({ length: years }, (_, index) => {
      const year = index + 1;
      return {
        year,
        value:
          deposit *
          Math.pow(1 + rate / 100 / frequency, frequency * year),
      };
    });

    return {
      maturity,
      interest: maturity - deposit,
      yearlyGrowth,
    };
  }, [deposit, rate, years, frequency]);

  const reset = () => {
    setDeposit(100000);
    setRate(7);
    setYears(5);
    setFrequency(4);
  };

  const maxValue = Math.max(
    ...result.yearlyGrowth.map((item) => item.value),
    1
  );

  const faqs = [
    {
      q: "Is FD interest guaranteed?",
      a: "The agreed rate is generally fixed for the chosen tenure, subject to the deposit terms. The institution's conditions still apply.",
    },
    {
      q: "Can I withdraw my FD before maturity?",
      a: "It depends on the deposit terms. Premature withdrawal may involve a penalty or a lower applicable interest rate.",
    },
    {
      q: "Is FD interest taxable in India?",
      a: "FD interest is generally taxable according to applicable income-tax rules. TDS may also apply when the relevant conditions are met.",
    },
    {
      q: "What is the difference between cumulative and non-cumulative FD?",
      a: "A cumulative FD generally pays accumulated interest at maturity, while a non-cumulative FD pays interest at selected intervals.",
    },
    {
      q: "Does this calculator show the exact bank maturity amount?",
      a: "No. It provides an estimate. Actual maturity values can differ because banks may use different calculation conventions and terms.",
    },
  ];

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#100c07] px-4 py-8 text-white md:px-8">
      <FDVaultAnimation />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#100c07]/25 via-[#100c07]/40 to-[#100c07]/65" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        <Link
          to="/calculators/investments"
          className="inline-flex items-center gap-2 text-sm text-amber-100/70 transition-colors hover:text-amber-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Investments
        </Link>

        {/* Hero */}
        <section className="relative isolate min-h-[330px] overflow-hidden rounded-3xl border border-amber-400/25 bg-[#211508]/65 p-6 shadow-2xl shadow-amber-950/20 backdrop-blur-lg md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-300">
              <Landmark className="h-4 w-4" />
              Secure Savings Simulator
            </div>

            <h1 className="text-3xl font-black tracking-tight md:text-5xl lg:text-6xl">
              Fixed Deposit
              <span className="mt-2 block bg-gradient-to-r from-yellow-200 via-amber-400 to-orange-300 bg-clip-text text-transparent">
                Calculator
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-amber-100/75 md:text-lg">
              Calculate your FD maturity amount, understand compound interest,
              and estimate how your savings can grow over time.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl border border-amber-300/20 bg-black/30 px-4 py-3 backdrop-blur-lg">
                <p className="text-xs text-amber-100/55">Savings mode</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-amber-200">
                  <Landmark className="h-4 w-4" />
                  Fixed Deposit
                </p>
              </div>

              <div className="rounded-xl border border-amber-300/20 bg-black/30 px-4 py-3 backdrop-blur-lg">
                <p className="text-xs text-amber-100/55">Growth method</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-yellow-200">
                  <TrendingUp className="h-4 w-4" />
                  Compound Interest
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Calculator */}
        <div className="grid gap-6 lg:grid-cols-5">
          <section className="space-y-6 rounded-3xl border border-amber-300/20 bg-[#21180d]/65 p-6 shadow-xl shadow-black/20 backdrop-blur-xl lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">FD details</h2>

              <button
                onClick={reset}
                className="inline-flex items-center gap-2 text-sm text-amber-100/65 transition-colors hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-amber-100/85">
                <Wallet className="h-4 w-4 text-amber-400" />
                Deposit amount
              </label>

              <div className="flex items-center rounded-xl border border-amber-400/20 bg-black/35 px-4 backdrop-blur-md">
                <span className="text-amber-400">₹</span>
                <input
                  type="number"
                  min="1000"
                  max="100000000"
                  value={deposit}
                  onChange={(e) =>
                    setDeposit(
                      Math.min(
                        100000000,
                        Math.max(1000, Number(e.target.value) || 1000)
                      )
                    )
                  }
                  className="w-full bg-transparent px-3 py-3 text-lg font-semibold text-white outline-none"
                />
              </div>

              <input
                type="range"
                min="1000"
                max="10000000"
                step="1000"
                value={Math.min(deposit, 10000000)}
                onChange={(e) => setDeposit(Number(e.target.value))}
                className="w-full accent-amber-400"
              />

              <div className="flex justify-between text-xs text-amber-100/55">
                <span>₹1,000</span>
                <span>₹1 Crore</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-amber-100/85">
                <TrendingUp className="h-4 w-4 text-amber-400" />
                Annual interest rate
              </label>

              <div className="rounded-xl border border-amber-400/20 bg-black/35 px-4 py-3">
                <span className="text-lg font-semibold text-amber-300">
                  {rate}%
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="15"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-amber-400"
              />

              <div className="flex justify-between text-xs text-amber-100/55">
                <span>1%</span>
                <span>15%</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-amber-100/85">
                <CalendarDays className="h-4 w-4 text-amber-400" />
                Deposit duration
              </label>

              <div className="rounded-xl border border-amber-400/20 bg-black/35 px-4 py-3">
                <span className="text-lg font-semibold text-amber-300">
                  {years} {years === 1 ? "Year" : "Years"}
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-amber-400"
              />

              <div className="flex justify-between text-xs text-amber-100/55">
                <span>1 Year</span>
                <span>20 Years</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-amber-100/85">
                Compounding frequency
              </label>

              <select
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="w-full rounded-xl border border-amber-400/20 bg-[#100c07]/90 px-4 py-3 text-white outline-none focus:border-amber-400/60"
              >
                <option value={12}>Monthly</option>
                <option value={4}>Quarterly</option>
                <option value={2}>Half-yearly</option>
                <option value={1}>Yearly</option>
              </select>

              <p className="text-xs text-amber-100/55">
                Select how often interest is compounded.
              </p>
            </div>
          </section>

          {/* Results */}
          <section className="space-y-6 lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#42270b]/85 via-[#291908]/80 to-[#160e06]/85 p-6 shadow-xl shadow-amber-950/20 backdrop-blur-xl md:p-8">
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />

              <div className="relative">
                <p className="text-sm font-medium text-amber-100/70">
                  Estimated maturity value
                </p>

                <h2 className="mt-3 break-words text-3xl font-black tracking-tight text-amber-300 md:text-5xl">
                  {formatINR(result.maturity)}
                </h2>

                <p className="mt-3 text-sm text-amber-100/65">
                  Estimated FD value after {years} years.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-sm text-amber-100/65">
                      <Wallet className="h-4 w-4" />
                      Principal amount
                    </div>
                    <p className="mt-2 text-xl font-bold text-white">
                      {formatINR(deposit)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-300/25 bg-amber-300/10 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-sm text-amber-100/75">
                      <TrendingUp className="h-4 w-4" />
                      Interest earned
                    </div>
                    <p className="mt-2 text-xl font-bold text-amber-300">
                      {formatINR(result.interest)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-amber-300/20 bg-[#21180d]/65 p-6 shadow-xl shadow-black/20 backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-amber-400" />
                <h2 className="text-xl font-bold">FD growth over time</h2>
              </div>

              <p className="mt-1 text-sm text-amber-100/60">
                Estimated deposit value at the end of each year
              </p>

              <div className="mt-6 max-h-[550px] space-y-4 overflow-y-auto pr-2">
                {result.yearlyGrowth.map((item) => (
                  <div key={item.year} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-amber-100/65">
                        Year {item.year}
                      </span>
                      <span className="font-semibold text-white">
                        {formatINR(item.value)}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-700 via-amber-400 to-yellow-200 transition-all duration-500"
                        style={{
                          width: `${Math.max(
                            1,
                            (item.value / maxValue) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Educational content */}
        <section className="space-y-5">
          <div className={glassCard}>
            <h2 className="text-2xl font-bold text-amber-100">
              What is a Fixed Deposit (FD)?
            </h2>
            <p className="mt-3 text-sm leading-7 text-amber-50/85">
              A Fixed Deposit is a savings product in which you deposit a lump
              sum for a chosen period at an agreed interest rate. The deposit
              earns interest according to the terms selected when it is opened.
            </p>
            <p className="mt-3 text-sm leading-7 text-amber-50/75">
              Unlike market-linked investments, an FD generally offers a
              predetermined rate for its agreed tenure, subject to the
              institution's terms and conditions.
            </p>
          </div>

          <div className={glassCard}>
            <h2 className="text-2xl font-bold text-amber-100">
              How is FD interest calculated?
            </h2>
            <p className="mt-3 text-sm leading-7 text-amber-50/85">
              FD interest depends on the deposit amount, interest rate, tenure
              and compounding or payout frequency. In a cumulative FD, interest
              is reinvested according to the product's compounding rules.
            </p>
            <p className="mt-3 text-sm leading-7 text-amber-50/75">
              This calculator uses the compound interest formula with your
              selected compounding frequency. Actual bank calculations may
              follow different day-count and compounding conventions.
            </p>
          </div>

          <div className={glassCard}>
            <h2 className="text-2xl font-bold text-amber-100">
              Types of Fixed Deposits
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-amber-300/15 bg-black/20 p-5 backdrop-blur-md">
                <h3 className="font-semibold text-amber-200">Cumulative FD</h3>
                <p className="mt-2 text-sm leading-7 text-amber-50/80">
                  Interest is accumulated and generally paid along with the
                  principal at maturity. It is commonly used by people looking
                  to build savings over a fixed period.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-300/15 bg-black/20 p-5 backdrop-blur-md">
                <h3 className="font-semibold text-amber-200">
                  Non-cumulative FD
                </h3>
                <p className="mt-2 text-sm leading-7 text-amber-50/80">
                  Interest is paid at selected intervals, such as monthly,
                  quarterly, half-yearly or annually, depending on the
                  institution's available options.
                </p>
              </div>
            </div>
          </div>

          <div className={glassCard}>
            <h2 className="text-2xl font-bold text-amber-100">
              What happens if you withdraw an FD early?
            </h2>
            <p className="mt-3 text-sm leading-7 text-amber-50/85">
              Premature withdrawal means closing your FD before its maturity
              date. The institution may apply a penalty or calculate interest
              using the applicable rate for the period the deposit actually
              remained invested.
            </p>
            <p className="mt-3 text-sm leading-7 text-amber-50/75">
              Some deposits may have restrictions on premature withdrawal.
              Always check the terms before opening an FD.
            </p>
          </div>

          <div className={glassCard}>
            <h2 className="text-2xl font-bold text-amber-100">
              Tax on Fixed Deposit interest
            </h2>
            <p className="mt-3 text-sm leading-7 text-amber-50/85">
              FD interest is generally taxable under the applicable income-tax
              rules. The institution may deduct TDS when the relevant
              conditions and thresholds are met. TDS is not necessarily your
              final tax liability.
            </p>
            <p className="mt-3 text-sm leading-7 text-amber-50/75">
              Your final tax depends on your total taxable income and
              applicable tax rules. Check the latest official income-tax
              guidance for current thresholds and exemptions.
            </p>
          </div>

          <div className={glassCard}>
            <h2 className="text-2xl font-bold text-amber-100">
              Things to check before opening an FD
            </h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-amber-50/85">
              <li>Compare the interest rate and available tenure.</li>
              <li>Understand cumulative and non-cumulative payout options.</li>
              <li>Check premature withdrawal rules and applicable penalties.</li>
              <li>Understand the tax treatment of interest income.</li>
              <li>Check deposit insurance coverage and applicable limits.</li>
              <li>Keep your financial goals and liquidity needs in mind.</li>
            </ul>
          </div>

          <div className={glassCard}>
            <h2 className="text-2xl font-bold text-amber-100">
              Frequently asked questions
            </h2>

            <div className="mt-4 divide-y divide-amber-100/15">
              {faqs.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                    {item.q}
                    <span className="text-xl text-amber-400 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-amber-50/80">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-amber-300/25 bg-gradient-to-br from-[#42270b]/65 to-[#1b140c]/60 p-6 shadow-xl shadow-black/20 backdrop-blur-xl md:p-8">
            <h2 className="font-bold text-white">
              Explore more savings and investment calculators
            </h2>
            <p className="mt-2 text-sm text-amber-50/75">
              Compare different ways to estimate your savings and investments.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/calculators/rd-calculator"
                className="rounded-lg border border-amber-400/25 bg-black/25 px-4 py-2 text-sm font-medium text-amber-200 transition-colors hover:bg-amber-400/15"
              >
                RD Calculator
              </Link>

              <Link
                to="/calculators/ppf-calculator"
                className="rounded-lg border border-amber-400/25 bg-black/25 px-4 py-2 text-sm font-medium text-amber-200 transition-colors hover:bg-amber-400/15"
              >
                PPF Calculator
              </Link>

              <Link
                to="/calculators/compound-interest-calculator"
                className="rounded-lg border border-amber-400/25 bg-black/25 px-4 py-2 text-sm font-medium text-amber-200 transition-colors hover:bg-amber-400/15"
              >
                Compound Interest Calculator
              </Link>
            </div>
          </div>
        </section>

        <section className="flex gap-3 rounded-2xl border border-amber-300/20 bg-[#21180d]/50 p-5 text-sm leading-6 text-amber-50/80 shadow-lg backdrop-blur-xl">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p>
            <strong className="text-white">Disclaimer:</strong> This
            calculator provides an illustrative estimate using compound
            interest. Actual FD terms, compounding conventions, payout options
            and rates vary by bank. Tax on FD interest is not included. This
            is not financial advice.
          </p>
        </section>
      </div>
    </main>
  );
}
