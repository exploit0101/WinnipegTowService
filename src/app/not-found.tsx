import Link from 'next/link';
import { PrimaryAction } from '@/components/ui';
export default function NotFound() { return <div className="container subpage not-found"><span className="eyebrow">A SMALL DETOUR</span><h1>This road ends here.</h1><p>We couldn’t find that page. Head back to the services or call to discuss the help you need.</p><div className="hero-actions"><Link className="button button-secondary" href="/services">Browse services</Link><PrimaryAction/></div></div>; }
