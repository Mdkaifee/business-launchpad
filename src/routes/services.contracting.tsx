import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead } from '@/components/site/ServicePage';

export const Route = createFileRoute('/services/contracting')({
  head: () => servicePageHead('contracting'),
  component: ContractingPage,
});

function ContractingPage() {
  return <ServicePage id="contracting" />;
}
