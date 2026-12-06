import Link from 'next/link';
import type { Service } from '@/lib/content';
import { ServiceIcon } from './service-icon';
export function ServiceGrid({ items }: { items: Service[] }) {
  return <div className="service-grid">{items.map(service => <Link className="service-card" key={service.id} href={`/services/${service.id}`}><span className="service-icon-wrap"><ServiceIcon icon={service.icon} size={32}/></span><span><h3>{service.name}</h3><p>{service.short}</p></span></Link>)}</div>;
}
