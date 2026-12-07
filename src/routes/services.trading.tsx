import { createFileRoute } from '@tanstack/react-router';
import { ServicePage, servicePageHead } from '@/components/site/ServicePage';

export const Route = createFileRoute('/services/trading')({
  head: () => servicePageHead('trading'),
  component: TradingPage,
});

function TradingPage() {
  return <ServicePage id="trading" />;
}
