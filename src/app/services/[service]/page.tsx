import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ChevronDown, Phone } from 'lucide-react';
import { services } from '@/lib/content';
import { siteConfig as site } from '@/lib/site-config';
import { Breadcrumbs, PrimaryAction, SafetyNote } from '@/components/ui';
import { ServiceIcon } from '@/components/service-icon';
import { ServiceGrid } from '@/components/service-grid';
import { pageMetadata, JsonLd } from '@/lib/seo';
import { isProductionSite, siteUrl } from '@/lib/deployment';
import { publicAssetPath } from '@/lib/asset-path';

export function generateStaticParams() { return services.map(service => ({ service: service.id })); }
export const dynamicParams = false;
type Props = { params: Promise<{ service: string }> };
function findService(id: string) { const service = services.find(item => item.id === id); if (!service) notFound(); return service; }
export async function generateMetadata({ params }: Props) {
  const service = findService((await params).service);
  return pageMetadata(`${service.name} in Winnipeg`, `${service.short} Call ${site.displayPhone} for ${service.name.toLowerCase()} in Winnipeg.`, `/services/${service.id}`);
}
export default async function ServicePage({ params }: Props) {
  const service = findService((await params).service);
  return <>
    <section className="service-hero"><div className="container">
      <Breadcrumbs current={service.name} />
      <div className="service-hero-grid"><div>
        <h1>{service.name}<br /><em>in Winnipeg.</em></h1>
        <p>{service.intro}</p>
        <div className="hero-actions"><PrimaryAction label={`Call ${site.displayPhone}`} /></div>
        <p className="service-hours">{site.serviceHours} daily</p>
      </div><div className="service-hero-art">
        <Image src={publicAssetPath(service.id === 'vehicle-recovery' ? '/images/winnipeg-winter-recovery.webp' : service.id.includes('hauling') ? '/images/winnipeg-vehicle-transport.webp' : '/images/winnipeg-flatbed.webp')} alt={service.id === 'vehicle-recovery' ? 'White vehicle stopped in snow' : service.id.includes('hauling') ? 'Pickup secured for vehicle transport' : 'Flatbed tow truck on a snowy residential street'} width={600} height={800} sizes="(max-width: 760px) 90vw, 40vw" loading="eager" />
        <span className="service-art-badge"><ServiceIcon icon={service.icon} size={38} /></span>
      </div></div>
    </div></section>
    <div className="container service-body">
      <div className="service-body-grid"><section>
        <h2>What we can help with</h2>
        <ul className="scope-list">{service.scope.map(line => <li key={line}><Check size={19} aria-hidden="true" />{line}</li>)}</ul>
        <details className="service-limits"><summary>Service details & safety<ChevronDown size={18} aria-hidden="true" /></summary><p>{service.note}</p></details>
        <p className="service-quote-note">Call to confirm your service, quote and arrival estimate. <Link href="/rates-and-disclosures">Rates & service details</Link></p>
      </section><aside className="prepare-panel">
        <h2>Before you call</h2><ul>{service.prepare.map(line => <li key={line}>{line}</li>)}</ul>
        <a className="button button-primary" href={site.phoneHref}><Phone size={17} aria-hidden="true" />Call {site.displayPhone}</a>
      </aside></div>
      <section className="related-section"><div className="section-heading"><h2>Other services</h2><Link className="text-link" href="/services">All services</Link></div><ServiceGrid items={services.filter(item => item.id !== service.id).slice(0, 4)} /></section>
      <SafetyNote />
    </div>
    {isProductionSite && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.short, url: siteUrl(`/services/${service.id}`), areaServed: 'Winnipeg, Manitoba', provider: { '@id': `${siteUrl('/')}#organization` } }} />}
  </>;
}
