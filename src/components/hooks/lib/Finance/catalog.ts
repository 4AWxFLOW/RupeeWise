import {
  ArrowDownUp,
  Banknote,
  Calculator,
  ChartNoAxesCombined,
  Home,
  Landmark,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";

export type CalculatorCategoryId =
  | "salary-tax"
  | "loans-emi"
  | "investments"
  | "budget"
  | "government"
  | "business"
  | "everyday";

export interface CalculatorTool {
  id: string;
  name: string;
  description: string;
  category: CalculatorCategoryId;
  href?:
    | "/calculators/ctc-to-in-hand-salary"
    | "/calculators/income-tax-calculator"
    | "/calculators/old-vs-new-tax-regime"
    | "/calculators/sip-calculator"
    | "/calculators/home-loan-emi";
  icon: LucideIcon;
  popular?: boolean;
  trending?: boolean;
}

export const calculatorCategories: ReadonlyArray<{
  id: CalculatorCategoryId;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    id: "salary-tax",
    title: "Salary & income tax",
    shortTitle: "Salary & tax",
    description: "Understand take-home pay, tax and your regime options.",
    icon: ReceiptText,
  },
  {
    id: "loans-emi",
    title: "Loans & EMI",
    shortTitle: "Loans & EMI",
    description: "See the monthly cost and full repayment picture.",
    icon: Home,
  },
  {
    id: "investments",
    title: "Investment & savings",
    shortTitle: "Invest & save",
    description: "Explore how regular investing may grow over time.",
    icon: ChartNoAxesCombined,
  },
  {
    id: "budget",
    title: "Budget & expenses",
    shortTitle: "Budget",
    description: "Plan monthly spending and build healthier habits.",
    icon: ArrowDownUp,
  },
  {
    id: "government",
    title: "Government savings schemes",
    shortTitle: "Govt. schemes",
    description: "Compare long-term savings options and conditions.",
    icon: Landmark,
  },
  {
    id: "business",
    title: "Business & GST",
    shortTitle: "Business & GST",
    description: "Work through everyday business and tax calculations.",
    icon: Banknote,
  },
  {
    id: "everyday",
    title: "Everyday calculators",
    shortTitle: "Everyday money",
    description: "Find the small costs that add up across the year.",
    icon: Calculator,
  },
];

export const calculators: ReadonlyArray<CalculatorTool> = [
  {
    id: "ctc",
    name: "CTC to in-hand salary",
    description: "Break down CTC, employer contributions, tax and monthly take-home pay.",
    category: "salary-tax",
    href: "/calculators/ctc-to-in-hand-salary",
    icon: Banknote,
    popular: true,
    trending: true,
  },
  {
    id: "income-tax",
    name: "Income tax calculator",
    description: "Estimate tax, rebate, surcharge and cess for both tax regimes.",
    category: "salary-tax",
    href: "/calculators/income-tax-calculator",
    icon: ReceiptText,
    popular: true,
    trending: true,
  },
  {
    id: "tax-regime",
    name: "Old vs new tax regime",
    description: "Compare your estimated tax under both regimes side by side.",
    category: "salary-tax",
    href: "/calculators/old-vs-new-tax-regime",
    icon: ArrowDownUp,
    popular: true,
  },
  {
    id: "sip",
    name: "SIP calculator",
    description: "Estimate a monthly investment’s future value, with optional step-up.",
    category: "investments",
    href: "/calculators/sip-calculator",
    icon: ChartNoAxesCombined,
    popular: true,
    trending: true,
  },
  {
    id: "home-loan",
    name: "Home loan EMI calculator",
    description: "Plan a home loan with EMI, interest and a yearly repayment schedule.",
    category: "loans-emi",
    href: "/calculators/home-loan-emi",
    icon: Home,
    trending: true,
  },
  {
    id: "epf",
    name: "EPF calculator",
    description: "Estimate your provident fund balance at retirement.",
    category: "salary-tax",
    icon: Landmark,
  },
  {
    id: "gst",
    name: "GST calculator",
    description: "Add or remove GST and see the tax split.",
    category: "business",
    icon: ReceiptText,
  },
  {
    id: "budget-planner",
    name: "Monthly budget planner",
    description: "Map income, monthly expenses and savings in one view.",
    category: "budget",
    icon: ArrowDownUp,
  },
  {
    id: "petrol-cost",
    name: "Petrol cost calculator",
    description: "Estimate fuel spend from your distance and mileage.",
    category: "everyday",
    icon: Banknote,
  },
  {
    id: "ppf",
    name: "PPF calculator",
    description: "Explore a public provident fund contribution projection.",
    category: "government",
    icon: Landmark,
  },
];

export const readyCalculators = calculators.filter((calculator) => calculator.href);

export function getCalculator(id: string) {
  return calculators.find((calculator) => calculator.id === id);
}