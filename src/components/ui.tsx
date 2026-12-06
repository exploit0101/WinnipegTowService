import Link from 'next/link';
import { Phone, ShieldCheck } from 'lucide-react';
import { siteConfig as site } from '@/lib/site-config';
export function PrimaryAction({ label = 'Call for a tow', className = '' }: { label?: string; className?: string }) {
  return <a className={`button button-primary ${className}`} href={site.phoneHref}><Phone size={18} aria-hidden="true" />{label}</a>;
}
export function Breadcrumbs({ current }: { current: string }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{current}</span></nav>;
}
export function SafetyNote() {
  return <aside className="safety-note"><ShieldCheck size={21} aria-hidden="true" /><p><strong>In immediate danger? Call 911.</strong> Use this site only when safely stopped, away from traffic.</p></aside>;
}
export function NextStep() {
  return <section className="next-step"><div><h2>Need roadside help?</h2><p>Call for availability and a quote.</p></div><PrimaryAction label={`Call ${site.displayPhone}`} /></section>;
}
