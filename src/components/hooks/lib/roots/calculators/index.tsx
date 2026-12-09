

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calculator } from "lucide-react";

export const Route = createFileRoute("/calculators/")({
  component: CalculatorsPage,
});

const calculatorList = [
  {
    title: "CTC to in-hand salary",
    description:
      "Break down CTC, employer contributions, tax and monthly take-home pay.",
    href: "/calculators/ctc-to-in-hand-salary",
    category: "Salary & Tax",
  },
  {
    title: "Income tax calculator",
    description:
      "Estimate tax, rebate, surcharge and cess for both tax regimes.",
    href: "/calculators/income-tax-calculator",
    category: "Salary & Tax",
  },
  {
    title: "Old vs new tax regime",
    description:
      "Compare your estimated tax under both regimes side by side.",
    href: "/calculators/old-vs-new-tax-regime",
    category: "Salary & Tax",
  },
  {
    title: "SIP calculator",
    description:
      "Estimate a monthly investment's future value, with optional step-up.",
    href: "/calculators/sip-calculator",
    category: "Investments",
  },
];

function CalculatorsPage() {
  const categories = ["Salary & Tax", "Investments"];

  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold text-emerald-400">
          RUPEEWISE TOOLS
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Explore calculators
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Simple financial calculators to help you make smarter money
          decisions.
        </p>

        {categories.map((category) => {
          const items = calculatorList.filter(
            (item) => item.category === category
          );

          return (
            <section key={category} className="mt-14">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">
                  {category}
                </h2>

                <span className="text-sm text-muted-foreground">
                  {items.length} tools
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {items.map((item) => (
                  <div
                    key={item.href}
                    className="rounded-2xl border border-border bg-transparent p-6 transition hover:-translate-y-1 hover:border-emerald-400/50"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-transparent text-emerald-400">
                      <Calculator size={24} />
                    </div>

                    <p className="mb-2 text-sm text-emerald-400">
                      {item.category}
                    </p>

                    <h3 className="text-xl font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>

                    <Link
                      to={item.href}
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-400 hover:gap-3"
                    >
                      Calculate now <ArrowRight size={18} />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

