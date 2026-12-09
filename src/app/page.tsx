import { ComingSoon } from '@/components/ComingSoon';
import { Phone } from '@/components/Phone';
import { RevealObserver } from '@/components/Reveal';
import { AUDIO_SAMPLES, CHAPTERS, MENTORS, SITE, fmtDuration } from '@/lib/site';

/* eslint-disable @next/next/no-img-element */

function Img({ src, alt, className = '', eager = false, w, h }: { src: string; alt: string; className?: string; eager?: boolean; w: number; h: number }) {
  return <img src={src} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />;
}

function SectionHead({ overline, title, children, center = false }: { overline: string; title: React.ReactNode; children?: React.ReactNode; center?: boolean }) {
  return (
    <div className={`reveal flex flex-col gap-6 ${center ? 'items-center text-center' : ''}`}>
      <p className="eyebrow">{overline}</p>
      <h2 className="display text-[clamp(2.6rem,6vw,5.2rem)] text-ivory">{title}</h2>
      {children ? <div className={`max-w-xl text-[1.05rem] leading-relaxed text-parchment ${center ? 'mx-auto' : ''}`}>{children}</div> : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <RevealObserver />

      {/* ───────────── Hero ───────────── */}
      <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink">
        <div aria-hidden className="hero-light absolute right-[-10%] top-[8%] -z-10 h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(closest-side,rgba(197,164,109,0.22),rgba(197,164,109,0.06)_55%,transparent)] md:right-[2%]" />
        <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[58%]">
          <Img src="/img/hero-statue.webp" alt="Marble bust of Marcus Aurelius in warm, low light" w={948} h={1262} eager className="h-full w-full object-cover object-[60%_20%] opacity-80 md:opacity-100" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0c0a_0%,rgba(11,12,10,0.85)_30%,rgba(11,12,10,0.25)_70%,rgba(11,12,10,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b0c0a_0%,transparent_35%,transparent_80%,rgba(11,12,10,0.7)_100%)]" />
        </div>

        <div className="mx-auto w-full max-w-[1320px] px-6 pb-20 pt-32 md:px-10">
          <div className="max-w-[44rem]">
            <p className="eyebrow reveal">Stoic philosophy for modern life</p>
            <h1 className="display reveal mt-8 text-[clamp(4.2rem,12vw,10.5rem)] text-ivory">
              Master
              <br />
              <span className="italic text-gold">Yourself.</span>
            </h1>
            <p className="reveal mt-10 font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight text-ivory">Ancient wisdom for the challenges of modern life.</p>
            <p className="reveal mt-5 max-w-lg text-[1.02rem] leading-relaxed text-parchment">
              A guided journey through Stoic philosophy, daily reflection, and timeless wisdom to help you live with clarity, discipline, and purpose.
            </p>
            <div className="reveal mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#journey" className="bg-gold px-8 py-4 text-center text-[0.8rem] font-semibold tracking-[0.18em] text-ink uppercase transition-colors hover:bg-ivory">
                Begin the Journey
              </a>
              <ComingSoon label="App Store" note="Coming soon on the" variant="badge" />
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
          <span className="text-[0.6rem] tracking-[0.35em] text-faint uppercase">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* ───────────── The Philosophy ───────────── */}
      <section aria-labelledby="philosophy" className="relative bg-charcoal py-28 md:py-40">
        <div className="mx-auto grid max-w-[1320px] gap-16 px-6 md:grid-cols-[1fr_1.1fr] md:gap-24 md:px-10">
          <div className="reveal flex flex-col gap-7">
            <p className="eyebrow">The Philosophy</p>
            <h2 id="philosophy" className="display text-[clamp(2.4rem,5vw,4.4rem)] text-ivory">
              Two thousand years old.
              <br />
              <span className="italic text-parchment">Never more needed.</span>
            </h2>
            <p className="max-w-md text-[1.05rem] leading-relaxed text-parchment">
              Stoicism was written for people under pressure — an emperor at war, a statesman in exile, a teacher who had been a slave. It asks one plain
              question: what is truly up to you? STOICUM turns that question into a daily practice.
            </p>
          </div>
          <ul className="flex flex-col">
            {[
              ['Clarity', 'chaos'],
              ['Discipline', 'impulse'],
              ['Purpose', 'distraction'],
              ['Virtue', 'validation'],
            ].map(([a, b], i) => (
              <li key={a} className="reveal flex items-baseline justify-between gap-6 border-t border-line py-7 last:border-b md:py-9" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="display text-[clamp(2.2rem,4.6vw,3.8rem)] text-ivory">{a}</span>
                <span className="font-serif text-[clamp(1.1rem,2vw,1.5rem)] italic text-muted">
                  over <span className="text-gold-soft">{b}</span>.
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── The 90-Day Journey ───────────── */}
      <section id="journey" aria-labelledby="journey-title" className="relative overflow-hidden bg-ink py-28 md:py-40">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <div className="grid items-end gap-14 md:grid-cols-[1.3fr_1fr]">
            <SectionHead overline="The 90-Day Journey" title={<span id="journey-title">The Path to<br /><span className="italic text-gold">Self-Mastery.</span></span>}>
              Nine chapters. One day at a time. Each lesson pairs a passage from the Stoics with a practice for the day and a question to carry into the evening.
            </SectionHead>
            <dl className="reveal grid grid-cols-2 gap-x-10 gap-y-8 border-t border-line pt-8">
              {[
                ['90', 'guided lessons'],
                ['9', 'transformative chapters'],
                ['5h+', 'audio narration'],
                ['Daily', 'reflection & practice'],
              ].map(([v, k]) => (
                <div key={k}>
                  <dt className="sr-only">{k}</dt>
                  <dd className="display text-5xl text-ivory">{v}</dd>
                  <dd className="mt-2 text-xs tracking-[0.18em] text-muted uppercase">{k}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="mt-20 grid grid-cols-1 gap-px bg-line-soft sm:grid-cols-2 lg:grid-cols-3">
            {CHAPTERS.map((c) => (
              <li key={c.n} className="reveal group relative aspect-[5/4] overflow-hidden bg-ink sm:aspect-[4/5]">
                <Img src={`/img/ch-${c.img}.webp`} alt="" w={700} h={930} className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,12,10,0.15)_0%,rgba(11,12,10,0.35)_45%,rgba(11,12,10,0.95)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-7 md:p-8">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-2xl text-gold">{c.n}</span>
                    <span className="text-[0.65rem] tracking-[0.22em] text-muted uppercase">Days {c.days}</span>
                  </div>
                  <h3 className="font-serif text-[2rem] leading-none text-ivory">{c.title}</h3>
                  <p className="max-w-xs text-sm leading-relaxed text-parchment">{c.theme}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-24 grid items-center gap-16 md:grid-cols-[1fr_auto]">
            <p className="reveal display max-w-3xl text-[clamp(2rem,4.4vw,3.6rem)] text-ivory">
              90 days to build the foundation.
              <br />
              <span className="italic text-gold">A lifetime to master yourself.</span>
            </p>
            <div className="reveal mx-auto w-[230px] md:w-[250px]">
              <Phone src="/shots/journey.webp" alt="The Journey screen in the STOICUM app: The Path to Self-Mastery, nine chapters." />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── The Academy ───────────── */}
      <section id="academy" aria-labelledby="academy-title" className="relative bg-charcoal py-28 md:py-40">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <SectionHead overline="The Academy" title={<span id="academy-title">Four mentors.<br /><span className="italic text-parchment">One tradition.</span></span>}>
            Ask a question about your day and talk it through with an AI mentor shaped by a Stoic voice. They are AI guides inspired by the philosophers’
            writings — not the historical people themselves, and not therapists.
          </SectionHead>

          <div className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {MENTORS.map((m, i) => (
              <article key={m.id} className="reveal flex flex-col gap-5" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="relative aspect-[4/5] overflow-hidden border border-line">
                  <Img src={`/img/mentor-${m.id}.webp`} alt={`Marble bust representing ${m.name}`} w={820} h={1025} className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 border border-gold/50 bg-ink/70 px-2.5 py-1 text-[0.6rem] tracking-[0.2em] text-gold uppercase backdrop-blur">
                    {m.free ? 'Free' : 'Premium'}
                  </span>
                </div>
                <div>
                  <p className="eyebrow !text-gold-soft">{m.title}</p>
                  <h3 className="mt-2 font-serif text-[2rem] leading-none text-ivory">{m.name}</h3>
                  <p className="mt-3 font-serif text-lg italic text-gold">{m.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-parchment">{m.approach}</p>
                  <p className="mt-4 text-[0.7rem] tracking-[0.18em] text-muted uppercase">{m.focus.join(' · ')}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="reveal mt-16 border-t border-line pt-6 text-xs leading-relaxed text-faint">
            AI guides inspired by Stoic philosophy. Not real people, not medical or psychological advice. In a crisis, contact local emergency services.
          </p>
        </div>
      </section>

      {/* ───────────── Listen to Wisdom ───────────── */}
      <section id="features" aria-labelledby="listen-title" className="grain relative overflow-hidden bg-ink py-28 md:py-40">
        <div aria-hidden className="absolute left-[-20%] top-[20%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(closest-side,rgba(197,164,109,0.12),transparent)]" />
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-20 px-6 md:grid-cols-[auto_1fr] md:px-10">
          <div className="reveal order-2 mx-auto w-[250px] md:order-1 md:w-[290px]">
            <Phone src="/shots/lesson-900.webp" alt="The STOICUM lesson audio player with 15-second skips, playback speed and download." />
          </div>
          <div className="order-1 md:order-2">
            <SectionHead overline="Listen to Wisdom" title={<span id="listen-title">Every lesson,<br /><span className="italic text-gold">read aloud.</span></span>}>
              All ninety lessons are narrated by one calm, unhurried voice — for the morning walk, the commute, or the quiet before sleep.
            </SectionHead>
            <ul className="reveal mt-10 grid grid-cols-1 gap-x-10 gap-y-3 text-[0.95rem] text-parchment sm:grid-cols-2">
              {['90 narrated lessons', 'Over 5 hours of audio', 'Adjustable playback speed', 'Offline listening', 'Background playback'].map((f) => (
                <li key={f} className="flex items-center gap-3 border-b border-line-soft py-3">
                  <span className="h-px w-4 bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto mt-24 max-w-[1320px] px-6 md:px-10">
          <ul className="-mx-6 flex snap-x gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
            {AUDIO_SAMPLES.map((a) => (
              <li key={a.day} className="reveal w-[62vw] shrink-0 snap-start sm:w-[40vw] md:w-auto">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Img src={`/img/${a.img}.webp`} alt="" w={560} h={744} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(11,12,10,0.92)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[0.62rem] tracking-[0.22em] text-gold uppercase">Day {String(a.day).padStart(2, '0')}</p>
                    <p className="mt-1 font-serif text-xl leading-tight text-ivory">{a.title}</p>
                    <p className="mt-2 flex items-center gap-2 text-xs text-muted">
                      <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" className="fill-gold">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      {fmtDuration(a.sec)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Daily Practice ───────────── */}
      <section aria-labelledby="daily-title" className="bg-charcoal py-28 md:py-40">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <div className="grid items-end gap-14 md:grid-cols-[1.3fr_1fr]">
            <SectionHead overline="Daily Practice" title={<span id="daily-title">Philosophy is<br /><span className="italic text-parchment">a daily act.</span></span>}>
              The Stoics did not separate thinking from living. STOICUM gives every day a shape: something to read, something to do, and a moment to look back.
            </SectionHead>
            <div className="reveal mx-auto w-[230px] md:ml-auto md:mr-0 md:w-[250px]">
              <Phone src="/shots/today.webp" alt="The Today screen in STOICUM with the daily wisdom from Epictetus." />
            </div>
          </div>

          <div className="mt-24 grid gap-px bg-line-soft md:grid-cols-2">
            {[
              { t: 'Daily Wisdom', d: 'A verified passage from the Stoics each morning — with its source and translation, never a misattributed quote.', img: 'library', when: 'Morning' },
              { t: 'Today’s Practice', d: 'One small, concrete exercise that turns the day’s idea into action.', img: 'stairs', when: 'During the day' },
              { t: 'Morning Reflection', d: 'Set an intention and prepare for what the day may bring, as Marcus did before dawn.', img: 'journal-morning', when: 'Before the day begins' },
              { t: 'Evening Reflection', d: 'Seneca’s evening review: what went well, what can be better, what you learned.', img: 'journal-evening', when: 'Before sleep' },
            ].map((x) => (
              <article key={x.t} className="reveal group relative flex min-h-[340px] flex-col justify-end overflow-hidden bg-ink p-8 md:min-h-[420px] md:p-10">
                <Img src={`/img/${x.img}.webp`} alt="" w={900} h={600} className="absolute inset-0 h-full w-full object-cover opacity-45 transition-opacity duration-700 group-hover:opacity-60" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,12,10,0.2),rgba(11,12,10,0.92))]" />
                <div className="relative">
                  <p className="text-[0.62rem] tracking-[0.24em] text-gold uppercase">{x.when}</p>
                  <h3 className="mt-3 font-serif text-[2.2rem] leading-none text-ivory">{x.t}</h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-parchment">{x.d}</p>
                </div>
              </article>
            ))}
          </div>

          <article className="reveal mt-px grid items-center gap-10 bg-ink p-8 md:grid-cols-[1fr_1.2fr] md:p-14">
            <div>
              <p className="text-[0.62rem] tracking-[0.24em] text-gold uppercase">Private by default</p>
              <h3 className="mt-3 font-serif text-[2.6rem] leading-none text-ivory">Personal Journal</h3>
              <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-parchment">
                Morning, evening and free writing in one quiet place. Your journal stays encrypted on your phone; syncing it to your account is your choice.
              </p>
            </div>
            <Img src="/img/journal-home.webp" alt="A leather journal on a stone desk by a window" w={900} h={599} className="aspect-[3/2] w-full object-cover" />
          </article>
        </div>
      </section>

      {/* ───────────── Membership ───────────── */}
      <section id="membership" aria-labelledby="membership-title" className="bg-ink py-28 md:py-40">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <SectionHead center overline="Membership" title={<span id="membership-title">Begin free.<br /><span className="italic text-gold">Go deeper.</span></span>}>
            Start with the first week of the Journey and the daily practice. Premium opens the complete program, the audio library and every mentor.
          </SectionHead>

          <div className="mt-20 grid gap-px bg-line md:grid-cols-2">
            <div className="reveal flex flex-col bg-charcoal p-10 md:p-12">
              <p className="eyebrow !text-muted">Free</p>
              <p className="display mt-5 text-6xl text-ivory">$0</p>
              <p className="mt-2 text-sm text-muted">Always free</p>
              <ul className="mt-10 flex flex-col gap-4 text-[0.95rem] text-parchment">
                {['Daily Wisdom', 'Daily Practice', 'Journal', 'First 7 Journey lessons', 'Limited access to the Stoic Mentor'].map((f) => (
                  <li key={f} className="flex items-center gap-3 border-b border-line-soft pb-4">
                    <span className="h-px w-4 bg-muted" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal relative flex flex-col bg-[linear-gradient(160deg,#1f1d17,#121310_60%)] p-10 md:p-12">
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="eyebrow">Premium</p>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <p className="display text-6xl text-ivory">
                  $59.99<span className="ml-2 font-sans text-base text-muted">/ year</span>
                </p>
                <p className="text-lg text-parchment">
                  or $9.99 <span className="text-sm text-muted">/ month</span>
                </p>
              </div>
              <p className="mt-3 text-sm text-gold">7-day free trial on the yearly plan for eligible new subscribers.</p>
              <ul className="mt-10 flex flex-col gap-4 text-[0.95rem] text-parchment">
                {['The complete 90-Day Journey', 'All audio lessons', 'Offline audio downloads', 'Premium AI mentors: Marcus Aurelius, Seneca, Epictetus', 'Extended mentor access'].map((f) => (
                  <li key={f} className="flex items-center gap-3 border-b border-gold/15 pb-4">
                    <span className="h-px w-4 bg-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="reveal mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-faint">
            US reference prices. Prices are shown in your local currency in the App Store and may vary by country. Subscriptions are purchased in the
            STOICUM app through the App Store and renew automatically unless cancelled at least 24 hours before the end of the period. No payments are
            taken on this website.
          </p>
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <section id="get-the-app" aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-ink">
        <Img src="/img/mountain-temple.webp" alt="" w={1200} h={800} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0b0c0a_0%,rgba(11,12,10,0.55)_40%,rgba(11,12,10,0.75)_75%,#0b0c0a_100%)]" />
        <div className="mx-auto flex min-h-[80svh] max-w-[1100px] flex-col items-center justify-center gap-10 px-6 py-32 text-center">
          <p className="eyebrow reveal">STOICUM</p>
          <h2 id="cta-title" className="display reveal text-[clamp(2.8rem,7vw,6.2rem)] text-ivory">
            The greatest empire you will ever rule is <span className="italic text-gold">yourself.</span>
          </h2>
          <div className="reveal flex flex-col items-center gap-5">
            <ComingSoon label="App Store" note="Coming soon on the" variant="badge" />
            <p className="text-sm text-muted">
              Follow the launch on{' '}
              <a className="text-gold underline decoration-gold/40 underline-offset-4" href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>{' '}
              and{' '}
              <a className="text-gold underline decoration-gold/40 underline-offset-4" href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer">
                TikTok
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
