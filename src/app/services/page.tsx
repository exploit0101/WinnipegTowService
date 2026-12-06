import { services } from '@/lib/content';
import { ServiceGrid } from '@/components/service-grid';
import { Breadcrumbs, NextStep } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('Towing & Roadside Services in Winnipeg', 'Towing, vehicle recovery, battery boosts, tire changes, lockouts, fuel delivery and hauling in Winnipeg.', '/services');

export default function ServicesPage() {
  return <div className="container subpage"><Breadcrumbs current="Services" /><div className="page-intro"><h1>Our services.</h1><p>Towing and roadside assistance in Winnipeg. Call for availability and a quote.</p></div><ServiceGrid items={services} /><NextStep /></div>;
}
