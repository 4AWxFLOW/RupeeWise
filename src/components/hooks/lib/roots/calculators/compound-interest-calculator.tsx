

import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  TrendingUp,
  Wallet,
  CalendarDays,
  RotateCcw,
  Info,
  IndianRupee,
  Percent,
  Sparkles,
} from "lucide-react";
import CompoundInterestTreeAnimation from "../../../../Rupeewise/CompoundInterestTreeAnimation";

export const Route = createFileRoute(
  "/calculators/compound-interest-calculator"
)({
  component: CompoundInterestCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [monthlyContribution, setMonthlyContribution] = useState(5000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);
  const [frequency, setFrequency] = useState(4);

  const result = useMemo(() => {
    const periodsPerYear = frequency;
    const periodicRate = rate / 100 / periodsPerYear;
    const totalPeriods = years * periodsPerYear;

    let balance = principal;
    let totalInvested = principal;

    const yearlyGrowth: {
      year: number;
      balance: number;
      invested: number;
    }[] = [];

    for (let period = 1; period <= totalPeriods; period++) {
      balance *= 1 + periodicRate;

      // Monthly contributions are added at the end of each month.
      if (period % (periodsPerYear / 12) === 0) {
        balance += monthlyContribution;
        totalInvested += monthlyContribution;
      }

      if (period % periodsPerYear === 0) {
        yearlyGrowth.push({
          year: period / periodsPerYear,
          balance,
          invested: totalInvested,
        });
      }
    }

    return {
      maturity: balance,
      invested: totalInvested,
      interest: balance - totalInvested,
      yearlyGrowth,
    };
  }, [principal, monthlyContribution, rate, years, frequency]);

  const reset = () => {
    setPrincipal(100000);
    setMonthlyContribution(5000);
    setRate(8);
    setYears(10);
    setFrequency(4);
  };

  const maxValue = Math.max(
    ...result.yearlyGrowth.map((item) => item.balance),
    1
  );

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#06130d] px-4 py-8 text-white md:px-8">
      {/* Full-page animated money tree */}
      <CompoundInterestTreeAnimation />

      {/* Background readability overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#06130d]/50 via-[#06130d]/65 to-[#06130d]/80" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        <Link
          to="/calculators/investments"
          className="inline-flex items-center gap-2 text-sm text-emerald-200/70 transition-colors hover:text-emerald-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Investments
        </Link>

        {/* Hero */}
        <section className="relative isolate min-h-[340px] overflow-hidden rounded-3xl border border-emerald-400/20 bg-[#0a1c13]/75 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur-sm md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-yellow-400/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
              <Sparkles className="h-4 w-4" />
              Wealth Growth Simulator
            </div>

            <h1 className="text-3xl font-black tracking-tight md:text-5xl lg:text-6xl">
              Compound Interest
              <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-yellow-200 to-emerald-400 bg-clip-text text-transparent">
                Calculator
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-emerald-100/70 md:text-lg">
              Watch the power of compounding. Your money earns returns, those
              returns earn more returns, and your wealth can grow over time.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl border border-emerald-300/15 bg-black/25 px-4 py-3 backdrop-blur-md">
                <p className="text-xs text-emerald-100/50">Growth engine</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-emerald-200">
                  <TrendingUp className="h-4 w-4" />
                  Compound growth
                </p>
              </div>
              <div className="rounded-xl border border-emerald-300/15 bg-black/25 px-4 py-3 backdrop-blur-md">
                <p className="text-xs text-emerald-100/50">Investment mode</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-yellow-200">
                  <IndianRupee className="h-4 w-4" />
                  Lump sum + Monthly
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Calculator */}
        <div className="grid gap-6 lg:grid-cols-5">
          <section className="space-y-6 rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 shadow-xl shadow-black/20 backdrop-blur-md lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Investment details</h2>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 text-sm text-emerald-200/60 transition-colors hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-100/80">
                <Wallet className="h-4 w-4 text-emerald-400" />
                Initial investment
              </label>

              <div className="flex items-center rounded-xl border border-emerald-400/15 bg-[#06120c] px-4">
                <span className="text-emerald-400">₹</span>
                <input
                  type="number"
                  min="0"
                  value={principal}
                  onChange={(e) =>
                    setPrincipal(Math.max(0, Number(e.target.value) || 0))
                  }
                  className="w-full bg-transparent px-3 py-3 text-lg font-semibold text-white outline-none"
                />
              </div>

              <input
                type="range"
                min="0"
                max="10000000"
                step="10000"
                value={Math.min(principal, 10000000)}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />

              <div className="flex justify-between text-xs text-emerald-100/45">
                <span>₹0</span>
                <span>₹1 Crore</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-100/80">
                <IndianRupee className="h-4 w-4 text-emerald-400" />
                Monthly contribution
              </label>

              <div className="flex items-center rounded-xl border border-emerald-400/15 bg-[#06120c] px-4">
                <span className="text-emerald-400">₹</span>
                <input
                  type="number"
                  min="0"
                  value={monthlyContribution}
                  onChange={(e) =>
                    setMonthlyContribution(
                      Math.max(0, Number(e.target.value) || 0)
                    )
                  }
                  className="w-full bg-transparent px-3 py-3 text-lg font-semibold text-white outline-none"
                />
              </div>

              <input
                type="range"
                min="0"
                max="100000"
                step="500"
                value={Math.min(monthlyContribution, 100000)}
                onChange={(e) =>
                  setMonthlyContribution(Number(e.target.value))
                }
                className="w-full accent-emerald-400"
              />

              <div className="flex justify-between text-xs text-emerald-100/45">
                <span>₹0</span>
                <span>₹1,00,000</span>
              </div>

              <p className="text-xs text-emerald-100/45">
                Set this to ₹0 if you only want to calculate a lump-sum
                investment.
              </p>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-100/80">
                <Percent className="h-4 w-4 text-emerald-400" />
                Annual interest rate
              </label>

              <div className="rounded-xl border border-emerald-400/15 bg-[#06120c] px-4 py-3">
                <span className="text-lg font-semibold text-emerald-300">
                  {rate}%
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="30"
                step="0.5"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />

              <div className="flex justify-between text-xs text-emerald-100/45">
                <span>0%</span>
                <span>30%</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-100/80">
                <CalendarDays className="h-4 w-4 text-emerald-400" />
                Investment duration
              </label>

              <div className="rounded-xl border border-emerald-400/15 bg-[#06120c] px-4 py-3">
                <span className="text-lg font-semibold text-emerald-300">
                  {years} Years
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />

              <div className="flex justify-between text-xs text-emerald-100/45">
                <span>1 Year</span>
                <span>50 Years</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-emerald-100/80">
                Compounding frequency
              </label>

              <select
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="w-full rounded-xl border border-emerald-400/15 bg-[#06120c] px-4 py-3 text-white outline-none focus:border-emerald-400/50"
              >
                <option value={1}>Annually</option>
                <option value={2}>Half-yearly</option>
                <option value={4}>Quarterly</option>
                <option value={12}>Monthly</option>
                <option value={365}>Daily</option>
              </select>
            </div>
          </section>

          <section className="space-y-6 lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#103b27]/95 via-[#0b2b1b]/95 to-[#07180f]/95 p-6 shadow-xl shadow-emerald-950/20 backdrop-blur-md md:p-8">
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />

              <div className="relative">
                <p className="text-sm font-medium text-emerald-100/65">
                  Estimated future value
                </p>

                <h2 className="mt-3 break-words text-3xl font-black tracking-tight text-emerald-300 md:text-5xl">
                  {formatINR(result.maturity)}
                </h2>

                <p className="mt-3 text-sm text-emerald-100/55">
                  Estimated value after {years} years.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center gap-2 text-sm text-emerald-100/55">
                      <Wallet className="h-4 w-4" />
                      Total invested
                    </div>
                    <p className="mt-2 text-xl font-bold text-white">
                      {formatINR(result.invested)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-4">
                    <div className="flex items-center gap-2 text-sm text-emerald-100/65">
                      <TrendingUp className="h-4 w-4" />
                      Interest earned
                    </div>
                    <p className="mt-2 text-xl font-bold text-emerald-300">
                      {formatINR(result.interest)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 shadow-xl shadow-black/20 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-400" />
                <h2 className="text-xl font-bold">Growth over time</h2>
              </div>

              <p className="mt-1 text-sm text-emerald-100/45">
                Estimated investment value at the end of each year
              </p>

              <div className="mt-6 max-h-[550px] space-y-4 overflow-y-auto pr-2">
                {result.yearlyGrowth.map((item) => (
                  <div key={item.year} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-emerald-100/50">
                        Year {item.year}
                      </span>
                      <span className="font-semibold text-white">
                        {formatINR(item.balance)}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-700 via-emerald-400 to-yellow-300 transition-all duration-500"
                        style={{
                          width: `${Math.max(
                            1,
                            (item.balance / maxValue) * 100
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
        <section className="space-y-6">
          <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">What is Compound Interest?</h2>
            <p className="mt-3 leading-7 text-emerald-100/55">
              Compound interest is the interest earned on both your original
              investment and the interest accumulated over time. Unlike simple
              interest, where returns are calculated only on the principal,
              compound interest allows your money to grow on an increasing
              balance.
            </p>
            <p className="mt-3 leading-7 text-emerald-100/55">
              This effect is often called compounding. The longer your money
              remains invested, the more significant its potential impact
              can become.
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">
              Simple Interest vs Compound Interest
            </h2>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-3">Feature</th>
                    <th className="p-3">Simple Interest</th>
                    <th className="p-3">Compound Interest</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/10">
                    <td className="p-3 font-medium">Interest calculation</td>
                    <td className="p-3 text-emerald-100/55">On original principal</td>
                    <td className="p-3 text-emerald-100/55">On accumulated balance</td>
                  </tr>
                  <tr className="border-b border-white/10">
                    <td className="p-3 font-medium">Growth</td>
                    <td className="p-3 text-emerald-100/55">Generally linear</td>
                    <td className="p-3 text-emerald-100/55">Can accelerate over time</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Long-term effect</td>
                    <td className="p-3 text-emerald-100/55">More predictable</td>
                    <td className="p-3 text-emerald-100/55">Potentially higher accumulation</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">How does compounding work?</h2>
            <p className="mt-3 leading-7 text-emerald-100/55">
              Every compounding period, interest is added to your investment
              balance. In the next period, interest is calculated on this
              updated balance.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-emerald-400/10 bg-emerald-400/5 p-4">
                <p className="font-semibold text-emerald-300">Year 1</p>
                <p className="mt-2 text-sm text-emerald-100/55">
                  Your initial investment starts earning interest.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-400/10 bg-emerald-400/5 p-4">
                <p className="font-semibold text-emerald-300">Year 2</p>
                <p className="mt-2 text-sm text-emerald-100/55">
                  Interest is earned on the original investment and previously
                  accumulated interest.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-400/10 bg-emerald-400/5 p-4">
                <p className="font-semibold text-emerald-300">Later years</p>
                <p className="mt-2 text-sm text-emerald-100/55">
                  The growing balance can generate increasingly larger
                  amounts of interest.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">
              Does compounding frequency matter?
            </h2>

            <p className="mt-3 leading-7 text-emerald-100/55">
              Compounding frequency describes how often interest is added
              to the balance. Depending on the rate and other terms, more
              frequent compounding can produce a higher effective return.
            </p>

            <div className="mt-5 space-y-3">
              {[
                ["Annually", "Interest is added once per year."],
                ["Half-yearly", "Interest is added twice per year."],
                ["Quarterly", "Interest is added four times per year."],
                ["Monthly", "Interest is added twelve times per year."],
                [
                  "Daily",
                  "Interest is calculated or compounded daily, depending on the product terms.",
                ],
              ].map(([name, description]) => (
                <div
                  key={name}
                  className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <p className="font-semibold text-emerald-200">{name}</p>
                  <p className="text-sm text-emerald-100/55">{description}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm text-emerald-100/45">
              Actual financial products may use different interest calculation
              conventions. Always check their terms.
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">
              What affects compound interest growth?
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                [
                  "1. Initial investment",
                  "A larger starting amount can generate more interest when the rate and duration are the same.",
                ],
                [
                  "2. Interest rate",
                  "The rate determines how quickly the investment balance grows, assuming it remains unchanged.",
                ],
                [
                  "3. Investment duration",
                  "More time allows interest to accumulate and potentially earn further interest.",
                ],
                [
                  "4. Regular contributions",
                  "Additional contributions increase the amount invested and can contribute to future growth.",
                ],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-emerald-400/10 bg-emerald-400/5 p-5"
                >
                  <h3 className="font-semibold text-emerald-200">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-100/55">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">
              The power of starting early
            </h2>
            <p className="mt-3 leading-7 text-emerald-100/55">
              Starting early gives your investment more time to benefit from
              compounding. Even when two people invest similar amounts, the
              person who starts earlier may accumulate a larger balance
              because their money has more time to grow.
            </p>
            <p className="mt-3 leading-7 text-emerald-100/55">
              Consistency and a suitable investment horizon are important.
              Remember that actual returns depend on the investment and are
              not guaranteed.
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-400/15 bg-[#0b1b13]/90 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">
              Frequently Asked Questions
            </h2>

            <div className="mt-5 divide-y divide-white/10">
              {[
                [
                  "1. Is compound interest better than simple interest?",
                  "Compound interest can generate greater growth over longer periods because accumulated interest also earns interest.",
                ],
                [
                  "2. How often should interest be compounded?",
                  "More frequent compounding can increase the effective return for the same nominal rate, but the actual benefit depends on the product's terms.",
                ],
                [
                  "3. Can I include monthly investments?",
                  "Yes. This calculator includes an initial investment and an optional monthly contribution.",
                ],
                [
                  "4. Are compound interest returns guaranteed?",
                  "No. The calculator uses an assumed rate. Actual returns depend on the financial product and its terms.",
                ],
                [
                  "5. Does this calculator include taxes or fees?",
                  "No. The displayed estimate does not deduct applicable taxes, fees or other charges.",
                ],
              ].map(([question, answer]) => (
                <details key={question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">
                    {question}
                    <span className="text-xl text-emerald-400 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-emerald-100/55">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#103b27]/95 to-[#0b1b13]/95 p-6 backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold">
              Explore more investment calculators
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Link
                to="/calculators/sip-calculator"
                className="rounded-xl border border-emerald-400/15 bg-black/20 p-4 transition-colors hover:border-emerald-400/50 hover:bg-emerald-400/10"
              >
                <p className="font-semibold text-emerald-200">SIP Calculator</p>
                <p className="mt-1 text-sm text-emerald-100/50">
                  Estimate regular mutual fund investments.
                </p>
              </Link>

              <Link
                to="/calculators/lumpsum-calculator"
                className="rounded-xl border border-emerald-400/15 bg-black/20 p-4 transition-colors hover:border-emerald-400/50 hover:bg-emerald-400/10"
              >
                <p className="font-semibold text-emerald-200">
                  Lumpsum Calculator
                </p>
                <p className="mt-1 text-sm text-emerald-100/50">
                  Estimate one-time investment growth.
                </p>
              </Link>

              <Link
                to="/calculators/fd-calculator"
                className="rounded-xl border border-emerald-400/15 bg-black/20 p-4 transition-colors hover:border-emerald-400/50 hover:bg-emerald-400/10"
              >
                <p className="font-semibold text-emerald-200">FD Calculator</p>
                <p className="mt-1 text-sm text-emerald-100/50">
                  Calculate fixed deposit maturity.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className="flex gap-3 rounded-2xl border border-emerald-400/15 bg-[#0b1b13]/90 p-5 text-sm leading-6 text-emerald-100/55 backdrop-blur-md">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p>
            <strong className="text-white">Disclaimer:</strong> This is
            an illustrative estimate, not a guaranteed return. The model
            applies the selected nominal annual rate at the selected
            compounding frequency. Monthly contributions are added at the end
            of each month and do not earn interest before they are deposited.
            Actual investment returns, fees, taxes and product terms may differ.
          </p>
        </section>
      </div>
    </main>
  );
}
