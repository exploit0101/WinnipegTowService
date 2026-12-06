import { Clock3, MapPin } from 'lucide-react';
import { BrandMark } from '@/components/brand-logo';
import { PrimaryAction } from '@/components/ui';
import { ServiceGrid } from '@/components/service-grid';
import { FleetGallery } from '@/components/fleet-gallery';
import { ContactSection } from '@/components/contact-section';
import { services } from '@/lib/content';
import { photos } from '@/lib/photos';
import { siteConfig as site } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Winnipeg Towing & Roadside Assistance',
  `Towing, battery boosts, tire changes, lockouts and vehicle recovery in Winnipeg. Call ${site.displayPhone} for service and a quote.`,
  '/',
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-brand-watermark" aria-hidden="true"><BrandMark /></div>
        <div className="container hero-copy">
          <h1>Winnipeg towing.<br /><em>Ready to help.</em></h1>
          <p className="hero-summary">Towing and roadside assistance. One call.</p>
          <div className="hero-actions"><PrimaryAction label={`Call ${site.displayPhone}`} /></div>
          <ul className="hero-highlights">
            <li><Clock3 aria-hidden="true" /><span><strong>{site.serviceHours}</strong><small>Every day</small></span></li>
            <li><MapPin aria-hidden="true" /><span><strong>Winnipeg</strong><small>Surrounding areas</small></span></li>
          </ul>
        </div>
      </section>
      <section className="section container services-section" id="services">
        <div className="section-heading"><h2>Our services<span className="heading-dot">.</span></h2><p>Call for availability and a quote.</p></div>
        <ServiceGrid items={services} />
      </section>
      <section className="gallery-section" id="gallery">
        <div className="container">
          <div className="section-heading"><h2>On the road<span className="heading-dot">.</span></h2><p>Winnipeg Car Towing Service</p></div>
          <FleetGallery images={photos} />
        </div>
      </section>
      <section className="contact-section" id="contact">
        <div className="container">
          <ContactSection />
          <p className="safety-line"><strong>In immediate danger? Call 911.</strong> Use this site only when safely stopped, away from traffic.</p>
        </div>
      </section>
    </>
  );
}
