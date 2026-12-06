import { Clock3, MapPin, Phone } from 'lucide-react';
import { siteConfig as site } from '@/lib/site-config';
import { WhatsAppLink } from './whatsapp-link';

export function ContactSection() {
  return (
    <div className="contact-panel">
      <div>
        <h2>Need a tow?<br /><em>Give us a call.</em></h2>
        <p>Towing, recovery and roadside help in Winnipeg.</p>
      </div>
      <div className="contact-details">
        <a className="contact-number" href={site.phoneHref}><Phone size={25} aria-hidden="true" /><span>{site.displayPhone}</span></a>
        <p><Clock3 size={18} aria-hidden="true" />{site.serviceHours} daily</p>
        <p><MapPin size={18} aria-hidden="true" />Winnipeg & surrounding areas</p>
        <WhatsAppLink />
      </div>
    </div>
  );
}
