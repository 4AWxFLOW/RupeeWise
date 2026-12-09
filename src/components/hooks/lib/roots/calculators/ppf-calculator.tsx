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

import PPFGrowthAnimation from "../../../../Rupeewise/PPFGrowthAnimation";

export const Route = createFileRoute("/calculators/ppf-calculator")({
  component: PPFCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const glassCard =
  "rounded-3xl border border-emerald-300/20 bg-[#071b17]/30 p-6 shadow-xl shadow-black/20 backdrop-blur-md transition-all duration-300 hover:border-emerald-300/40 hover:bg-[#09231c]/40 md:p-8";

function PPFCalculator() {
  const [yearlyInvestment, setYearlyInvestment] = useState(150000);
  const [rate, setRate] = useState(7.1);
  const [years, setYears] = useState(15);

  const result = useMemo(() => {
    let balance = 0;
    let totalInvested = 0;

    const yearlyGrowth: {
      year: number;
      value: number;
      invested: number;
    }[] = [];

    for (let year = 1; year <= years; year++) {
      balance += yearlyInvestment;
      totalInvested += yearlyInvestment;
      balance *= 1 + rate / 100;

      yearlyGrowth.push({
        year,
        value: balance,
        invested: totalInvested,
      });
    }

    return {
      maturity: balance,
      invested: totalInvested,
      interest: balance - totalInvested,
      yearlyGrowth,
    };
  }, [yearlyInvestment, rate, years]);

  const maxValue = Math.max(
    ...result.yearlyGrowth.map((item) => item.value),
    1
  );

  const reset = () => {
    setYearlyInvestment(150000);
    setRate(7.1);
    setYears(15);
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#06130f] px-4 py-8 text-white md:px-8">
      <PPFGrowthAnimation />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#06130f]/10 via-[#06130f]/20 to-[#06130f]/45" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        <Link
          to="/calculators"
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/20 bg-[#071b17]/30 px-4 py-2 text-sm text-emerald-100 backdrop-blur-md transition hover:bg-emerald-400/10"
        >
          <ArrowLeft size={16} />
          Back to Calculators
        </Link>

        <header className="space-y-3 py-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-300 shadow-lg shadow-emerald-500/10">
            <Landmark size={32} />
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Long-Term Wealth Planning
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            PPF <span className="text-emerald-300">Calculator</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-emerald-50/80 md:text-base">
            Estimate your Public Provident Fund maturity amount, total
            investment and potential interest with our interactive calculator.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className={glassCard}>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Investment Details</h2>
                <p className="mt-1 text-sm text-emerald-100/60">
                  Adjust values to estimate your PPF returns
                </p>
              </div>

              <button
                onClick={reset}
                className="flex items-center gap-2 rounded-xl border border-emerald-300/20 px-3 py-2 text-sm text-emerald-200 transition hover:bg-emerald-400/10"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            <div className="space-y-8">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm text-emerald-100/80">
                    Yearly Investment
                  </label>
                  <span className="text-xl font-bold text-emerald-300">
                    {formatINR(yearlyInvestment)}
                  </span>
                </div>

                <input
                  type="number"
                  min="500"
                  max="150000"
                  value={yearlyInvestment}
                  onChange={(e) =>
                    setYearlyInvestment(
                      Math.min(150000, Math.max(500, Number(e.target.value) || 500))
                    )
                  }
                  className="w-full rounded-xl border border-emerald-300/20 bg-black/30 px-4 py-3 text-white outline-none focus:border-emerald-300"
                />

                <input
                  type="range"
                  min="500"
                  max="150000"
                  step="500"
                  value={yearlyInvestment}
                  onChange={(e) => setYearlyInvestment(Number(e.target.value))}
                  className="mt-4 w-full accent-emerald-400"
                />

                <div className="flex justify-between text-xs text-emerald-100/50">
                  <span>₹500</span>
                  <span>₹1,50,000</span>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm text-emerald-100/80">
                    Annual Interest Rate
                  </label>
                  <span className="text-xl font-bold text-emerald-300">
                    {rate.toFixed(1)}%
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="12"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />

                <div className="flex justify-between text-xs text-emerald-100/50">
                  <span>1%</span>
                  <span>12%</span>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm text-emerald-100/80">
                    Investment Period
                  </label>
                  <span className="text-xl font-bold text-emerald-300">
                    {years} Years
                  </span>
                </div>

                <input
                  type="range"
                  min="15"
                  max="50"
                  step="5"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />

                <div className="flex justify-between text-xs text-emerald-100/50">
                  <span>15 Years</span>
                  <span>50 Years</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-emerald-300/30 bg-[#09231c]/35 p-7 shadow-2xl shadow-emerald-950/30 backdrop-blur-md md:p-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-emerald-400/15 p-3 text-emerald-300">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-sm text-emerald-100/60">
                    Estimated Maturity Value
                  </p>
                  <h2 className="text-3xl font-black text-emerald-300 md:text-4xl">
                    {formatINR(result.maturity)}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs text-emerald-100/60">
                    Total Investment
                  </p>
                  <p className="mt-2 text-lg font-bold">
                    {formatINR(result.invested)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs text-emerald-100/60">
                    Estimated Interest
                  </p>
                  <p className="mt-2 text-lg font-bold text-emerald-300">
                    {formatINR(result.interest)}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-100/60">Invested Amount</span>
                  <span>{formatINR(result.invested)}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-black/40">
                  <div
                    className="h-full rounded-full bg-emerald-400"
                    style={{
                      width: `${(result.invested / result.maturity) * 100}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-100/60">Interest Earned</span>
                  <span className="text-emerald-300">
                    {formatINR(result.interest)}
                  </span>
                </div>
              </div>
            </div>

            <div className={glassCard}>
              <div className="mb-5 flex items-center gap-3">
                <CalendarDays className="text-emerald-300" size={22} />
                <h3 className="text-lg font-bold">Yearly Growth</h3>
              </div>

              <div className="max-h-72 space-y-4 overflow-y-auto pr-2">
                {result.yearlyGrowth.map((item) => (
                  <div key={item.year}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-emerald-100/70">
                        Year {item.year}
                      </span>
                      <span className="font-semibold">
                        {formatINR(item.value)}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-black/40">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300"
                        style={{
                          width: `${(item.value / maxValue) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={glassCard}>
          <div className="mb-5 flex items-center gap-3">
            <Info className="text-emerald-300" size={23} />
            <h2 className="text-2xl font-bold">What is PPF?</h2>
          </div>
          <p className="leading-8 text-emerald-50/85">
            Public Provident Fund (PPF) is a government-backed long-term savings
            scheme in India. It is designed to encourage disciplined savings
            while offering interest at a rate notified by the government.
            PPF has a standard maturity period of 15 years and is commonly used
            for long-term financial goals.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-5 text-2xl font-bold">
            PPF Deposit Rules and Limits
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["Minimum deposit", "₹500 per financial year"],
              ["Maximum deposit", "₹1,50,000 per financial year"],
              ["Deposit frequency", "One or multiple deposits"],
              ["Account duration", "15 years initially"],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-emerald-300/15 bg-black/15 p-5"
              >
                <p className="font-semibold text-emerald-300">{title}</p>
                <p className="mt-2 text-sm text-emerald-50/75">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">
            PPF Tenure and Extension Rules
          </h2>
          <p className="leading-8 text-emerald-50/85">
            A PPF account generally matures after 15 years, excluding the year
            in which the account was opened. After maturity, eligible account
            holders can continue the account in blocks of five years, with or
            without making further contributions, subject to applicable rules.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">
            How is PPF Interest Calculated?
          </h2>
          <p className="leading-8 text-emerald-50/85">
            PPF interest is calculated monthly on the lowest balance in the
            account between the close of the fifth day and the end of each
            month. Interest is credited to the account annually. Depositing
            money early in the month can help maximise the balance considered
            for that month's interest calculation.
          </p>
          <div className="mt-5 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-5">
            <p className="font-semibold text-emerald-300">
              Important calculation note
            </p>
            <p className="mt-2 text-sm leading-7 text-emerald-50/75">
              This calculator uses a simplified annual-compounding estimate.
              Actual PPF interest depends on monthly balances, deposit dates
              and the rates notified by the government.
            </p>
          </div>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">
            PPF Tax Benefits: EEE Status
          </h2>
          <p className="leading-8 text-emerald-50/85">
            PPF is commonly described as an Exempt-Exempt-Exempt (EEE) scheme.
            Eligible contributions may qualify for deduction under Section
            80C, subject to applicable tax-regime rules and limits. Interest
            earned and eligible maturity proceeds are generally tax-exempt
            under current provisions.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">
            Partial Withdrawal and Premature Closure
          </h2>
          <p className="leading-8 text-emerald-50/85">
            Partial withdrawals are permitted after the prescribed period and
            are subject to scheme limits. Premature closure is permitted only
            in specified circumstances and subject to applicable conditions
            and penalties. Check the latest PPF rules with your bank or post
            office before making a withdrawal decision.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-6 text-2xl font-bold">
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">
            {[
              [
                "What is the minimum PPF investment?",
                "The minimum contribution is ₹500 in a financial year.",
              ],
              [
                "What is the maximum PPF investment?",
                "The maximum permitted contribution is ₹1,50,000 per financial year.",
              ],
              [
                "Can I invest monthly in PPF?",
                "Yes. You can make deposits in multiple instalments, subject to the annual limit.",
              ],
              [
                "Can I withdraw money before 15 years?",
                "Partial withdrawals may be allowed after the prescribed period, subject to scheme rules.",
              ],
              [
                "Is PPF interest guaranteed?",
                "The scheme is government-backed, but its notified interest rate can change over time.",
              ],
            ].map(([question, answer]) => (
              <div
                key={question}
                className="border-b border-emerald-300/15 pb-5 last:border-0"
              >
                <h3 className="font-semibold text-emerald-200">{question}</h3>
                <p className="mt-2 text-sm leading-7 text-emerald-50/75">
                  {answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={glassCard}>
          <h2 className="mb-5 text-2xl font-bold">Explore More Calculators</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: "FD Calculator",
                description: "Estimate fixed deposit returns.",
                to: "/calculators/fd-calculator",
              },
              {
                name: "RD Calculator",
                description: "Calculate recurring deposit maturity.",
                to: "/calculators/rd-calculator",
              },
              {
                name: "Compound Interest",
                description: "Understand the power of compounding.",
                to: "/calculators/compound-interest-calculator",
              },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className="rounded-2xl border border-emerald-300/20 bg-black/15 p-5 transition hover:-translate-y-1 hover:border-emerald-300/50 hover:bg-emerald-400/10"
              >
                <h3 className="font-bold text-emerald-300">{item.name}</h3>
                <p className="mt-2 text-sm text-emerald-50/65">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <footer className="rounded-2xl border border-emerald-300/15 bg-black/20 p-5 text-center text-xs leading-6 text-emerald-100/55 backdrop-blur-md">
          <div className="mb-2 flex items-center justify-center gap-2 text-emerald-300">
            <IndianRupee size={15} />
            <Wallet size={15} />
          </div>
          <p>
            Disclaimer: This calculator provides an illustrative estimate,
            not an official PPF maturity calculation or financial advice.
            Actual returns depend on government-notified interest rates,
            deposit dates, account balances and applicable scheme rules.
          </p>
        </footer>
      </div>
    </main>
  );
}
