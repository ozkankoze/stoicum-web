import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Help with the STOICUM app: subscriptions, restoring purchases, audio, sync and account deletion.',
  alternates: { canonical: '/support/' },
};

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How do I cancel my subscription?',
    a: 'Subscriptions are managed by Apple. On your iPhone open Settings → your name → Subscriptions → STOICUM, then cancel. Cancel at least 24 hours before the renewal date to avoid the next charge.',
  },
  {
    q: 'I bought Premium but it is not active.',
    a: 'Make sure you are signed in to the same STOICUM account you used when you subscribed, then use “Restore Purchases” on the membership screen. If it still does not work, write to us with the date of purchase — never send card details.',
  },
  {
    q: 'How do I get a refund?',
    a: 'Refunds for App Store purchases are decided by Apple. You can request one at reportaproblem.apple.com.',
  },
  {
    q: 'Can I listen to lessons offline?',
    a: 'Yes, with Premium. Download a lesson from its player. Downloaded lessons can be managed or removed in Settings → Privacy & security → Downloaded Lessons.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. You can start without one and your data stays on your phone. An account is needed for Premium and for syncing your journal or Mentor conversations.',
  },
  {
    q: 'How do I delete my account?',
    a: 'In the app go to Settings → Privacy & security → Delete account. You will be asked for your password. This deletes your account and the data linked to it. It does not cancel an Apple subscription — cancel that separately.',
  },
  {
    q: 'Is the Mentor a real person or a therapist?',
    a: 'No. The mentors are AI guides inspired by Stoic philosophy. They are not real people and not a substitute for professional help. In a crisis, contact local emergency services.',
  },
];

export default function SupportPage() {
  return (
    <LegalPage overline="Help" title="Support" updated="9 December 2026" draft={false}>
      <p>
        Write to <a href={`mailto:${SITE.emails.support}`}>{SITE.emails.support}</a> for help with the app, and to{' '}
        <a href={`mailto:${SITE.emails.privacy}`}>{SITE.emails.privacy}</a> for privacy and data requests. We read every message.
      </p>
      <h2>Frequently asked</h2>
      <div className="mt-6 flex flex-col">
        {FAQ.map((f) => (
          <details key={f.q} className="group border-t border-line py-5 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-ivory">
              {f.q}
              <span aria-hidden className="text-gold transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4">{f.a}</p>
          </details>
        ))}
      </div>
    </LegalPage>
  );
}
