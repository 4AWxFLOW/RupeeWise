import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { supabase } from "../hooks/lib/supabase";

import { calculators } from "../hooks/lib/Finance/catalog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function RupeeWiseShell({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    setUserEmail(data.session?.user.email ?? null);
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    setUserEmail(session?.user.email ?? null);
  });

  return () => subscription.unsubscribe();
}, []);
  const [search, setSearch] = useState("");
  const matchingCalculators = calculators
    .filter((calculator) => calculator.href)
    .filter((calculator) => {
      const phrase = search.trim().toLowerCase();
      return phrase.length > 0 &&
        `${calculator.name} ${calculator.description}`.toLowerCase().includes(phrase);
    })
    .slice(0, 4);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("rupeewise-theme");
    const shouldUseDark = savedTheme === "dark";
    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  function toggleTheme() {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    window.localStorage.setItem("rupeewise-theme", nextTheme ? "dark" : "light");
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-8 lg:px-8">
          <Link to="/" aria-label="RupeeWise home" className="flex shrink-0 items-center gap-2.5">
            <img
  src="/images/rupeewise-logo.webp"
  alt="RupeeWise"
  className="size-10 shrink-0 rounded-lg object-contain"
/>
            <span className="font-display text-lg font-bold tracking-normal text-foreground">
              Rupee<span className="text-brand-green">Wise</span>
            </span>
          </Link>

          <div className="relative hidden min-w-36 max-w-xs flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search calculators"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search calculators"
              className="h-10 rounded-md border-transparent bg-secondary/70 pl-9 shadow-none"
            />
            {search.trim() && (
              <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-md border border-border bg-popover p-1 shadow-xl">
                {matchingCalculators.length > 0 ? (
                  matchingCalculators.map((calculator) => (
                    <Link
                      key={calculator.id}
                      to={calculator.href ?? "/calculators"}
                      onClick={() => setSearch("")}
                      className="flex items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-sm text-popover-foreground transition-colors hover:bg-accent"
                    >
                      <span>{calculator.name}</span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                    </Link>
                  ))
                ) : (
                  <p className="px-3 py-3 text-sm text-muted-foreground">
                    No calculator matches yet.
                  </p>
                )}
                <Link
                  to="/calculators"
                  search={{ category: "all", q: search.trim() }}
                  onClick={() => setSearch("")}
                  className="mt-1 flex items-center justify-between border-t border-border px-3 py-2.5 text-sm font-medium text-brand-green"
                >
                  Search the directory <ArrowRight className="size-4" />
                </Link>
              </div>
            )}
          </div>

<div className="ml-auto flex shrink-0 items-center gap-2">
  {userEmail ? (
    <>
      <span className="hidden text-sm text-muted-foreground sm:block">
        {userEmail}
      </span>
      <button
        onClick={() => supabase.auth.signOut()}
        className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-secondary"
      >
        Logout
      </button>
    </>
  ) : (
    <Link
      to="/login"
      className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
    >
      Login / Sign up
    </Link>
  )}
</div>
          <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-6 lg:flex">
            <Link
              to="/calculators"
              search={{ category: "all", q: "" }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Calculators
            </Link>
            <Link
              to="/calculators/income-tax-calculator"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Tax tools
            </Link>
            <Link
              to="/calculators/sip-calculator"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Investments
            </Link>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Light theme" : "Dark theme"}
            >
              {isDark ? <Sun /> : <Moon />}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        <div className="border-t border-border px-4 py-3 md:hidden">
          <div className="relative mx-auto max-w-7xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search calculators"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search calculators"
              className="h-10 rounded-md border-transparent bg-secondary/70 pl-9 shadow-none"
            />
            {search.trim() && (
              <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-md border border-border bg-popover p-1 shadow-xl">
                {matchingCalculators.length > 0 ? matchingCalculators.map((calculator) => (
                  <Link
                    key={calculator.id}
                    to={calculator.href ?? "/calculators"}
                    onClick={() => setSearch("")}
                    className="flex items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-sm text-popover-foreground hover:bg-accent"
                  >
                    <span>{calculator.name}</span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                  </Link>
                )) : <p className="px-3 py-3 text-sm text-muted-foreground">No calculator matches yet.</p>}
                <Link
                  to="/calculators"
                  search={{ category: "all", q: search.trim() }}
                  onClick={() => setSearch("")}
                  className="mt-1 flex items-center justify-between border-t border-border px-3 py-2.5 text-sm font-medium text-brand-green"
                >
                  Search the directory <ArrowRight className="size-4" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <nav aria-label="Mobile navigation" className="grid gap-1 border-t border-border bg-background px-4 py-3 lg:hidden">
            <Link
              to="/calculators"
              search={{ category: "all", q: "" }}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium hover:bg-accent"
            >
              All calculators <Calculator className="size-4" />
            </Link>
            <Link
              to="/calculators/income-tax-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium hover:bg-accent"
            >
              Salary & tax tools <ChevronDown className="size-4 -rotate-90" />
            </Link>
            <Link
              to="/calculators/sip-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium hover:bg-accent"
            >
              Investment tools <ChevronDown className="size-4 -rotate-90" />
            </Link>
          </nav>
        )}
      </header>

      <main>{children}</main>

            <footer className="mt-20 border-t border-border bg-secondary/45">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr] lg:gap-8 lg:px-8">

          <div>
            <Link to="/" className="inline-flex items-center gap-2 font-display text-lg font-bold">
              <img src="/images/rupeewise-logo.webp" alt="RupeeWise" className="size-10 shrink-0 rounded-lg object-contain" />
              Rupee<span className="-ml-2 text-brand-green">Wise</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Understand Your Money. Make Every Rupee Count.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Explore</h2>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <Link to="/calculators" search={{ category: "all", q: "" }} className="hover:text-foreground">All calculators</Link>
              <Link to="/calculators/income-tax-calculator" className="hover:text-foreground">Income tax</Link>
              <Link to="/calculators/sip-calculator" className="hover:text-foreground">SIP investing</Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold">A note on estimates</h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Calculations are educational estimates, not financial or tax advice. Investment returns are not guaranteed.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Meet the Founder</h2>

            <div className="mt-4 flex items-center gap-4">
              <img
                src="/images/a_well_lit_indoor_portrait_photo_of_the_same_young.png"
                alt="Yash Jain"
                className="size-16 shrink-0 rounded-full border-2 border-border object-cover object-top shadow-lg"
              />

              <div>
                <p className="font-semibold text-foreground">Yash Jain</p>
                <p className="mt-1 text-xs text-muted-foreground">Founder & Developer</p>
                <p className="mt-1 text-xs text-brand-green">Building RupeeWise</p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 text-sm text-muted-foreground">
              <a
                href="mailto:yash2008jn@gmail.com"
                className="break-all transition hover:text-foreground"
              >
                ✉ yash2008jn@gmail.com
              </a>

              <a
                href="https://www.instagram.com/yashknows_/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-foreground"
              >
                ◎ @yashknows_
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-border/60">
          <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
            © {new Date().getFullYear()} RupeeWise. Built with care by Yash Jain.
          </div>
        </div>
      </footer>
    </div>
  );
}





