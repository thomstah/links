'use client';

import { useEffect } from 'react';

/**
 * The portfolio app hosts the one visit collector for every subdomain, since
 * it is the site with a server and the ntfy topic. Sending to it keeps the
 * topic out of this page's source, where anyone could subscribe to it.
 */
const ENDPOINT = 'https://portfolio.thommyxay.com/api/visit';

/**
 * Tells the collector a real person opened the page.
 *
 * Fires once per browser session so a reload or a return visit in the same tab
 * stays quiet, and requires JavaScript to run, which already filters the
 * simpler crawlers before the server-side check sees them.
 */
export function VisitBeacon() {
  useEffect(() => {
    const KEY = 'visit-reported';
    try {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, '1');
    } catch {
      // Private browsing can refuse storage; reporting twice is harmless.
    }

    void fetch(ENDPOINT, {
      method: 'POST',
      // text/plain makes this a CORS "simple request", so the browser sends it
      // straight away instead of asking permission with a preflight first.
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ referrer: document.referrer, path: window.location.pathname }),
      keepalive: true,
    }).catch(() => {
      // Never let analytics surface as an error to a visitor.
    });
  }, []);

  return null;
}
