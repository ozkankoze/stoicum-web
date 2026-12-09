import type { ReactNode } from 'react';

/** Shared frame for Privacy, Terms and Support. `draft` shows an honest banner until the owner approves the text. */
export function LegalPage({ overline, title, updated, draft = false, children }: { overline: string; title: string; updated: string; draft?: boolean; children: ReactNode }) {
  return (
    <div className="bg-ink pb-32 pt-36 md:pt-44">
      <div className="mx-auto max-w-[760px] px-6">
        <p className="eyebrow">{overline}</p>
        <h1 className="display mt-6 text-[clamp(2.8rem,7vw,4.6rem)] text-ivory">{title}</h1>
        <p className="mt-5 text-sm text-muted">Last updated: {updated}</p>
        {draft ? (
          <p role="note" className="mt-8 border-l border-gold py-1 pl-4 text-sm leading-relaxed text-gold-soft">
            Draft — this text is under review and is not yet final. It will be published in its final form before the STOICUM app is released.
          </p>
        ) : null}
        <div className="rule-gold mt-12" />
        <article className="prose-stoic mt-4">{children}</article>
      </div>
    </div>
  );
}
