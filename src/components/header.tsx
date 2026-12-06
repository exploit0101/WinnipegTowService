'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BrandLogo } from './brand-logo';
import { ThemeToggle } from './theme-toggle';
import { ServiceTicker } from './service-ticker';
import { services } from '@/lib/content';
import { siteConfig as site } from '@/lib/site-config';
export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const chrome = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = chrome.current;
    if (!element) return;
    const updateHeight = () => document.documentElement.style.setProperty('--site-chrome-height', `${element.getBoundingClientRect().height}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  return <div className="site-chrome" ref={chrome}>
    <ServiceTicker items={services}/>
    <header className="site-header"><div className="container header-inner">
      <Link href="/" className="brand" aria-label={`${site.brandName} home`} onClick={() => setOpen(false)}><BrandLogo/></Link>
      <nav className={`navigation ${open ? 'is-open' : ''}`} id="main-navigation" aria-label="Main navigation">
        {[['Services','/#services'],['Gallery','/#gallery'],['Reviews','/#reviews'],['Contact','/#contact']].map(([label,href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <div className="header-tools"><ThemeToggle/><a className="header-phone" href={site.phoneHref}><Phone size={17} aria-hidden="true"/><span>{site.displayPhone}</span><span className="mobile-call-label">Call now</span></a><button ref={toggle} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
    </div></header>
  </div>;
}
