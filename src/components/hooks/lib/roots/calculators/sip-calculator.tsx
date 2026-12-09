
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { calculateSip, formatINR } from "../../Finance/calculations";
import SipInvestmentAnimation from "../../../../Rupeewise/SipInvestmentAnimation";

export const Route = createFileRoute("/calculators/sip-calculator")({
  component: SipCalculator,
});

function SipCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [duration, setDuration] = useState(10);
  const [stepUp, setStepUp] = useState(0);

  const result = calculateSip(monthlyInvestment, annualReturn, duration, stepUp);

  const investedPercentage =
    result.finalCorpus > 0
      ? (result.totalInvested / result.finalCorpus) * 100
      : 0;

  const returnsPercentage = 100 - investedPercentage;

  const reset = () => {
    setMonthlyInvestment(5000);
    setAnnualReturn(12);
    setDuration(10);
    setStepUp(0);
  };

  const inputClass =
    "w-full accent-emerald-400 cursor-pointer";

  const cardClass =
    "rounded-2xl border border-emerald-500/20 bg-slate-900/85 p-5 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-6";

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#06130f] px-4 py-10 text-white sm:px-6 lg:px-8">
      <SipInvestmentAnimation />

      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-transparent via-[#06130f]/10 to-[#06130f]/80" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-widest text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            INVESTMENT & WEALTH BUILDING
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            SIP <span className="text-emerald-400">Calculator</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Build your wealth one investment at a time. Discover how regular
            monthly investments and compounding can grow your money over time.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className={cardClass}>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-emerald-400">
                  YOUR INVESTMENT
                </p>
                <h2 className="mt-2 text-xl font-bold">Investment details</h2>
              </div>

              <button
                onClick={reset}
                className="rounded-lg border border-emerald-500/30 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/10"
              >
                Reset
              </button>
            </div>

            <div className="space-y-8">
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <label className="text-sm text-slate-300">
                    Monthly investment
                  </label>
                  <span className="font-bold text-emerald-300">
                    {formatINR(monthlyInvestment)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={monthlyInvestment}
                  onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                  className={inputClass}
                />
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>₹500</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <label className="text-sm text-slate-300">
                    Expected annual return
                  </label>
                  <span className="font-bold text-emerald-300">
                    {annualReturn}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="0.5"
                  value={annualReturn}
                  onChange={(e) => setAnnualReturn(Number(e.target.value))}
                  className={inputClass}
                />
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>1%</span>
                  <span>30%</span>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <label className="text-sm text-slate-300">
                    Investment duration
                  </label>
                  <span className="font-bold text-emerald-300">
                    {duration} years
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className={inputClass}
                />
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>1 year</span>
                  <span>40 years</span>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <label className="text-sm text-slate-300">
                    Annual SIP step-up
                  </label>
                  <span className="font-bold text-emerald-300">
                    {stepUp}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={stepUp}
                  onChange={(e) => setStepUp(Number(e.target.value))}
                  className={inputClass}
                />
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>0%</span>
                  <span>25%</span>
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-400">
                  Increase your monthly SIP every year by this percentage.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-950/95 via-emerald-900/80 to-slate-900/95 p-6 shadow-2xl shadow-emerald-950/30 sm:p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />

              <p className="relative text-sm font-medium text-emerald-300">
                Estimated investment value
              </p>

              <h2 className="relative mt-3 break-words text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {formatINR(result.finalCorpus)}
              </h2>

              <p className="relative mt-3 text-sm text-emerald-200/80">
                Potential value after {duration} years
              </p>

              <div className="relative mt-7 flex items-center gap-2 text-xs text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Compounding projection
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className={cardClass}>
                <p className="text-sm text-slate-400">Total invested</p>
                <p className="mt-3 break-words text-xl font-bold text-white">
                  {formatINR(result.totalInvested)}
                </p>
              </div>

              <div className={cardClass}>
                <p className="text-sm text-slate-400">Estimated returns</p>
                <p className="mt-3 break-words text-xl font-bold text-emerald-400">
                  {formatINR(result.estimatedReturns)}
                </p>
              </div>
            </div>

            <div className={cardClass}>
              <h3 className="font-semibold text-white">Investment breakdown</h3>

              <div className="mt-5 flex h-4 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="bg-slate-500 transition-all duration-500"
                  style={{ width: `${investedPercentage}%` }}
                />
                <div
                  className="bg-emerald-400 transition-all duration-500"
                  style={{ width: `${returnsPercentage}%` }}
                />
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-300">
                    <span className="h-3 w-3 rounded-sm bg-slate-500" />
                    Amount invested
                  </span>
                  <strong>{investedPercentage.toFixed(1)}%</strong>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-300">
                    <span className="h-3 w-3 rounded-sm bg-emerald-400" />
                    Estimated returns
                  </span>
                  <strong className="text-emerald-300">
                    {returnsPercentage.toFixed(1)}%
                  </strong>
                </div>
              </div>
            </div>

            <div className={cardClass}>
              <h3 className="font-semibold text-white">
                Year-wise investment growth
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Estimated corpus at the end of each year
              </p>

              <div className="mt-6 max-h-80 space-y-4 overflow-y-auto pr-2">
                {result.yearlyGrowth.map((item) => {
                  const width =
                    result.finalCorpus > 0
                      ? (item.corpus / result.finalCorpus) * 100
                      : 0;

                  return (
                    <div key={item.year}>
                      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-400">
                          Year {item.year}
                        </span>
                        <strong className="text-slate-200">
                          {formatINR(item.corpus)}
                        </strong>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-700 to-emerald-400 transition-all duration-700"
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        <section className="mt-10 space-y-6">
          <div className={cardClass}>
            <h2 className="text-xl font-bold text-white">How does SIP work?</h2>
            <p className="mt-3 leading-7 text-slate-300">
              A Systematic Investment Plan (SIP) allows you to invest a fixed
              amount in a mutual fund at regular intervals, usually monthly.
              Your money purchases mutual fund units at the prevailing NAV.
              Over time, your investment value changes with the market.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Choose an amount",
                  description: "Decide how much you want to invest regularly.",
                },
                {
                  title: "Invest periodically",
                  description: "Your selected amount buys mutual fund units.",
                },
                {
                  title: "Stay invested",
                  description: "Your investment may grow or fall with markets.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-emerald-500/15 bg-slate-800/70 p-4"
                >
                  <span className="text-sm font-semibold text-emerald-400">
                    STEP 0{index + 1}
                  </span>
                  <h3 className="mt-2 font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="text-xl font-bold text-white">
              Understanding your SIP returns
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              SIP investing can benefit from rupee cost averaging. When NAV is
              lower, the same investment amount buys more units; when NAV is
              higher, it buys fewer units. This does not guarantee profits or
              protect you from market losses.
            </p>

            <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-950/50 p-4">
              <h3 className="font-semibold text-emerald-300">
                Example: ₹5,000 monthly SIP
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                If you invest ₹5,000 every month, you invest ₹60,000 over one
                year. The number of mutual fund units you receive each month
                depends on that month's NAV.
              </p>
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="text-xl font-bold text-white">
              Direct Plan vs Regular Plan
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-800/70 p-4">
                <h3 className="font-semibold text-white">Direct Plan</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Invest directly with the mutual fund house or an authorised
                  platform, without a distributor commission.
                </p>
              </div>

              <div className="rounded-xl bg-slate-800/70 p-4">
                <h3 className="font-semibold text-white">Regular Plan</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Invest through a distributor or intermediary. The expense
                  ratio generally includes distribution-related costs.
                </p>
              </div>
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="text-xl font-bold text-white">
              Things to know before starting a SIP
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
              <li>Mutual fund returns are market-linked, not guaranteed.</li>
              <li>Choose a fund based on your goals and risk tolerance.</li>
              <li>Check the fund's expense ratio and riskometer.</li>
              <li>Equity funds may experience significant short-term losses.</li>
              <li>
                Review your investment periodically rather than reacting to
                every market movement.
              </li>
            </ul>
          </div>

          <div className={cardClass}>
            <h2 className="text-xl font-bold text-white">
              Frequently asked questions
            </h2>

            <div className="mt-4 divide-y divide-slate-700">
              {[
                {
                  q: "Is SIP a type of mutual fund?",
                  a: "No. SIP is a method of investing regularly in a mutual fund. The mutual fund is the investment product.",
                },
                {
                  q: "Can I lose money in SIP?",
                  a: "Yes. Mutual funds are subject to market risks, and your investment value can fall.",
                },
                {
                  q: "Can I stop or pause my SIP?",
                  a: "Depending on the fund house and platform, you can usually cancel or pause future instalments. Check the applicable terms.",
                },
                {
                  q: "Is a higher SIP return guaranteed?",
                  a: "No. The return entered in this calculator is only an assumption for estimation.",
                },
                {
                  q: "What is rupee cost averaging?",
                  a: "It means buying more units when NAV is low and fewer units when NAV is high through a fixed periodic investment.",
                },
                {
                  q: "Should I choose Direct or Regular Plan?",
                  a: "It depends on whether you need distributor or advisory support and are comfortable making investment decisions yourself.",
                },
              ].map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-200">
                    {item.q}
                    <span className="text-xl text-emerald-400 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/70 p-5 sm:p-7">
            <h2 className="font-bold text-emerald-300">
              Explore more investment calculators
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Compare different ways to estimate your investment growth.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/calculators/lumpsum-calculator"
                className="rounded-lg border border-emerald-400/30 bg-slate-900 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:bg-emerald-900"
              >
                Lumpsum Calculator
              </Link>

              <Link
                to="/calculators/step-up-sip-calculator"
                className="rounded-lg border border-emerald-400/30 bg-slate-900 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:bg-emerald-900"
              >
                Step-up SIP Calculator
              </Link>

              <Link
                to="/calculators/compound-interest-calculator"
                className="rounded-lg border border-emerald-400/30 bg-slate-900 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:bg-emerald-900"
              >
                Compound Interest Calculator
              </Link>
            </div>
          </div>
        </section>

        <p className="mt-8 text-xs leading-5 text-slate-500">
          Disclaimer: SIP returns are market-linked and not guaranteed. This
          calculator provides an illustration based on a fixed assumed annual
          return. Actual investment values may vary.
        </p>
      </div>
    </main>
  );
}

