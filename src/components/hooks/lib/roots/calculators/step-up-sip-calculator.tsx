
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
} from "lucide-react";
import StepUpSIPAnimation from "../../../../Rupeewise/StepUpSIPAnimation";

export const Route = createFileRoute("/calculators/step-up-sip-calculator")({
  component: StepUpSipCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

function StepUpSipCalculator() {
  const [monthlySIP, setMonthlySIP] = useState(5000);
  const [stepUp, setStepUp] = useState(10);
  const [returnRate, setReturnRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(() => {
    const monthlyRate = returnRate / 100 / 12;
    let corpus = 0;
    let totalInvested = 0;
    let currentSIP = monthlySIP;

    const yearlyGrowth: {
      year: number;
      value: number;
      invested: number;
    }[] = [];

    for (let year = 1; year <= years; year++) {
      for (let month = 1; month <= 12; month++) {
        corpus = corpus * (1 + monthlyRate) + currentSIP;
        totalInvested += currentSIP;
      }

      yearlyGrowth.push({
        year,
        value: corpus,
        invested: totalInvested,
      });

      currentSIP = currentSIP * (1 + stepUp / 100);
    }

    return {
      maturity: corpus,
      invested: totalInvested,
      profit: corpus - totalInvested,
      yearlyGrowth,
      finalSIP: currentSIP / (1 + stepUp / 100),
    };
  }, [monthlySIP, stepUp, returnRate, years]);

  const reset = () => {
    setMonthlySIP(5000);
    setStepUp(10);
    setReturnRate(12);
    setYears(10);
  };

  const maxValue = Math.max(
    ...result.yearlyGrowth.map((item) => item.value),
    1
  );

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#06130f] px-4 py-8 text-white md:px-8">
      <StepUpSIPAnimation />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#06130f]/50 via-transparent to-[#06130f]/80" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        <Link
          to="/calculators/investments"
          className="inline-flex items-center gap-2 text-sm text-emerald-300/70 transition hover:text-emerald-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Investments
        </Link>

        <section className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-[#0b211a]/80 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-sm text-emerald-300">
              <TrendingUp className="h-4 w-4" />
              Growing Wealth Engine
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Step-up SIP Calculator
            </h1>

            <p className="mt-4 text-base leading-7 text-emerald-100/60 md:text-lg">
              Increase your monthly SIP every year and see how growing
              contributions may help build your long-term wealth.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3">
                <p className="text-xs text-emerald-200/50">Annual step-up</p>
                <p className="mt-1 font-semibold text-emerald-300">
                  {stepUp}%
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3">
                <p className="text-xs text-emerald-200/50">Investment period</p>
                <p className="mt-1 font-semibold text-emerald-300">
                  {years} Years
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3">
                <p className="text-xs text-emerald-200/50">Expected return</p>
                <p className="mt-1 font-semibold text-emerald-300">
                  {returnRate}%
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-5">
          <section className="space-y-6 rounded-3xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 shadow-xl backdrop-blur-xl lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Investment details</h2>

              <button
                onClick={reset}
                className="inline-flex items-center gap-2 text-sm text-emerald-200/60 transition hover:text-emerald-300"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-50">
                <Wallet className="h-4 w-4 text-emerald-400" />
                Starting monthly SIP
              </label>

              <div className="flex items-center rounded-xl border border-emerald-400/15 bg-[#06130f]/80 px-4">
                <span className="text-emerald-300">₹</span>
                <input
                  type="number"
                  min="500"
                  max="1000000"
                  value={monthlySIP}
                  onChange={(e) =>
                    setMonthlySIP(
                      Math.min(
                        1000000,
                        Math.max(500, Number(e.target.value) || 500)
                      )
                    )
                  }
                  className="w-full bg-transparent px-3 py-3 text-lg font-semibold text-white outline-none"
                />
              </div>

              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                value={Math.min(monthlySIP, 100000)}
                onChange={(e) => setMonthlySIP(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />

              <div className="flex justify-between text-xs text-emerald-100/40">
                <span>₹500</span>
                <span>₹1,00,000</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-50">
                <Percent className="h-4 w-4 text-emerald-400" />
                Annual SIP step-up
              </label>

              <div className="rounded-xl border border-emerald-400/15 bg-[#06130f]/80 px-4 py-3">
                <span className="text-lg font-semibold text-emerald-300">
                  {stepUp}%
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={stepUp}
                onChange={(e) => setStepUp(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />

              <div className="flex justify-between text-xs text-emerald-100/40">
                <span>0%</span>
                <span>30%</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-50">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                Expected annual return
              </label>

              <div className="rounded-xl border border-emerald-400/15 bg-[#06130f]/80 px-4 py-3">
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
              <label className="flex items-center gap-2 text-sm font-medium text-emerald-50">
                <CalendarDays className="h-4 w-4 text-emerald-400" />
                Investment duration
              </label>

              <div className="rounded-xl border border-emerald-400/15 bg-[#06130f]/80 px-4 py-3">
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
            <div className="rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/15 to-[#0b211a]/90 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl md:p-8">
              <p className="text-sm font-medium text-emerald-100/60">
                Estimated maturity value
              </p>

              <h2 className="mt-3 break-words text-3xl font-bold tracking-tight text-emerald-300 md:text-5xl">
                {formatINR(result.maturity)}
              </h2>

              <p className="mt-3 text-sm text-emerald-100/50">
                Estimated value after {years} years of step-up investing.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-400/15 bg-[#071811]/80 p-4">
                  <div className="flex items-center gap-2 text-sm text-emerald-100/50">
                    <Wallet className="h-4 w-4" />
                    Total invested
                  </div>

                  <p className="mt-2 text-xl font-bold text-white">
                    {formatINR(result.invested)}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-400/15 bg-[#071811]/80 p-4">
                  <div className="flex items-center gap-2 text-sm text-emerald-100/50">
                    <TrendingUp className="h-4 w-4" />
                    Estimated profit
                  </div>

                  <p className="mt-2 text-xl font-bold text-emerald-300">
                    {formatINR(result.profit)}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-400/15 bg-[#071811]/80 p-4 sm:col-span-2">
                  <p className="text-sm text-emerald-100/50">
                    Monthly SIP in final year
                  </p>

                  <p className="mt-2 text-xl font-bold text-white">
                    {formatINR(result.finalSIP)}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-emerald-400" />
                <h2 className="text-xl font-semibold">Year-wise growth</h2>
              </div>

              <p className="mt-1 text-sm text-emerald-100/45">
                Your estimated portfolio value at the end of each year
              </p>

              <div className="mt-6 max-h-[520px] space-y-4 overflow-y-auto pr-2">
                {result.yearlyGrowth.map((item) => (
                  <div key={item.year} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-emerald-100/50">
                        Year {item.year}
                      </span>

                      <span className="font-semibold text-emerald-200">
                        {formatINR(item.value)}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-emerald-950/80">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300 shadow-lg shadow-emerald-400/20 transition-all duration-500"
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

        <section className="space-y-6">
          <div className="rounded-2xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-2xl font-bold">What is a Step-up SIP?</h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              A Step-up SIP is a systematic investment plan in which you
              increase your monthly investment by a fixed percentage or
              amount at regular intervals, usually every year.
            </p>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              For example, if you start with ₹5,000 per month and choose a
              10% annual step-up, your monthly SIP becomes ₹5,500 in the
              second year and ₹6,050 in the third year.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-2xl font-bold">
              How does an annual step-up work?
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              Your monthly contribution increases at the beginning of each
              new investment year. This can help you gradually invest more
              as your income grows.
            </p>
            <p className="mt-3 text-sm leading-7 text-emerald-100/55">
              The calculator estimates your portfolio by adding monthly
              contributions and applying the assumed monthly return. Actual
              market-linked returns will fluctuate.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-2xl font-bold">
              Step-up SIP vs Regular SIP
            </h2>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-emerald-400/15">
                    <th className="py-3 pr-4">Feature</th>
                    <th className="py-3 pr-4">Regular SIP</th>
                    <th className="py-3">Step-up SIP</th>
                  </tr>
                </thead>

                <tbody className="text-emerald-100/55">
                  <tr className="border-b border-emerald-400/10">
                    <td className="py-3 pr-4 font-medium text-white">
                      Contribution
                    </td>
                    <td className="py-3 pr-4">Usually stays fixed</td>
                    <td className="py-3">Increases periodically</td>
                  </tr>

                  <tr className="border-b border-emerald-400/10">
                    <td className="py-3 pr-4 font-medium text-white">
                      Income growth
                    </td>
                    <td className="py-3 pr-4">
                      No automatic adjustment
                    </td>
                    <td className="py-3">
                      Can align with salary growth
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3 pr-4 font-medium text-white">
                      Investment amount
                    </td>
                    <td className="py-3 pr-4">More predictable</td>
                    <td className="py-3">Grows over time</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-2xl font-bold">
              Benefits of a Step-up SIP
            </h2>

            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-emerald-100/55">
              <li>Helps increase investments as your income rises.</li>
              <li>Encourages disciplined and long-term investing.</li>
              <li>May help you work towards long-term financial goals.</li>
              <li>
                Can increase your invested amount without a large initial
                contribution.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-2xl font-bold">
              Things to consider before choosing a step-up
            </h2>

            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-emerald-100/55">
              <li>
                Choose a step-up percentage that fits your expected income
                growth.
              </li>
              <li>
                Keep enough money aside for essential expenses and
                emergencies.
              </li>
              <li>
                Review your SIP amount when your financial situation
                changes.
              </li>
              <li>
                Do not assume higher contributions guarantee higher
                returns.
              </li>
              <li>
                Remember that mutual fund investments are subject to market
                risks.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-[#0b211a]/85 p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-2xl font-bold">
              Frequently asked questions
            </h2>

            <div className="mt-4 divide-y divide-emerald-400/10">
              {[
                {
                  q: "What is a good annual SIP step-up percentage?",
                  a: "There is no universal ideal percentage. Choose an increase that is affordable and realistic for your income.",
                },
                {
                  q: "Can I change my step-up percentage?",
                  a: "Many mutual fund platforms allow you to modify or create a new SIP with a different contribution. Check the terms of your platform.",
                },
                {
                  q: "Does a Step-up SIP guarantee higher returns?",
                  a: "No. Increasing your contribution increases the amount invested, but market-linked returns are never guaranteed.",
                },
                {
                  q: "Is Step-up SIP suitable for salaried people?",
                  a: "It can be useful for people whose income grows over time, provided the higher contributions remain affordable.",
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

          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5 backdrop-blur-xl sm:p-7">
            <h2 className="font-bold text-white">
              Explore more investment calculators
            </h2>

            <p className="mt-2 text-sm text-emerald-100/55">
              Explore other ways to plan and estimate your investments.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/calculators/sip-calculator"
                className="rounded-lg border border-emerald-400/20 bg-[#0b211a] px-4 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-400/10"
              >
                SIP Calculator
              </Link>

              <Link
                to="/calculators/lumpsum-calculator"
                className="rounded-lg border border-emerald-400/20 bg-[#0b211a] px-4 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-400/10"
              >
                Lumpsum Calculator
              </Link>

              <Link
                to="/calculators/compound-interest-calculator"
                className="rounded-lg border border-emerald-400/20 bg-[#0b211a] px-4 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-400/10"
              >
                Compound Interest Calculator
              </Link>
            </div>
          </div>
        </section>

        <section className="flex gap-3 rounded-2xl border border-emerald-400/15 bg-[#0b211a]/85 p-5 text-sm leading-6 text-emerald-100/55 backdrop-blur-xl">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p>
            <strong className="text-white">Disclaimer:</strong> This
            calculator provides an illustrative estimate using monthly
            compounding. SIP returns are market-linked and not guaranteed.
            Actual returns may vary. This is not investment advice.
          </p>
        </section>
      </div>
    </main>
  );
}

