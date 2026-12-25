import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, NextStep, PrimaryAction } from '@/components/ui';
import { ContactSection } from '@/components/contact-section';
import { siteConfig as site } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';
import { publicAssetPath } from '@/lib/asset-path';
import { photos } from '@/lib/photos';

const pages = {
  about: { title: 'About us.', description: 'Towing and roadside assistance in Winnipeg and the surrounding areas.', name: 'About' },
  contact: { title: 'Contact us.', description: `Call ${site.displayPhone} for towing and roadside assistance in Winnipeg.`, name: 'Contact' },
  'rates-and-disclosures': { title: 'Rates & service details.', description: 'Get a quote for your vehicle, pickup and destination.', name: 'Rates & service details' },
  privacy: { title: 'Privacy.', description: 'How we handle website and telephone enquiries.', name: 'Privacy' },
  terms: { title: 'Website terms.', description: 'Information about enquiries and service arrangements.', name: 'Terms' },
  accessibility: { title: 'Accessibility.', description: 'Help using this website.', name: 'Accessibility' },
};
type PageKey = keyof typeof pages;
type Props = { params: Promise<{ page: string }> };
function findPage(slug: string) { if (!Object.hasOwn(pages, slug)) notFound(); return pages[slug as PageKey]; }
export function generateStaticParams() { return Object.keys(pages).map(page => ({ page })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const slug = (await params).page;
  const page = findPage(slug);
  return pageMetadata(page.name, page.description, `/${slug}`);
}
function Phone() { return <a href={site.phoneHref}>{site.displayPhone}</a>; }

export default async function InformationPage({ params }: Props) {
  const slug = (await params).page;
  const page = findPage(slug);
  return (
    <div className="container subpage">
      <Breadcrumbs current={page.name} />
      <div className="page-intro"><h1>{page.title}</h1>{slug !== 'contact' && <p>{page.description}</p>}</div>
      {slug === 'about' && <>
        <div className="about-page">
          <figure><Image src={publicAssetPath(photos[0].src)} alt={photos[0].alt} width={photos[0].width} height={photos[0].height} sizes="(max-width: 760px) 90vw, 40vw" loading="eager" /></figure>
          <div className="document-content">
            <h2>Winnipeg Car Towing Service</h2>
            <p>We provide towing, vehicle recovery, battery boosts, lockout help, fuel delivery and tire changes. Local and long-distance hauling is also available by enquiry.</p>
            <p>Call with your vehicle, pickup location and destination for availability and a quote.</p>
            <p>{site.serviceHours}, every day.</p>
            <PrimaryAction label={`Call ${site.displayPhone}`} />
          </div>
        </div>
      </>}
      {slug === 'contact' && <>
        <ContactSection />
        <div className="document-content location-note"><h2>Location</h2><p>{site.address}</p><p>Call before visiting.</p><a className="text-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">View on Google Maps</a></div>
      </>}
      {slug === 'rates-and-disclosures' && <div className="document-content">
        <h2>Call for a quote</h2><p>Pricing depends on your vehicle, pickup, destination and the equipment needed. Call <Phone /> to discuss your service.</p>
        <h2>Before agreeing to service</h2><ul><li>Confirm the work, destination and service provider.</li><li>Ask for the total in Canadian dollars, including taxes and possible additional fees.</li><li>Confirm payment methods, cancellation terms and any storage charges.</li><li>Agree on any changes to the work or price before they proceed.</li></ul>
        <p>Arrival estimates depend on location, weather, traffic and equipment availability. Keep your agreed quote and invoice.</p><NextStep />
      </div>}
      {slug === 'privacy' && <div className="document-content">
        <h2>Telephone enquiries</h2><p>Telephone links open your calling app. This website does not record calls. Share only the details needed for your enquiry; ask the call handler how that information will be used.</p>
        <h2>Website information</h2><p>Your appearance preference and analytics cookie choice are saved in your browser. The site does not request device location or collect online service requests. The hosting provider may process connection information to deliver and protect the website.</p>
        <h2>Analytics and cookies</h2><p>We use Google Analytics to understand website visits and improve the site. Analytics cookies are allowed only after you choose Allow analytics. When cookies are declined, Google may receive limited measurements without cookies, including page and connection information. Advertising personalization and Google Signals are disabled in this website’s tag.</p>
        <p>You can change your choice at any time using Cookie settings in the footer. Choosing Decline also removes accessible Google Analytics cookies from this domain. Learn more about <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.</p>
        <p>Google Maps opens as an external service with its own privacy practices.</p>
        <h2>WhatsApp</h2><p>The WhatsApp link opens a chat with our business number and an editable message. You choose whether to send it. WhatsApp’s privacy practices apply; no chat widget loads on this website.</p>
        <h2>Privacy questions</h2><p>Call <Phone /> about access, correction or deletion of information shared with the business.</p>
      </div>}
      {slug === 'terms' && <div className="document-content">
        <h2>Service arrangements</h2><p>Confirm availability, the service provider, equipment, destination, price and expected timing by phone. Visiting this website does not book service or confirm dispatch.</p>
        <h2>Quotes and changes</h2><p>Agree on the full quote and any additional charges before work begins. Ask about payment, cancellation and refund terms. Keep your quote and invoice.</p>
        <h2>Safety and availability</h2><p>Arrival estimates can change with traffic, weather and safe access. Use this website only when safely stopped. If there is immediate danger, call 911.</p>
        <h2>Questions</h2><p>Call <Phone /> about your enquiry or contact the provider named on your invoice about a completed service.</p>
      </div>}
      {slug === 'accessibility' && <div className="document-content">
        <h2>Keyboard access</h2><p>Use Tab to move between controls and Enter or Space to activate them. A skip link goes directly to the content. The moving service strip can be paused.</p>
        <h2>Gallery and appearance</h2><p>Use the gallery buttons or left/right keys to change images; Escape closes the gallery. Browser zoom, light and dark themes, and reduced-motion preferences are supported.</p>
        <h2>Need help?</h2><p>Call <Phone /> and describe the page or control you need help with.</p>
      </div>}
    </div>
  );
}
