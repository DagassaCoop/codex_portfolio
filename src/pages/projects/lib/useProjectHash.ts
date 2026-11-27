'use client';

import { useEffect, useRef } from 'react';

import { parseProjectAnchor } from '@/entities/project';

/**
 * Opens the notebook on the project the URL's hash names ("#tav-ii" → `open(2)`): once on load
 * (Home cards link to `/projects#tav-ii`) and whenever the hash changes. The browser scrolls to
 * the anchor itself; `open` only chooses the page.
 */
export function useProjectHash(open: (tav: number) => void) {
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
  });

  useEffect(() => {
    const read = () => {
      const tav = parseProjectAnchor(window.location.hash);
      if (tav != null) openRef.current(tav);
    };
    // On load, wait a frame: after a client navigation Next.js settles scroll and focus first
    const frame = requestAnimationFrame(read);
    window.addEventListener('hashchange', read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', read);
    };
  }, []);
}
