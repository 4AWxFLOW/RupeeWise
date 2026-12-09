
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  calculateLoanEmi,
  formatINR,
} from "../../Finance/calculations";
import LoanHouseAnimation from "../../../../Rupeewise/LoanHouseAnimation";

export const Route = createFileRoute("/calculators/loans-emi")({
  component: LoansEmiPage,
});

type LoanType = "Personal Loan" | "Home Loan" | "Car Loan" | "Education Loan";

const lenders = [
  {
    name: "ICICI Bank",
    type: "Personal Loan",
    rate: "10.25% – 16.50%",
    startingRate: 10.25,
    fee: "Processing fee up to 2% + taxes",
    url: "https://www.icici.bank.in/personal-banking/loans/personal-loan/personal-loan-interest-rates",
  },
  {
    name: "SBI",
    type: "Personal Loan",
    rate: "10.00% – 15.00%",
    startingRate: 10,
    fee: "Charges depend on loan scheme",
    url: "https://sbi.co.in/",
  },
  {
    name: "SBI",
    type: "Car Loan",
    rate: "8.40% – 9.35%",
    startingRate: 8.4,
    fee: "Depends on loan scheme",
    url: "https://sbi.bank.in/web/interest-rates/interest-rates/loan-schemes-interest-rates/auto-loans",
  },
  {
    name: "ICICI Bank",
    type: "Car Loan",
    rate: "8.40% onwards",
    startingRate: 8.4,
    fee: "Check bank for applicable charges",
    url: "https://www.icici.bank.in/personal-banking/loans/car-loan/interest-rate",
  },
  {
    name: "HDFC Bank",
    type: "Home Loan",
    rate: "7.90% onwards",
    startingRate: 7.9,
    fee: "Check applicable charges",
    url: "https://www.hdfc.bank.in/interest-rates",
  },
  {
    name: "Axis Bank",
    type: "Home Loan",
    rate: "8.00% onwards",
    startingRate: 8,
    fee: "Check applicable charges",
    url: "https://www.axis.bank.in/loans/home-loan/interest-rates-charges",
  },
  {
    name: "HDFC Bank",
    type: "Car Loan",
    rate: "8.25% onwards",
    startingRate: 8.25,
    fee: "Check applicable charges",
    url: "https://www.hdfc.bank.in/car-loan",
  },
  {
    name: "Axis Bank",
    type: "Car Loan",
    rate: "8.90% onwards",
    startingRate: 8.9,
    fee: "Check applicable charges",
    url: "https://www.axis.bank.in/loans/car-loan/interest-rates-charges",
  },
  {
    name: "HDFC Bank",
    type: "Education Loan",
    rate: "10.50% onwards",
    startingRate: 10.5,
    fee: "Check applicable charges",
    url: "https://www.hdfc.bank.in/education-loan/interest-rates-and-charges",
  },
  {
    name: "Axis Bank",
    type: "Education Loan",
    rate: "13.00% onwards",
    startingRate: 13,
    fee: "Check applicable charges",
    url: "https://www.axis.bank.in/loans/education-loan/interest-rates-charges",
  },
];

const loanTypes: LoanType[] = [
  "Personal Loan",
  "Home Loan",
  "Car Loan",
  "Education Loan",
];

const fieldClass =
  "w-full rounded-xl border border-cyan-300/30 bg-transparent px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-1 focus:ring-cyan-300/40";

const glassCard =
  "rounded-3xl border border-cyan-300/25 bg-transparent p-5 shadow-[0_0_25px_rgba(34,211,238,0.07)] sm:p-7";

export function LoansEmiPage({
  initialLoanType,
}: {
  initialLoanType?: LoanType;
} = {}) {
  const [loanType, setLoanType] = useState<LoanType>(
    initialLoanType ?? "Personal Loan",
  );
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(10.5);
  const [years, setYears] = useState(5);
  const [selectedLender, setSelectedLender] = useState("");

  const result = calculateLoanEmi(amount, rate, years);

  const principalPercent =
    result.totalRepayment > 0
      ? (result.principal / result.totalRepayment) * 100
      : 0;

  const matchingLenders = lenders.filter(
    (lender) => lender.type === loanType,
  );

  function chooseLender(lender: (typeof lenders)[number]) {
    setSelectedLender(lender.name + lender.type);
    setRate(lender.startingRate);
  }

  function resetCalculator() {
    setAmount(1000000);
    setRate(10.5);
    setYears(5);
    setSelectedLender("");
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#071522] px-4 py-8 text-white sm:px-6 lg:px-8">
      <LoanHouseAnimation />

      <div className="relative z-10 mx-auto max-w-7xl space-y-12">
        <a
          href="/calculators"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
        >
          <span>←</span> All calculators
        </a>

        <header className="max-w-3xl py-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
            Loans & EMI
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
            Loan EMI <span className="text-cyan-300">Calculator</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            Plan your next big purchase with confidence. Calculate monthly
            instalments, understand interest costs and explore indicative
            lender rates.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className={glassCard}>
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">
                Loan planner
              </p>
              <h2 className="mt-2 text-2xl font-bold">Calculate your EMI</h2>
              <p className="mt-2 text-sm text-slate-400">
                Adjust the values and see your repayment estimate instantly.
              </p>
            </div>

            <div>
              <label className="mb-3 block text-sm font-semibold text-slate-200">
                Choose loan type
              </label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {loanTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setLoanType(type);
                      setSelectedLender("");
                    }}
                    className={`rounded-xl border px-3 py-3 text-xs font-bold transition sm:text-sm ${
                      loanType === type
                        ? "border-cyan-300 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                        : "border-white/20 text-slate-400 hover:border-cyan-300/60 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm font-semibold text-slate-200">
                  Loan amount
                </label>
                <span className="text-lg font-bold text-cyan-300">
                  {formatINR(amount)}
                </span>
              </div>
              <input
                type="number"
                min="10000"
                max="100000000"
                step="10000"
                value={amount}
                onChange={(e) =>
                  setAmount(Math.max(0, Number(e.target.value)))
                }
                className={fieldClass}
              />
              <input
                type="range"
                min="10000"
                max="10000000"
                step="10000"
                value={Math.min(amount, 10000000)}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-5 w-full accent-cyan-400"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>₹10,000</span>
                <span>₹1 Crore</span>
              </div>
            </div>

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-200">
                  Annual interest rate
                </label>
                <span className="text-lg font-bold text-cyan-300">
                  {rate}%
                </span>
              </div>
              <input
                type="number"
                min="0"
                max="40"
                step="0.1"
                value={rate}
                onChange={(e) =>
                  setRate(Math.max(0, Number(e.target.value)))
                }
                className={fieldClass}
              />
              <input
                type="range"
                min="1"
                max="30"
                step="0.1"
                value={Math.min(30, Math.max(1, rate))}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-5 w-full accent-cyan-400"
              />
            </div>

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-200">
                  Loan tenure
                </label>
                <span className="text-lg font-bold text-cyan-300">
                  {years} {years === 1 ? "year" : "years"}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>1 year</span>
                <span>30 years</span>
              </div>
            </div>

            <button
              onClick={resetCalculator}
              className="mt-8 rounded-xl border border-cyan-300/40 px-5 py-3 text-sm font-bold text-cyan-200 transition hover:border-cyan-200 hover:text-white"
            >
              ↺ Reset calculator
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-emerald-300/30 bg-transparent p-6 shadow-[0_0_35px_rgba(16,185,129,0.08)] sm:p-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">
                Your estimated monthly EMI
              </p>
              <h2 className="mt-4 break-words text-4xl font-black tracking-tight text-white sm:text-5xl">
                {formatINR(result.monthlyEmi)}
              </h2>
              <p className="mt-3 text-sm text-slate-400">
                For {years} years at {rate}% annual interest
              </p>

              <div className="my-8 h-px bg-gradient-to-r from-cyan-300/50 via-emerald-300/40 to-transparent" />

              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Loan amount</span>
                  <strong>{formatINR(result.principal)}</strong>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Total interest</span>
                  <strong className="text-amber-300">
                    {formatINR(result.totalInterest)}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">Total repayment</span>
                  <strong className="text-emerald-300">
                    {formatINR(result.totalRepayment)}
                  </strong>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-3 flex justify-between text-xs text-slate-400">
                <span>Principal</span>
                <span>Interest</span>
              </div>
              <div className="flex h-3 overflow-hidden rounded-full border border-white/10">
                <div
                  className="bg-cyan-400 transition-all duration-500"
                  style={{ width: `${principalPercent}%` }}
                />
                <div
                  className="bg-amber-400 transition-all duration-500"
                  style={{ width: `${100 - principalPercent}%` }}
                />
              </div>
              <div className="mt-3 flex justify-between text-xs">
                <span className="text-cyan-300">
                  {principalPercent.toFixed(1)}% principal
                </span>
                <span className="text-amber-300">
                  {(100 - principalPercent).toFixed(1)}% interest
                </span>
              </div>
            </div>

            <p className="mt-8 text-xs leading-6 text-slate-500">
              Estimate based on monthly reducing-balance calculations. Actual
              EMI may vary with lender terms, fees, floating rates and
              repayment conditions.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
              Explore lenders
            </p>
            <h2 className="mt-2 text-3xl font-black">
              {loanType} options
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Select an indicative starting rate to apply it to your calculator.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {matchingLenders.map((lender) => {
              const key = lender.name + lender.type;
              const selected = selectedLender === key;

              return (
                <article
                  key={key}
                  className={`rounded-2xl border bg-transparent p-6 transition ${
                    selected
                      ? "border-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.12)]"
                      : "border-white/20 hover:border-cyan-300/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold">{lender.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {lender.type}
                      </p>
                    </div>
                    <span className="rounded-full border border-cyan-300/30 px-3 py-1 text-xs font-semibold text-cyan-300">
                      Indicative
                    </span>
                  </div>

                  <p className="mt-6 text-2xl font-black text-white">
                    {lender.rate}
                    <span className="ml-1 text-sm font-medium text-slate-400">
                      p.a.
                    </span>
                  </p>
                  <p className="mt-2 text-xs text-slate-500">{lender.fee}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => chooseLender(lender)}
                      className="rounded-xl border border-cyan-300/40 px-4 py-2.5 text-sm font-bold text-cyan-200 transition hover:border-cyan-200 hover:text-white"
                    >
                      Use this rate
                    </button>
                    <a
                      href={lender.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/50 hover:text-white"
                    >
                      Official website ↗
                    </a>
                  </div>

                  {selected && (
                    <p className="mt-4 text-xs font-semibold text-emerald-300">
                      ✓ Rate applied to your EMI calculator
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <p className="text-xs leading-6 text-slate-500">
            Rates are indicative and may change. The lender decides the final
            rate, eligibility, loan amount, tenure and charges after reviewing
            your application. RupeeWise is not a lender and does not guarantee
            loan approval.
          </p>
        </section>

        <section className={glassCard}>
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">
            Repayment breakdown
          </p>
          <h2 className="mt-2 text-2xl font-black">
            Year-wise repayment schedule
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Track principal repayment, interest paid and outstanding balance.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-cyan-300/30 text-cyan-200">
                  <th className="px-3 py-4 font-bold">Year</th>
                  <th className="px-3 py-4 font-bold">Principal paid</th>
                  <th className="px-3 py-4 font-bold">Interest paid</th>
                  <th className="px-3 py-4 font-bold">Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.schedule.map((item) => (
                  <tr
                    key={item.year}
                    className="border-b border-white/10 text-slate-300 transition hover:text-white"
                  >
                    <td className="px-3 py-4 font-bold text-cyan-200">
                      {item.year}
                    </td>
                    <td className="px-3 py-4">
                      {formatINR(item.principalPaid)}
                    </td>
                    <td className="px-3 py-4 text-amber-300">
                      {formatINR(item.interestPaid)}
                    </td>
                    <td className="px-3 py-4">
                      {formatINR(item.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">
              Understand your loan
            </p>
            <h2 className="mt-2 text-3xl font-black">
              How does loan EMI work?
            </h2>
          </div>

          <article className="border-b border-cyan-300/20 pb-6">
            <h3 className="text-xl font-bold text-white">
              What is an EMI?
            </h3>
            <p className="mt-3 leading-8 text-slate-300">
              EMI stands for Equated Monthly Instalment. It is the fixed
              monthly payment a borrower makes to repay a loan over an agreed
              tenure. Each instalment generally contains a principal
              component and an interest component.
            </p>
          </article>

          <article className="border-b border-cyan-300/20 pb-6">
            <h3 className="text-xl font-bold text-white">
              How is loan EMI calculated?
            </h3>
            <p className="mt-3 leading-8 text-slate-300">
              EMI is calculated using the loan principal, monthly interest
              rate and total number of monthly instalments.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-cyan-300/20 p-5 text-center">
              <p className="text-lg font-bold text-cyan-200">
                EMI = P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)
              </p>
              <p className="mt-3 text-sm text-slate-400">
                P = Principal, r = Monthly interest rate, n = Number of
                monthly instalments.
              </p>
            </div>
          </article>

          <article className="border-b border-cyan-300/20 pb-6">
            <h3 className="text-xl font-bold text-white">
              What affects your EMI?
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
              <li>
                <strong className="text-white">Loan amount:</strong> A higher
                principal generally increases the EMI.
              </li>
              <li>
                <strong className="text-white">Interest rate:</strong> A
                higher rate generally increases the borrowing cost.
              </li>
              <li>
                <strong className="text-white">Loan tenure:</strong> A longer
                tenure usually reduces the monthly EMI but can increase total
                interest paid.
              </li>
            </ul>
          </article>

          <article className="border-b border-cyan-300/20 pb-6">
            <h3 className="text-xl font-bold text-white">
              Reducing balance vs flat interest
            </h3>
            <p className="mt-3 leading-8 text-slate-300">
              In a reducing-balance loan, interest is calculated on the
              outstanding principal. As the principal is repaid, the interest
              component generally reduces. Flat-rate calculations charge
              interest on the original principal throughout the specified
              period, so the quoted rate cannot be directly compared with a
              reducing-balance rate.
            </p>
          </article>

          <article className="border-b border-cyan-300/20 pb-6">
            <h3 className="text-xl font-bold text-white">
              How can you reduce your loan interest?
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
              <li>Compare offers and the total cost of borrowing.</li>
              <li>Choose a suitable tenure rather than only the lowest EMI.</li>
              <li>Consider part-prepayments where the loan terms allow them.</li>
              <li>Check processing fees, foreclosure charges and other costs.</li>
            </ul>
          </article>

          <article>
            <h3 className="text-xl font-bold text-white">
              Frequently asked questions
            </h3>
            <div className="mt-5 space-y-6">
              <div>
                <h4 className="font-semibold text-cyan-200">
                  Does a longer tenure reduce EMI?
                </h4>
                <p className="mt-2 leading-7 text-slate-300">
                  Generally, yes. A longer tenure spreads repayment over more
                  months, but may increase the total interest paid.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-200">
                  Can I repay my loan early?
                </h4>
                <p className="mt-2 leading-7 text-slate-300">
                  Many lenders allow part-prepayment or foreclosure, subject
                  to the loan agreement and applicable charges.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-200">
                  Is the EMI shown guaranteed by the lender?
                </h4>
                <p className="mt-2 leading-7 text-slate-300">
                  No. This calculator provides an estimate. The final EMI
                  depends on the lender's approved terms and repayment
                  schedule.
                </p>
              </div>
            </div>
          </article>
        </section>

        <footer className="border-t border-cyan-300/20 py-6 text-xs leading-6 text-slate-500">
          RupeeWise provides educational estimates, not loan approval or
          financial advice. Confirm interest rates, fees, eligibility and
          repayment conditions directly with the lender before borrowing.
        </footer>
      </div>
    </main>
  );
}

