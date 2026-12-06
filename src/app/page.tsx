import { Clock3, MapPin, Timer, Truck } from 'lucide-react';
import { HeroBrandArt } from '@/components/brand-logo';
import { PrimaryAction } from '@/components/ui';
import { ServiceGrid } from '@/components/service-grid';
import { FleetGallery } from '@/components/fleet-gallery';
import { ContactSection } from '@/components/contact-section';
import { services } from '@/lib/content';
import { photos } from '@/lib/photos';
import { siteConfig as site } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';
import { AvailabilityBadge } from '@/components/availability-badge';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { CustomerReviews, ReviewRating } from '@/components/customer-reviews';

export const metadata = pageMetadata(
  'Winnipeg Towing & Roadside Assistance',
  `Towing, battery boosts, tire changes, lockouts and vehicle recovery in Winnipeg. Call ${site.displayPhone} for service and a quote.`,
  '/',
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-brand-watermark" aria-hidden="true"><HeroBrandArt /></div>
        <div className="container hero-copy">
          <div className="hero-status-row"><AvailabilityBadge /><ReviewRating compact /></div>
          <h1>Winnipeg towing.<br /><em>Ready to help.</em></h1>
          <p className="hero-summary">24/7 towing and roadside assistance. One call.</p>
          <div className="hero-actions"><PrimaryAction label={`Call ${site.displayPhone}`} /><WhatsAppLink compact /></div>
          <ul className="hero-highlights">
            <li><Clock3 aria-hidden="true" /><span><strong>{site.serviceHours}</strong><small>Every day</small></span></li>
            <li><MapPin aria-hidden="true" /><span><strong>Winnipeg</strong><small>Surrounding areas</small></span></li>
            <li><Timer aria-hidden="true" /><span><strong>{site.arrivalEstimateMinutes}-minute arrival estimate</strong><small>Confirm timing on your call</small></span></li>
            <li><Truck aria-hidden="true" /><span><strong>Local & long-distance</strong><small>Vehicle transport</small></span></li>
          </ul>
        </div>
      </section>
      <section className="section container services-section" id="services">
        <div className="section-heading"><h2>Our services<span className="heading-dot">.</span></h2><p>Call for availability and a quote.</p></div>
        <ServiceGrid items={services} />
      </section>
      <section className="gallery-section" id="gallery">
        <div className="container">
          <div className="section-heading"><h2>Service gallery<span className="heading-dot">.</span></h2><p>{site.brandName}</p></div>
          <FleetGallery images={photos} />
          <p className="gallery-note">AI-generated service illustrations.</p>
        </div>
      </section>
      <CustomerReviews />
      <section className="contact-section" id="contact">
        <div className="container">
          <ContactSection />
          <p className="safety-line"><strong>In immediate danger? Call 911.</strong> Use this site only when safely stopped, away from traffic.</p>
        </div>
      </section>
    </>
  );
}
