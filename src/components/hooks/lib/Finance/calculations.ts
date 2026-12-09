export type TaxYear = "2025-26" | "2026-27";
export type TaxRegime = "old" | "new";
export type AgeBand = "under60" | "60to79" | "80plus";

export const TAX_YEARS: ReadonlyArray<{
  value: TaxYear;
  label: string;
  source: string;
}> = [
  {
    value: "2026-27",
    label: "Tax year 2026–27",
    source: "https://www.indiabudget.gov.in/doc/Finance%5FBill.pdf",
  },
  {
    value: "2025-26",
    label: "FY 2025–26 · AY 2026–27",
    source: "https://www.indiabudget.gov.in/budget2025-26/doc/Finance_Bill.pdf",
  },
];

const NEW_REGIME_SLABS = [
  { ceiling: 400_000, rate: 0 },
  { ceiling: 800_000, rate: 0.05 },
  { ceiling: 1_200_000, rate: 0.1 },
  { ceiling: 1_600_000, rate: 0.15 },
  { ceiling: 2_000_000, rate: 0.2 },
  { ceiling: 2_400_000, rate: 0.25 },
  { ceiling: Number.POSITIVE_INFINITY, rate: 0.3 },
] as const;

const OLD_REGIME_SLABS: Record<AgeBand, ReadonlyArray<{ ceiling: number; rate: number }>> = {
  under60: [
    { ceiling: 250_000, rate: 0 },
    { ceiling: 500_000, rate: 0.05 },
    { ceiling: 1_000_000, rate: 0.2 },
    { ceiling: Number.POSITIVE_INFINITY, rate: 0.3 },
  ],
  "60to79": [
    { ceiling: 300_000, rate: 0 },
    { ceiling: 500_000, rate: 0.05 },
    { ceiling: 1_000_000, rate: 0.2 },
    { ceiling: Number.POSITIVE_INFINITY, rate: 0.3 },
  ],
  "80plus": [
    { ceiling: 500_000, rate: 0 },
    { ceiling: 1_000_000, rate: 0.2 },
    { ceiling: Number.POSITIVE_INFINITY, rate: 0.3 },
  ],
};

export interface IncomeTaxInput {
  salaryIncome: number;
  otherIncome?: number;
  additionalDeductions?: number;
  regime: TaxRegime;
  taxYear: TaxYear;
  ageBand?: AgeBand;
  resident?: boolean;
}

export interface IncomeTaxResult {
  grossIncome: number;
  standardDeduction: number;
  additionalDeductions: number;
  taxableIncome: number;
  taxBeforeRebate: number;
  rebate: number;
  incomeTax: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
}

function roundToTen(value: number): number {
  return Math.round(value / 10) * 10;
}

function progressiveTax(income: number, slabs: ReadonlyArray<{ ceiling: number; rate: number }>) {
  let tax = 0;
  let lowerBound = 0;

  for (const slab of slabs) {
    const taxableInSlab = Math.max(0, Math.min(income, slab.ceiling) - lowerBound);
    tax += taxableInSlab * slab.rate;
    if (income <= slab.ceiling) break;
    lowerBound = slab.ceiling;
  }

  return tax;
}

function taxAfterRebate(income: number, regime: TaxRegime, ageBand: AgeBand, resident: boolean) {
  const slabs = regime === "new" ? NEW_REGIME_SLABS : OLD_REGIME_SLABS[ageBand];
  const taxBeforeRebate = progressiveTax(income, slabs);
  if (!resident) return { taxBeforeRebate, rebate: 0, incomeTax: taxBeforeRebate };

  const rebateThreshold = regime === "new" ? 1_200_000 : 500_000;
  const maximumRebate = regime === "new" ? 60_000 : 12_500;
  const marginalRelief = income > rebateThreshold
    ? Math.max(0, taxBeforeRebate - (income - rebateThreshold))
    : taxBeforeRebate;
  const rebate = Math.min(maximumRebate, marginalRelief);

  return {
    taxBeforeRebate,
    rebate,
    incomeTax: Math.max(0, taxBeforeRebate - rebate),
  };
}

function surchargeRate(income: number, regime: TaxRegime) {
  if (regime === "new") {
    if (income > 20_000_000) return { rate: 0.25, threshold: 20_000_000 };
    if (income > 10_000_000) return { rate: 0.15, threshold: 10_000_000 };
    if (income > 5_000_000) return { rate: 0.1, threshold: 5_000_000 };
    return { rate: 0, threshold: 0 };
  }

  if (income > 50_000_000) return { rate: 0.37, threshold: 50_000_000 };
  if (income > 20_000_000) return { rate: 0.25, threshold: 20_000_000 };
  if (income > 10_000_000) return { rate: 0.15, threshold: 10_000_000 };
  if (income > 5_000_000) return { rate: 0.1, threshold: 5_000_000 };
  return { rate: 0, threshold: 0 };
}

export function calculateIncomeTax(input: IncomeTaxInput): IncomeTaxResult {
  const salaryIncome = Math.max(0, input.salaryIncome);
  const otherIncome = Math.max(0, input.otherIncome ?? 0);
  const grossIncome = salaryIncome + otherIncome;
  const standardDeduction = salaryIncome > 0 ? (input.regime === "new" ? 75_000 : 50_000) : 0;
  const additionalDeductions = input.regime === "old"
    ? Math.max(0, input.additionalDeductions ?? 0)
    : 0;
  const taxableIncome = roundToTen(
    Math.max(0, grossIncome - standardDeduction - additionalDeductions),
  );
  const ageBand = input.ageBand ?? "under60";
  const resident = input.resident ?? true;
  const base = taxAfterRebate(taxableIncome, input.regime, ageBand, resident);
  const surchargeDetails = surchargeRate(taxableIncome, input.regime);
  let surcharge = base.incomeTax * surchargeDetails.rate;

  if (surchargeDetails.rate > 0) {
    const taxAtThreshold = taxAfterRebate(
      surchargeDetails.threshold,
      input.regime,
      ageBand,
      resident,
    ).incomeTax;
    const marginalReliefLimit = taxAtThreshold + taxableIncome - surchargeDetails.threshold;
    surcharge = Math.max(
      0,
      Math.min(surcharge, marginalReliefLimit - base.incomeTax),
    );
  }

  const cess = (base.incomeTax + surcharge) * 0.04;
  const totalTax = roundToTen(base.incomeTax + surcharge + cess);

  return {
    grossIncome,
    standardDeduction,
    additionalDeductions,
    taxableIncome,
    taxBeforeRebate: base.taxBeforeRebate,
    rebate: base.rebate,
    incomeTax: base.incomeTax,
    surcharge,
    cess,
    totalTax,
    effectiveRate: grossIncome > 0 ? totalTax / grossIncome : 0,
  };
}

export function compareTaxRegimes(
  input: Omit<IncomeTaxInput, "regime">,
): { oldRegime: IncomeTaxResult; newRegime: IncomeTaxResult; lowerTax: TaxRegime } {
  const oldRegime = calculateIncomeTax({ ...input, regime: "old" });
  const newRegime = calculateIncomeTax({ ...input, regime: "new" });

  return {
    oldRegime,
    newRegime,
    lowerTax: oldRegime.totalTax <= newRegime.totalTax ? "old" : "new",
  };
}

export interface CtcInput {
  annualCtc: number;
  basicPercent: number;
  hraPercent: number;
  employeePfPercent: number;
  employerPfPercent: number;
  gratuityPercent: number;
  employerPfIncluded: boolean;
  gratuityIncluded: boolean;
  monthlyProfessionalTax: number;
  additionalDeductions: number;
  regime: TaxRegime;
  taxYear: TaxYear;
  ageBand?: AgeBand;
}

export function calculateCtc(input: CtcInput) {
  const ctc = Math.max(0, input.annualCtc);
  const basicRate = Math.max(0, input.basicPercent) / 100;
  const includedEmployerRate = (input.employerPfIncluded
    ? Math.max(0, input.employerPfPercent) / 100
    : 0) + (input.gratuityIncluded ? Math.max(0, input.gratuityPercent) / 100 : 0);
  const cashSalary = ctc / (1 + basicRate * includedEmployerRate);
  const basic = cashSalary * basicRate;
  const hra = basic * Math.max(0, input.hraPercent) / 100;
  const employerPf = basic * Math.max(0, input.employerPfPercent) / 100;
  const employeePf = basic * Math.max(0, input.employeePfPercent) / 100;
  const gratuity = basic * Math.max(0, input.gratuityPercent) / 100;
  const specialAllowance = Math.max(0, cashSalary - basic - hra);
  const incomeTax = calculateIncomeTax({
    salaryIncome: cashSalary,
    additionalDeductions: input.additionalDeductions,
    regime: input.regime,
    taxYear: input.taxYear,
    ...(input.ageBand ? { ageBand: input.ageBand } : {}),
  });
  const annualProfessionalTax = Math.max(0, input.monthlyProfessionalTax) * 12;
  const monthlyTakeHome = Math.max(
    0,
    (cashSalary - employeePf - annualProfessionalTax - incomeTax.totalTax) / 12,
  );

  return {
    annualCtc: ctc,
    cashSalary,
    basic,
    hra,
    specialAllowance,
    employerPf,
    employeePf,
    gratuity,
    incomeTax,
    annualProfessionalTax,
    monthlyTakeHome,
    annualTakeHome: monthlyTakeHome * 12,
  };
}

export interface SipYear {
  year: number;
  invested: number;
  corpus: number;
}

export function calculateSip(
  monthlyInvestment: number,
  annualReturnPercent: number,
  durationYears: number,
  yearlyStepUpPercent = 0,
) {
  const monthlyRate = Math.max(-99, annualReturnPercent) / 1_200;
  const years = Math.max(1, Math.floor(durationYears));
  const monthlyBase = Math.max(0, monthlyInvestment);
  const stepUpRate = Math.max(0, yearlyStepUpPercent) / 100;
  let corpus = 0;
  let totalInvested = 0;
  const yearlyGrowth: SipYear[] = [];

  for (let year = 1; year <= years; year += 1) {
    const monthlyContribution = monthlyBase * (1 + stepUpRate) ** (year - 1);
    for (let month = 0; month < 12; month += 1) {
      corpus = corpus * (1 + monthlyRate) + monthlyContribution;
      totalInvested += monthlyContribution;
    }
    yearlyGrowth.push({ year, invested: totalInvested, corpus });
  }

  return {
    totalInvested,
    estimatedReturns: Math.max(0, corpus - totalInvested),
    finalCorpus: corpus,
    yearlyGrowth,
  };
}

export interface LoanYear {
  year: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
}

export function calculateLoanEmi(principal: number, annualRatePercent: number, years: number) {
  const amount = Math.max(0, principal);
  const termYears = Math.max(1, Math.floor(years));
  const months = termYears * 12;
  const monthlyRate = Math.max(0, annualRatePercent) / 1_200;
  const emi = monthlyRate === 0
    ? amount / months
    : amount * monthlyRate * (1 + monthlyRate) ** months /
      ((1 + monthlyRate) ** months - 1);
  let balance = amount;
  let yearlyPrincipal = 0;
  let yearlyInterest = 0;
  const schedule: LoanYear[] = [];

  for (let month = 1; month <= months; month += 1) {
    const interest = balance * monthlyRate;
    const principalPaid = Math.min(balance, Math.max(0, emi - interest));
    balance = Math.max(0, balance - principalPaid);
    yearlyPrincipal += principalPaid;
    yearlyInterest += interest;

    if (month % 12 === 0) {
      schedule.push({
        year: month / 12,
        principalPaid: yearlyPrincipal,
        interestPaid: yearlyInterest,
        balance,
      });
      yearlyPrincipal = 0;
      yearlyInterest = 0;
    }
  }

  return {
    principal: amount,
    monthlyEmi: emi,
    totalInterest: Math.max(0, emi * months - amount),
    totalRepayment: emi * months,
    schedule,
  };
}

export function formatINR(value: number, maximumFractionDigits = 0) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits,
    minimumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatIndianNumber(value: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(
    Number.isFinite(value) ? value : 0,
  );
}