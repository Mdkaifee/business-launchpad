import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead } from '@/components/site/ServicePage';

export const Route = createFileRoute('/services/hvac')({
  head: () => servicePageHead('hvac'),
  component: HvacPage,
});

function HvacPage() {
  return <ServicePage id="hvac" />;
}
