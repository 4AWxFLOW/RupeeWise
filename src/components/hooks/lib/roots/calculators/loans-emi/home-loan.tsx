
import { createFileRoute } from "@tanstack/react-router";
import { LoansEmiPage } from "../loans-emi";

export const Route = createFileRoute("/calculators/loans-emi/home-loan")({
  component: () => <LoansEmiPage initialLoanType="Home Loan" />,
});
