'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { analyticsConsentKey, updateAnalyticsConsent, type AnalyticsConsent } from '@/lib/analytics';

export function AnalyticsPreferences() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    let choice: string | null = null;
    try { choice = localStorage.getItem(analyticsConsentKey); } catch { /* Show the choice when storage is unavailable. */ }
    setOpen(choice !== 'granted' && choice !== 'denied');
    setReady(true);
  }, []);

  function choose(consent: AnalyticsConsent) {
    updateAnalyticsConsent(consent);
    setOpen(false);
    if (restoreFocus.current) trigger.current?.focus();
  }

  if (!ready) return null;
  return <>
    <button className="cookie-settings-trigger" type="button" ref={trigger} aria-label="Cookie settings" aria-controls="analytics-preferences" aria-expanded={open} onClick={() => { restoreFocus.current = true; setOpen(true); }}>Cookie settings</button>
    {open && <section id="analytics-preferences" className="analytics-preferences" role="region" aria-labelledby="analytics-preferences-heading">
      <h2 id="analytics-preferences-heading">Analytics cookies</h2>
      <p>We use Google Analytics to understand how visitors use this website. You can allow or decline analytics cookies. <Link href="/privacy">Privacy information</Link></p>
      <div className="analytics-preferences-actions">
        <button type="button" onClick={() => choose('granted')}>Allow analytics</button>
        <button type="button" onClick={() => choose('denied')}>Decline</button>
      </div>
    </section>}
  </>;
}
