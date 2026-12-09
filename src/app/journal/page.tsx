import type { Metadata } from 'next';
import { ARTICLES } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Essays on Stoic philosophy and practice from STOICUM.',
  alternates: { canonical: '/journal/' },
};

export default function JournalIndex() {
  return (
    <div className="bg-ink pb-32 pt-36 md:pt-44">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10">
        <p className="eyebrow">The Journal</p>
        <h1 className="display mt-6 text-[clamp(2.8rem,7vw,5rem)] text-ivory">
          Notes on <span className="italic text-gold">the Stoic life.</span>
        </h1>
        <div className="rule-gold mt-12" />
        {ARTICLES.length === 0 ? (
          <p className="mt-12 max-w-lg text-[1.05rem] leading-relaxed text-parchment">The first essays are being written. They will appear here.</p>
        ) : (
          <ul className="mt-12 flex flex-col">
            {ARTICLES.map((a) => (
              <li key={a.slug} className="border-t border-line py-8">
                <a href={`/journal/${a.slug}/`} className="group block">
                  <p className="text-xs tracking-[0.2em] text-muted uppercase">{a.date}</p>
                  <h2 className="mt-2 font-serif text-3xl text-ivory group-hover:text-gold">{a.title}</h2>
                  <p className="mt-3 max-w-2xl text-parchment">{a.excerpt}</p>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
