
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calculator as CalculatorIcon,
  ChartNoAxesCombined,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  calculatorCategories,
  calculators,
} from "../../Finance/catalog";
import AnimatedFinanceBackground from "../../../../Rupeewise/AnimatedFinanceBackground";

export const Route = createFileRoute("/admin/")({
  component: Index,
});

function Index() {
  const popularCalculators = calculators.filter((item) => item.popular);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background">
      <AnimatedFinanceBackground />

      <div className="relative z-10">
        {/* HERO SECTION */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-transparent px-4 py-2 text-sm font-medium">
              <Sparkles className="size-4 text-brand-green" />
              Smarter money decisions start here
            </div>

            <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Make your money
              <span className="block text-brand-green"> work smarter.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Calculate, compare and plan your finances with simple tools
              designed for India. From your monthly salary to long-term
              investments, make every rupee count.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/calculators"
                search={{ category: "all", q: "" }}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore calculators
                <ArrowRight className="size-4" />
              </Link>

              <Link
                to="/calculators/income-tax-calculator"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-6 py-3 font-semibold transition-colors hover:border-brand-green/50"
              >
                Calculate income tax
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-brand-green" />
                Easy to understand
              </span>
              <span className="flex items-center gap-2">
                <CalculatorIcon className="size-4 text-brand-green" />
                Free calculators
              </span>
            </div>
          </div>

          {/* FINANCIAL TOOLKIT */}
          <div className="relative">
            <div className="rounded-3xl border border-brand-green/20 bg-transparent p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Your financial toolkit
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">
                    Plan with clarity.
                  </h2>
                </div>

                <div className="grid size-12 place-items-center rounded-xl border border-brand-green/30 bg-transparent text-brand-green">
                  <Wallet className="size-6" />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="rounded-xl border border-border bg-transparent p-5">
                  <div className="flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-lg border border-border bg-transparent">
                      <CalculatorIcon className="size-5 text-brand-green" />
                    </div>
                    <div>
                      <p className="font-semibold">Know your numbers</p>
                      <p className="text-sm text-muted-foreground">
                        Salary, tax and monthly expenses
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-transparent p-5">
                  <div className="flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-lg border border-border bg-transparent">
                      <ChartNoAxesCombined className="size-5 text-brand-green" />
                    </div>
                    <div>
                      <p className="font-semibold">Plan your growth</p>
                      <p className="text-sm text-muted-foreground">
                        SIP, savings and investments
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-transparent p-5">
                  <div className="flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-lg border border-border bg-transparent">
                      <ShieldCheck className="size-5 text-brand-green" />
                    </div>
                    <div>
                      <p className="font-semibold">
                        Make informed decisions
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Understand before you commit
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 -z-10 size-32 rounded-full bg-brand-green/20 blur-3xl" />
          </div>
        </section>

        {/* POPULAR CALCULATORS */}
        <section className="border-y border-border bg-transparent">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
                  Get started
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  Popular calculators
                </h2>
                <p className="mt-2 text-muted-foreground">
                  The tools people reach for first.
                </p>
              </div>

              <Link
                to="/calculators"
                search={{ category: "all", q: "" }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline"
              >
                View all calculators <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {popularCalculators.map((calculator) => {
                const Icon = calculator.icon;

                return (
                  <Link
                    key={calculator.id}
                    to={calculator.href ?? "/calculators"}
                    className="group rounded-2xl border border-border bg-transparent p-6 transition-all hover:-translate-y-1 hover:border-brand-green/50"
                  >
                    <div className="flex items-center justify-between">
                      <div className="grid size-11 place-items-center rounded-xl border border-brand-green/30 bg-transparent text-brand-green">
                        <Icon className="size-5" />
                      </div>
                      <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand-green" />
                    </div>

                    <h3 className="mt-5 text-lg font-bold">
                      {calculator.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {calculator.description}
                    </p>

                    <p className="mt-5 text-sm font-semibold text-brand-green">
                      Calculate now
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
              Explore by category
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Your finances, organised.
            </h2>
            <p className="mt-2 text-muted-foreground">
              Find the right calculator for every money decision.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              to="/calculators/loans-emi"
              className="group flex items-start gap-4 rounded-2xl border border-border bg-transparent p-5 transition-colors hover:border-brand-green/50"
            >
              <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-brand-green/30 bg-transparent text-brand-green">
                <Wallet className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold">Loans & EMI</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Compare home, car, personal and education loans.
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-green">
                  Explore <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>

            {calculatorCategories
              .filter((category) => category.id !== "loans-emi")
              .map((category) => {
                const Icon = category.icon;
                const isInvestment = category.id === "investments";
                const isBudget = category.id === "budget";
                const isGovernment = category.id === "government";
                const isBusiness = category.id === "business";
                const isEveryday = category.id === "everyday";

                return (
                  <Link
                    key={category.id}
                    to={
                      isInvestment
                        ? "/calculators/investments"
                        : isBudget
                          ? "/calculators/budget-expenses"
                          : isGovernment
                            ? "/calculators/government-savings"
                            : isBusiness
                              ? "/calculators/business-gst"
                              : isEveryday
                                ? "/calculators/everyday-calculators"
                                : "/calculators"
                    }
                    search={
                      isInvestment || isBudget || isGovernment || isBusiness || isEveryday
                        ? {}
                        : { category: category.id, q: "" }
                    }
                    className="group flex items-start gap-4 rounded-2xl border border-border bg-transparent p-5 transition-colors hover:border-brand-green/50"
                  >
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-brand-green/30 bg-transparent text-brand-green">
                      <Icon className="size-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold">{category.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {category.description}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-green">
                        Explore{" "}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-brand-green/30 bg-transparent p-8 sm:p-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
                Take control
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Every rupee deserves a plan.
              </h2>

              <p className="mt-4 leading-7 text-muted-foreground">
                Start with one calculation. Build a clearer picture of your
                financial future, one decision at a time.
              </p>

              <Link
                to="/calculators"
                search={{ category: "all", q: "" }}
                className="mt-7 inline-flex items-center gap-2 rounded-lg border border-brand-green/40 px-6 py-3 font-semibold text-brand-green transition-colors hover:border-brand-green"
              >
                Explore all tools <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-border bg-transparent">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>
              Â© {new Date().getFullYear()} RupeeWise. Made for smarter money
              decisions.
            </p>
            <p>Understand your money. Plan your future.</p>
          </div>
        </footer>
      </div>
    </main>
  );
}



