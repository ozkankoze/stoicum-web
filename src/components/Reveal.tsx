'use client';

import { useEffect } from 'react';

/**
 * Marks the document as JS-enabled before paint (so .reveal elements start hidden only when they can be revealed),
 * then reveals them on scroll. Reduced motion: CSS shows everything immediately.
 */
export function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />;
}

export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
