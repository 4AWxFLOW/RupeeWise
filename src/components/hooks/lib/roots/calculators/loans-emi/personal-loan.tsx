import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/calculators/loans-emi/personal-loan')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/calculators/loans-emi/personal-loan"!</div>
}
