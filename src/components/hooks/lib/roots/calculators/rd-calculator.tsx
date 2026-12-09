import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarDays,
  Wallet,
  TrendingUp,
  RotateCcw,
  Info,
  IndianRupee,
  Landmark,
} from "lucide-react";

import RDGrowthAnimation from "../../../../Rupeewise/RDGrowthAnimation";

export const Route = createFileRoute("/calculators/rd-calculator")({
  component: RDCalculator,
});

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const glassCard =
  "rounded-3xl border border-emerald-300/20 bg-[#071b17]/55 p-6 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:border-emerald-300/40 hover:bg-[#09231c]/65 md:p-8";

function RDCalculator() {
  const [monthlyDeposit, setMonthlyDeposit] = useState(5000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);

  const results = useMemo(() => {
    const quarterlyRate = rate / 100 / 4;
    const totalMonths = years * 12;

    let corpus = 0;
    let totalInvested = 0;

    const yearlyGrowth: {
      year: number;
      value: number;
      invested: number;
    }[] = [];

    for (let month = 1; month <= totalMonths; month++) {
      corpus += monthlyDeposit;
      totalInvested += monthlyDeposit;

      if (month % 3 === 0) {
        corpus *= 1 + quarterlyRate;
      }

      if (month % 12 === 0) {
        yearlyGrowth.push({
          year: month / 12,
          value: corpus,
          invested: totalInvested,
        });
      }
    }

    return {
      maturity: corpus,
      invested: totalInvested,
      interest: corpus - totalInvested,
      yearlyGrowth,
    };
  }, [monthlyDeposit, rate, years]);

  const maxValue = Math.max(
    ...results.yearlyGrowth.map((item) => item.value),
    1
  );

  const reset = () => {
    setMonthlyDeposit(5000);
    setRate(7);
    setYears(5);
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#06130f] px-4 py-8 text-white md:px-8">
      <RDGrowthAnimation />

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#06130f]/20 via-[#06130f]/35 to-[#06130f]/70" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-950/50 px-4 py-2 text-sm text-emerald-100 backdrop-blur-md transition hover:bg-emerald-900/60"
        >
          <ArrowLeft size={16} />
          Back to Calculators
        </Link>

        <section className="space-y-4 py-8 text-center md:py-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-300 shadow-lg shadow-emerald-500/10">
            <CalendarDays size={32} />
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Recurring Deposit Calculator
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            Grow Your Savings
            <span className="block text-emerald-300">Every Single Month</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-emerald-50/70 md:text-base">
            Calculate your RD maturity amount, total investment and interest
            earned with regular monthly deposits.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className={glassCard}>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">RD Investment Details</h2>
                <p className="mt-1 text-sm text-emerald-100/60">
                  Adjust your monthly savings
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
                  <label className="text-sm text-emerald-100/70">
                    Monthly Deposit
                  </label>
                  <span className="text-xl font-bold text-emerald-300">
                    {formatINR(monthlyDeposit)}
                  </span>
                </div>

                <input
                  type="number"
                  min={100}
                  max={1000000}
                  step={100}
                  value={monthlyDeposit}
                  onChange={(e) =>
                    setMonthlyDeposit(
                      Math.min(1000000, Math.max(100, Number(e.target.value) || 100))
                    )
                  }
                  className="w-full rounded-xl border border-emerald-300/20 bg-black/30 px-4 py-3 text-lg font-semibold text-white outline-none focus:border-emerald-300"
                />

                <input
                  type="range"
                  min="100"
                  max="100000"
                  step="100"
                  value={Math.min(monthlyDeposit, 100000)}
                  onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                  className="mt-4 w-full accent-emerald-400"
                />

                <div className="flex justify-between text-xs text-emerald-100/50">
                  <span>₹100</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <div>
                <div className="mb-3 flex justify-between">
                  <label className="text-sm text-emerald-100/70">
                    Annual Interest Rate
                  </label>
                  <span className="text-xl font-bold text-emerald-300">
                    {rate.toFixed(1)}%
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="15"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />

                <div className="flex justify-between text-xs text-emerald-100/50">
                  <span>1%</span>
                  <span>15%</span>
                </div>
              </div>

              <div>
                <div className="mb-3 flex justify-between">
                  <label className="text-sm text-emerald-100/70">
                    Investment Period
                  </label>
                  <span className="text-xl font-bold text-emerald-300">
                    {years} Years
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />

                <div className="flex justify-between text-xs text-emerald-100/50">
                  <span>1 Year</span>
                  <span>10 Years</span>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-4">
                <Info className="mt-0.5 shrink-0 text-emerald-300" size={18} />
                <p className="text-xs leading-6 text-emerald-100/70">
                  This calculator uses an illustrative quarterly compounding
                  model. Actual bank RD calculations and maturity amounts may
                  differ according to the institution's rules.
                </p>
              </div>
            </div>
          </div>

          <div className={`${glassCard} flex flex-col justify-between`}>
            <div>
              <p className="text-sm font-medium text-emerald-100/60">
                Estimated Maturity Value
              </p>

              <h2 className="mt-3 break-words text-4xl font-black text-emerald-300 md:text-5xl">
                {formatINR(results.maturity)}
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
                  <div className="mb-3 flex items-center gap-2 text-sm text-emerald-100/60">
                    <Wallet size={17} />
                    Total Deposited
                  </div>
                  <p className="text-2xl font-bold">
                    {formatINR(results.invested)}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-5">
                  <div className="mb-3 flex items-center gap-2 text-sm text-emerald-100/60">
                    <TrendingUp size={17} />
                    Interest Earned
                  </div>
                  <p className="text-2xl font-bold text-emerald-300">
                    {formatINR(results.interest)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-emerald-100/70">
                  Investment Breakdown
                </span>
                <span className="text-xs text-emerald-100/50">
                  At maturity
                </span>
              </div>

              <div className="flex h-4 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-emerald-400"
                  style={{
                    width: `${(results.invested / results.maturity) * 100}%`,
                  }}
                />
                <div className="h-full flex-1 bg-amber-400" />
              </div>

              <div className="mt-4 flex flex-wrap gap-5 text-xs">
                <span className="flex items-center gap-2 text-emerald-100/70">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Deposits
                </span>
                <span className="flex items-center gap-2 text-emerald-100/70">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  Interest
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className={glassCard}>
          <div className="mb-7">
            <h2 className="text-2xl font-bold">Year-wise Growth</h2>
            <p className="mt-2 text-sm text-emerald-100/60">
              See how your recurring deposits grow over time.
            </p>
          </div>

          <div className="space-y-5">
            {results.yearlyGrowth.map((item) => (
              <div key={item.year}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="font-semibold text-emerald-100">
                    Year {item.year}
                  </span>
                  <span className="font-bold text-emerald-300">
                    {formatINR(item.value)}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-black/40">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300 transition-all duration-700"
                    style={{
                      width: `${(item.value / maxValue) * 100}%`,
                    }}
                  />
                </div>

                <p className="mt-1 text-xs text-emerald-100/40">
                  Deposited: {formatINR(item.invested)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">
            What is a Recurring Deposit (RD)?
          </h2>
          <p className="leading-8 text-emerald-50/75">
            A Recurring Deposit is a savings scheme offered by banks and
            financial institutions. You deposit a fixed amount every month for
            a selected tenure and earn interest on your accumulated savings.
            It helps build a disciplined saving habit without requiring a
            large initial investment.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">How does an RD work?</h2>
          <p className="mb-6 leading-8 text-emerald-50/75">
            You choose a monthly deposit, interest rate and tenure. Every month,
            you deposit the selected amount. The bank calculates interest
            according to its RD rules and pays the maturity amount at the end
            of the tenure.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose Deposit",
                description: "Select an affordable monthly contribution.",
              },
              {
                number: "02",
                title: "Save Regularly",
                description: "Make your monthly deposits on time.",
              },
              {
                number: "03",
                title: "Receive Maturity",
                description: "Get your accumulated deposit and interest.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-emerald-300/15 bg-black/25 p-5"
              >
                <span className="text-sm font-bold text-emerald-300">
                  {step.number}
                </span>
                <h3 className="mt-3 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-emerald-100/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={glassCard}>
          <h2 className="mb-5 text-2xl font-bold">RD vs FD</h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-emerald-300">
                  <th className="p-3">Feature</th>
                  <th className="p-3">Recurring Deposit</th>
                  <th className="p-3">Fixed Deposit</th>
                </tr>
              </thead>
              <tbody className="text-emerald-50/75">
                {[
                  ["Investment", "Monthly deposits", "One-time deposit"],
                  ["Suitable for", "Regular saving", "Lump sum savings"],
                  ["Contribution", "Every month", "At the beginning"],
                  ["Interest", "As per RD terms", "As per FD terms"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-white/5">
                    {row.map((cell) => (
                      <td key={cell} className="p-3">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">
            What happens if you miss an RD instalment?
          </h2>
          <p className="leading-8 text-emerald-50/75">
            Banks may charge a penalty for delayed or missed instalments.
            Repeated missed payments can affect the account and its maturity
            benefits. The penalty and account rules vary by institution, so
            check the terms before opening an RD.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">
            Can you withdraw an RD before maturity?
          </h2>
          <p className="leading-8 text-emerald-50/75">
            Many banks allow premature closure, but a penalty or reduced
            interest rate may apply. The exact amount depends on the bank's
            policy and how long the deposit has remained active.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-4 text-2xl font-bold">Is RD interest taxable?</h2>
          <p className="leading-8 text-emerald-50/75">
            Interest earned on an RD is generally taxable under the applicable
            income tax rules. Tax deduction at source may apply depending on
            the interest amount and current tax provisions. Check the latest
            rules for your financial year.
          </p>
        </section>

        <section className={glassCard}>
          <h2 className="mb-6 text-2xl font-bold">
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">
            {[
              {
                q: "What is the minimum amount for an RD?",
                a: "The minimum monthly deposit depends on the bank or financial institution. Some institutions allow deposits starting from a small amount.",
              },
              {
                q: "Can I increase my RD instalment later?",
                a: "A regular RD generally has a fixed monthly instalment. You may need to open another RD to save an additional amount.",
              },
              {
                q: "Is RD safer than market-linked investments?",
                a: "RD returns are not linked to market movements, but deposits are subject to the institution's terms and applicable deposit insurance limits.",
              },
              {
                q: "Can I open an RD online?",
                a: "Many banks allow eligible customers to open an RD through internet banking or their mobile banking application.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="border-b border-white/10 pb-5 last:border-0"
              >
                <h3 className="font-semibold text-emerald-100">{faq.q}</h3>
                <p className="mt-2 text-sm leading-7 text-emerald-50/60">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={glassCard}>
          <h2 className="mb-5 text-2xl font-bold">Explore More Calculators</h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              to="/calculators/fd-calculator"
              className="rounded-2xl border border-emerald-300/20 bg-black/25 p-5 transition hover:border-emerald-300/50 hover:bg-emerald-400/10"
            >
              <Landmark className="mb-3 text-emerald-300" />
              <h3 className="font-bold">FD Calculator</h3>
              <p className="mt-2 text-xs text-emerald-100/55">
                Calculate fixed deposit returns.
              </p>
            </Link>

            <Link
              to="/calculators/ppf-calculator"
              className="rounded-2xl border border-emerald-300/20 bg-black/25 p-5 transition hover:border-emerald-300/50 hover:bg-emerald-400/10"
            >
              <IndianRupee className="mb-3 text-emerald-300" />
              <h3 className="font-bold">PPF Calculator</h3>
              <p className="mt-2 text-xs text-emerald-100/55">
                Estimate long-term PPF returns.
              </p>
            </Link>

            <Link
              to="/calculators/sip-calculator"
              className="rounded-2xl border border-emerald-300/20 bg-black/25 p-5 transition hover:border-emerald-300/50 hover:bg-emerald-400/10"
            >
              <TrendingUp className="mb-3 text-emerald-300" />
              <h3 className="font-bold">SIP Calculator</h3>
              <p className="mt-2 text-xs text-emerald-100/55">
                Estimate mutual fund SIP growth.
              </p>
            </Link>
          </div>
        </section>

        <footer className="rounded-2xl border border-white/10 bg-black/30 p-5 text-center text-xs leading-6 text-emerald-100/45 backdrop-blur-md">
          Disclaimer: This calculator provides illustrative estimates only.
          Actual RD returns depend on the financial institution, applicable
          interest rates, deposit dates, compounding rules, taxes and other
          terms. Please verify details with your bank before investing.
        </footer>
      </div>
    </main>
  );
}
