import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  ChartNoAxesCombined,
  Clock,
  GraduationCap,
  Landmark,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const Route = createFileRoute("/calculators/investments")({
  component: InvestmentsPage,
});

const tools = [
  {
    name: "SIP Calculator",
    description:
      "Estimate how regular monthly investments may grow through compounding.",
    icon: ChartNoAxesCombined,
    status: "Available",
    href: "/calculators/sip-calculator",
  },
   {
  name: "Lumpsum Calculator",
  description:
    "Calculate how a one-time investment may grow over time with the power of compounding.",
  icon: Wallet,
  status: "Available",
  href: "/calculators/lumpsum-calculator",
   },
   {
  name: "Step-up SIP Calculator",
  description:
    "See how increasing your monthly SIP every year may help build wealth.",
  icon: TrendingUp,
  status: "Available",
  href: "/calculators/step-up-sip-calculator",
},
  {
  name: "Fixed Deposit Calculator",
  description:
    "Calculate estimated FD maturity value and interest earnings.",
  icon: Landmark,
  status: "Available",
  href: "/calculators/fd-calculator",
},
  {
  name: "Recurring Deposit Calculator",
  description:
    "Estimate how regular monthly deposits can accumulate over time.",
  icon: CalendarDays,
  status: "Available",
  href: "/calculators/rd-calculator",
},
{
  name: "PPF Calculator",
  description:
    "Project your Public Provident Fund balance over a long-term period.",
  icon: Landmark,
  status: "Available",
  href: "/calculators/ppf-calculator",
},
{
  name: "Compound Interest Calculator",
  description:
    "Understand how interest earned can itself generate more returns.",
  icon: TrendingUp,
  status: "Available",
  href: "/calculators/compound-interest-calculator",
},
];

const guides = [
  {
    title: "SIP vs Lumpsum",
    description:
      "Understand the difference between investing a fixed amount regularly and investing a large amount at once.",
    points: [
      "SIP spreads investments across different market levels.",
      "Lumpsum invests the full amount at one time.",
      "Both carry market risk when invested in market-linked products.",
    ],
  },
  {
    title: "What is compounding?",
    description:
      "Compounding means earning returns on your original investment as well as on previously accumulated returns.",
    points: [
      "Time can make a significant difference to growth.",
      "Returns are reinvested to generate potential future returns.",
      "Actual returns can vary and are never guaranteed.",
    ],
  },
  {
    title: "Understanding investment risk",
    description:
      "Every investment has a different risk profile. Understand the product before committing your money.",
    points: [
      "Market-linked investments can rise or fall in value.",
      "Deposits have different terms, rates and protections.",
      "Consider your time horizon and ability to handle losses.",
    ],
  },
];

function InvestmentsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border bg-gradient-to-br from-emerald-950 via-background to-background">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-400">
            <Sparkles size={16} />
            RUPEEWISE INVESTMENT HUB
          </div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Make your money work smarter.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Whether you are starting your first SIP or planning long-term
            savings, explore investment calculators and learn how different
            financial products work. Make informed decisions with numbers,
            not guesswork.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#investment-tools"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-600"
            >
              Explore calculators <ArrowRight size={18} />
            </a>
            <a
              href="#investment-guides"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold transition hover:bg-secondary"
            >
              Learn about investing
            </a>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Plan your goals",
                description: "Estimate how much you may need to invest.",
                icon: Clock,
              },
              {
                title: "Understand returns",
                description: "Compare invested amounts and estimated growth.",
                icon: TrendingUp,
              },
              {
                title: "Learn as you go",
                description: "Explore simple guides to investment concepts.",
                icon: GraduationCap,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card/70 p-5"
                >
                  <Icon className="mb-4 size-7 text-emerald-400" />
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="investment-tools"
        className="mx-auto max-w-6xl px-6 py-16"
      >
        <div className="mb-9">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Investment calculators
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Find the right tool for your goals.
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Explore different ways to invest, save and estimate your potential
            future wealth. Choose a calculator to get started.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon;

            const content = (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid size-12 place-items-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <Icon size={24} />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      tool.status === "Available"
                        ? "bg-emerald-400/10 text-emerald-400"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {tool.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{tool.name}</h3>
                <p className="mt-3 min-h-14 text-sm leading-6 text-muted-foreground">
                  {tool.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  {tool.status === "Available" ? "Calculate now" : "Coming soon"}
                  <ArrowRight size={17} />
                </div>
              </>
            );

            return (
              <div
                key={tool.name}
                className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-emerald-400/50"
              >
                {tool.href ? (
                  <Link to={tool.href} className="block">
                    {content}
                  </Link>
                ) : (
                  <div>{content}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="investment-guides"
        className="border-y border-border bg-secondary/20"
      >
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Investment learning centre
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Understand before you invest.
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Investing becomes easier when you understand the basics. Start
            with these essential concepts.
          </p>

          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {guides.map((guide, index) => (
              <article
                key={guide.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-4 grid size-10 place-items-center rounded-xl bg-emerald-400/10 font-bold text-emerald-400">
                  0{index + 1}
                </div>
                <h3 className="text-xl font-bold">{guide.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {guide.description}
                </p>
                <ul className="mt-5 space-y-3">
                  {guide.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-6 text-muted-foreground"
                    >
                      <span className="mt-1 text-emerald-400">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Frequently asked questions
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              New to investing?
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Here are a few things worth understanding before you begin.
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                q: "What is the best investment for beginners?",
                a: "There is no single best investment for everyone. Your goals, time horizon, risk tolerance and financial situation matter.",
              },
              {
                q: "Are SIP returns guaranteed?",
                a: "No. SIP is a method of investing regularly, often in mutual funds. Market-linked returns are not guaranteed.",
              },
              {
                q: "How much should I invest every month?",
                a: "Start by understanding your income, expenses, emergency savings and financial goals. Invest only what you can afford to set aside.",
              },
              {
                q: "Can these calculators predict exact returns?",
                a: "No. Calculators provide estimates based on the assumptions you enter. Actual returns, interest rates and product terms may differ.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="font-semibold">{item.q}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-2xl border border-border bg-secondary/30 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <PiggyBank className="mt-1 size-8 shrink-0 text-emerald-400" />
            <div>
              <h2 className="text-xl font-bold">A note before you invest</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                RupeeWise calculators and educational content are for
                informational and illustrative purposes only. They are not
                investment recommendations or guaranteed forecasts. Market
                returns can fluctuate, and actual results depend on product
                terms, taxes, charges and individual circumstances. Research
                investments carefully before making financial decisions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
