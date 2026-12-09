import Link from 'next/link';
import { SITE } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-line-soft bg-ink">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-10 md:py-20">
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-3" aria-label="STOICUM — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-mark.png" alt="" width={34} height={34} className="h-[34px] w-[34px] rounded-[8px]" />
            <span className="font-serif text-2xl tracking-[0.32em] text-ivory">STOICUM</span>
          </Link>
          <p className="max-w-xs font-serif text-lg italic leading-snug text-parchment">{SITE.brandLine}</p>
        </div>

        <div>
          <p className="eyebrow mb-5 !text-muted">Explore</p>
          <ul className="flex flex-col gap-3 text-sm text-parchment">
            <li><a className="hover:text-gold" href="/#journey">The Journey</a></li>
            <li><a className="hover:text-gold" href="/#academy">The Academy</a></li>
            <li><a className="hover:text-gold" href="/#membership">Membership</a></li>
            <li><Link className="hover:text-gold" href="/journal/">Journal</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5 !text-muted">Company</p>
          <ul className="flex flex-col gap-3 text-sm text-parchment">
            <li><Link className="hover:text-gold" href="/support/">Support</Link></li>
            <li><a className="hover:text-gold" href={`mailto:${SITE.emails.support}`}>Contact</a></li>
            <li><Link className="hover:text-gold" href="/privacy/">Privacy Policy</Link></li>
            <li><Link className="hover:text-gold" href="/terms/">Terms of Use</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5 !text-muted">Follow</p>
          <ul className="flex flex-col gap-3 text-sm text-parchment">
            <li><a className="hover:text-gold" href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a className="hover:text-gold" href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a></li>
            <li className="text-muted">{SITE.social.handle}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line-soft">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-6 py-6 text-xs text-faint md:flex-row md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} STOICUM. All rights reserved.</p>
          <p>AI mentors are inspired by Stoic philosophy. They are not the historical philosophers, and not therapists.</p>
        </div>
      </div>
    </footer>
  );
}
