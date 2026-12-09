'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ComingSoon } from './ComingSoon';

const NAV = [
  { href: '/#journey', label: 'The Journey' },
  { href: '/#academy', label: 'The Academy' },
  { href: '/#features', label: 'Features' },
  { href: '/#membership', label: 'Membership' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'border-b border-line-soft bg-ink/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 md:h-20 md:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="STOICUM — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-mark.png" alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-[7px]" />
          <span className="font-serif text-[1.35rem] font-medium tracking-[0.32em] text-ivory">STOICUM</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-[0.82rem] tracking-wide text-parchment transition-colors hover:text-gold">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <ComingSoon label="Sign In" note="The web app is coming soon" variant="text" />
          <a
            href="/#get-the-app"
            className="border border-gold/60 px-5 py-2.5 text-[0.78rem] font-medium tracking-[0.14em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink"
          >
            Get the App
          </a>
        </div>

        <button
          type="button"
          className="relative h-10 w-10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute left-2 right-2 top-[15px] h-px bg-ivory transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
          <span className={`absolute left-2 right-2 top-[25px] h-px bg-ivory transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line-soft bg-ink px-6 pb-10 pt-8 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line-soft py-5 font-serif text-3xl text-ivory">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="mt-10 flex flex-col gap-4">
          <a href="/#get-the-app" onClick={() => setOpen(false)} className="border border-gold/60 py-4 text-center text-sm tracking-[0.14em] text-gold uppercase">
            Get the App
          </a>
          <ComingSoon label="Sign In" note="The web app is coming soon" variant="block" />
        </div>
      </div>
    </header>
  );
}
