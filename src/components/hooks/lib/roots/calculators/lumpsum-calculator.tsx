
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  TrendingUp,
  Wallet,
  CalendarDays,
  IndianRupee,
  RotateCcw,
  Info,
  Sparkles,
  Coins,
} from "lucide-react";
import LumpsumInvestmentAnimation from "../../../../Rupeewise/LumpsumInvestmentAnimation";

export const Route = createFileRoute("/calculators/lumpsum-calculator")({
  component: LumpsumCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

function LumpsumCalculator() {
  const [investment, setInvestment] = useState(100000);
  const [returnRate, setReturnRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(() => {
    const monthlyRate = returnRate / 100 / 12;
    const months = years * 12;
    const maturity = investment * Math.pow(1 + monthlyRate, months);
    const profit = maturity - investment;

    const yearlyGrowth = Array.from({ length: years }, (_, index) => {
      const year = index + 1;
      return {
        year,
        value: investment * Math.pow(1 + monthlyRate, year * 12),
      };
    });

    return { maturity, profit, yearlyGrowth };
  }, [investment, returnRate, years]);

  const reset = () => {
    setInvestment(100000);
    setReturnRate(12);
    setYears(10);
  };

  const maxValue = Math.max(...result.yearlyGrowth.map((item) => item.value), 1);

  return (
    <main className="min-h-screen overflow-hidden bg-[#06120f] px-4 py-8 text-white md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <Link
          to="/calculators/investments"
          className="inline-flex items-center gap-2 text-sm text-emerald-300/70 transition-colors hover:text-emerald-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Investments
        </Link>

        <section className="relative isolate min-h-[440px] overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-[#10251e] via-[#0b1915] to-[#07110e] shadow-2xl shadow-emerald-950/30">
          <LumpsumInvestmentAnimation />

          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#06120f]/80 via-transparent to-[#06120f]/20" />

          <div className="relative z-10 flex min-h-[440px] flex-col justify-between p-6 md:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300 backdrop-blur-md">
                <Sparkles className="h-4 w-4" />
                Wealth Growth Simulator
              </div>

              <h1 className="mt-7 max-w-xl text-4xl font-black tracking-tight md:text-6xl">
                Lumpsum
                <span className="block bg-gradient-to-r from-emerald-300 via-yellow-200 to-emerald-400 bg-clip-text text-transparent">
                  Calculator
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-7 text-emerald-100/65 md:text-base">
                One investment. Years of compounding. See how your money could
                grow over time with the power of long-term investing.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-md">
                <p className="text-xs text-emerald-100/50">Investment type</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-emerald-200">
                  <Coins className="h-4 w-4" />
                  One-time investment
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-md">
                <p className="text-xs text-emerald-100/50">Growth method</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-yellow-200">
                  <TrendingUp className="h-4 w-4" />
                  Compound growth
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-5">
          <section className="space-y-6 rounded-3xl border border-emerald-400/15 bg-[#0d1c17] p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Investment details</h2>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 text-sm text-emerald-300/70 transition-colors hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-100/80">
                <Wallet className="h-4 w-4 text-emerald-400" />
                One-time investment
              </label>
              <div className="flex items-center rounded-xl border border-emerald-400/15 bg-[#07130f] px-4">
                <span className="text-emerald-400">₹</span>
                <input
                  type="number"
                  min="1000"
                  max="100000000"
                  value={investment}
                  onChange={(e) =>
                    setInvestment(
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
                value={Math.min(investment, 10000000)}
                onChange={(e) => setInvestment(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
              <div className="flex justify-between text-xs text-emerald-100/40">
                <span>₹1,000</span>
                <span>₹1 Crore</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-100/80">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                Expected annual return
              </label>
              <div className="rounded-xl border border-emerald-400/15 bg-[#07130f] px-4 py-3">
                <span className="text-lg font-semibold text-emerald-300">
                  {returnRate}%
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="0.5"
                value={returnRate}
                onChange={(e) => setReturnRate(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
              <div className="flex justify-between text-xs text-emerald-100/40">
                <span>1%</span>
                <span>30%</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-100/80">
                <CalendarDays className="h-4 w-4 text-emerald-400" />
                Investment duration
              </label>
              <div className="rounded-xl border border-emerald-400/15 bg-[#07130f] px-4 py-3">
                <span className="text-lg font-semibold text-emerald-300">
                  {years} {years === 1 ? "Year" : "Years"}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
              <div className="flex justify-between text-xs text-emerald-100/40">
                <span>1 Year</span>
                <span>40 Years</span>
              </div>
            </div>
          </section>

          <section className="space-y-6 lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#103b2b] via-[#0d2b20] to-[#0a1c16] p-6 md:p-8">
              <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />

              <div className="relative">
                <p className="text-sm font-medium text-emerald-100/65">
                  Estimated maturity value
                </p>
                <h2 className="mt-3 break-words text-3xl font-black tracking-tight text-emerald-300 md:text-5xl">
                  {formatINR(result.maturity)}
                </h2>
                <p className="mt-3 text-sm text-emerald-100/55">
                  Your investment may grow to this value in {years} years.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center gap-2 text-sm text-emerald-100/55">
                      <Wallet className="h-4 w-4" />
                      Invested amount
                    </div>
                    <p className="mt-2 text-xl font-bold text-white">
                      {formatINR(investment)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-4">
                    <div className="flex items-center gap-2 text-sm text-emerald-100/65">
                      <TrendingUp className="h-4 w-4" />
                      Estimated profit
                    </div>
                    <p className="mt-2 text-xl font-bold text-emerald-300">
                      {formatINR(result.profit)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-400/15 bg-[#0d1c17] p-6">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-emerald-400" />
                <h2 className="text-xl font-bold">Investment growth</h2>
              </div>
              <p className="mt-1 text-sm text-emerald-100/45">
                Estimated value at the end of each year
              </p>

              <div className="mt-6 max-h-[540px] space-y-4 overflow-y-auto pr-2">
                {result.yearlyGrowth.map((item) => (
                  <div key={item.year} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-emerald-100/50">
                        Year {item.year}
                      </span>
                      <span className="font-semibold text-white">
                        {formatINR(item.value)}
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-yellow-300 transition-all duration-500"
                        style={{
                          width: `${Math.max(1, (item.value / maxValue) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="space-y-6">
          <div className="rounded-2xl border border-emerald-400/15 bg-[#0d1c17] p-6 md:p-8">
            <h2 className="text-2xl font-bold">What is a lumpsum investment?</h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              A lumpsum investment means investing a large amount of money at one
              time instead of spreading it across regular instalments. Your entire
              investment is exposed to market movements from the beginning.
            </p>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              For example, if you invest ₹1,00,000 at an assumed annual return of
              12%, compounded monthly, the investment may grow over time. The actual
              result depends on the investment and its performance.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0d1c17] p-6 md:p-8">
            <h2 className="text-2xl font-bold">How does lumpsum compounding work?</h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              Compounding means you can earn returns on your original investment as
              well as on returns accumulated earlier. The longer the investment
              remains invested, the greater the potential effect of compounding.
            </p>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              This calculator assumes a fixed monthly-compounded return for
              illustration. Real market returns are not fixed and may fluctuate.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0d1c17] p-6 md:p-8">
            <h2 className="text-2xl font-bold">Lumpsum vs SIP: What's the difference?</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-3 pr-4">Feature</th>
                    <th className="py-3 pr-4">Lumpsum</th>
                    <th className="py-3">SIP</th>
                  </tr>
                </thead>
                <tbody className="text-emerald-100/55">
                  <tr className="border-b border-white/10">
                    <td className="py-3 pr-4 font-medium text-white">Investment</td>
                    <td className="py-3 pr-4">One-time amount</td>
                    <td className="py-3">Regular instalments</td>
                  </tr>
                  <tr className="border-b border-white/10">
                    <td className="py-3 pr-4 font-medium text-white">Market exposure</td>
                    <td className="py-3 pr-4">Entire amount from the start</td>
                    <td className="py-3">Gradually invested</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-white">Suitable for</td>
                    <td className="py-3 pr-4">People with available capital</td>
                    <td className="py-3">People investing regularly</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0d1c17] p-6 md:p-8">
            <h2 className="text-2xl font-bold">Things to consider before investing</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-emerald-100/55">
              <li>Understand your financial goals and investment time horizon.</li>
              <li>Consider your ability to handle market ups and downs.</li>
              <li>Avoid investing emergency funds or money needed soon in volatile assets.</li>
              <li>Diversify instead of relying on a single investment.</li>
              <li>Do not treat the calculator's assumed return as a guaranteed outcome.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0d1c17] p-6 md:p-8">
            <h2 className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-white/10">
              {[
                {
                  q: "Are lumpsum returns guaranteed?",
                  a: "No. Market-linked investment returns can rise or fall. The return entered in this calculator is only an assumption.",
                },
                {
                  q: "Is lumpsum better than SIP?",
                  a: "Neither is always better. The choice depends on your available money, goals, risk tolerance and investment horizon.",
                },
                {
                  q: "How long should I stay invested?",
                  a: "It depends on your financial goal and the type of investment. Market-linked investments may need a longer horizon to manage volatility.",
                },
                {
                  q: "Can I lose money in a lumpsum investment?",
                  a: "Yes. If the underlying investment falls in value, you may receive less than the amount invested.",
                },
              ].map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                    {item.q}
                    <span className="text-xl text-emerald-400 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-emerald-100/55">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-[#103b2b] to-[#0d1c17] p-5 sm:p-7">
            <h2 className="font-bold text-white">
              Explore more investment calculators
            </h2>
            <p className="mt-2 text-sm text-emerald-100/55">
              Compare different approaches to estimating investment growth.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/calculators/sip-calculator"
                className="rounded-lg border border-emerald-400/20 bg-black/20 px-4 py-2 text-sm font-medium text-emerald-200 hover:bg-emerald-400/10"
              >
                SIP Calculator
              </Link>
              <Link
                to="/calculators/step-up-sip-calculator"
                className="rounded-lg border border-emerald-400/20 bg-black/20 px-4 py-2 text-sm font-medium text-emerald-200 hover:bg-emerald-400/10"
              >
                Step-up SIP Calculator
              </Link>
              <Link
                to="/calculators/compound-interest-calculator"
                className="rounded-lg border border-emerald-400/20 bg-black/20 px-4 py-2 text-sm font-medium text-emerald-200 hover:bg-emerald-400/10"
              >
                Compound Interest Calculator
              </Link>
            </div>
          </div>
        </section>

        <section className="flex gap-3 rounded-2xl border border-emerald-400/15 bg-[#0d1c17] p-5 text-sm leading-6 text-emerald-100/55">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p>
            <strong className="text-white">Disclaimer:</strong> This calculator
            provides an illustrative estimate using monthly compounding. Actual
            investment returns can vary and are not guaranteed. This is not
            investment advice.
          </p>
        </section>
      </div>
    </main>
  );
}
