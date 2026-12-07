import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead } from '@/components/site/ServicePage';

export const Route = createFileRoute('/services/it')({
  head: () => servicePageHead('it'),
  component: ItPage,
});

function ItPage() {
  return <ServicePage id="it" />;
}
