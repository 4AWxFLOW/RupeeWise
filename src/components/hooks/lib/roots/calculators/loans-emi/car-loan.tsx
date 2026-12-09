
import { createFileRoute } from "@tanstack/react-router";
import { LoansEmiPage } from "../loans-emi";

export const Route = createFileRoute("/calculators/loans-emi/car-loan")({
  component: () => <LoansEmiPage initialLoanType="Car Loan" />,
});
