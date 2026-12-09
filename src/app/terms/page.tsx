import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms for using the STOICUM app and STOICUM Premium subscriptions.',
  alternates: { canonical: '/terms/' },
};

/* Owner-approved 2026-12-09. */
export default function TermsPage() {
  return (
    <LegalPage overline="Legal" title="Terms of Use" updated="9 December 2026" draft={false}>
      <p>
        These terms apply to the STOICUM app and the website stoicum.net, operated by <strong>Özkan Köse</strong>, Istanbul, Türkiye (“we”). By using
        STOICUM you agree to them. If you obtained the app from the App Store, Apple’s Licensed Application End User License Agreement also applies;
        Apple is not responsible for the app or its content.
      </p>

      <h2>Who can use STOICUM</h2>
      <p>You must be at least 18 years old to use STOICUM.</p>

      <h2>What STOICUM is</h2>
      <p>
        STOICUM is an educational and self-reflection app based on Stoic philosophy: a 90-day program of lessons, daily practices, a private journal
        and AI mentors. It is not medical, psychological, legal or financial advice, and it is not a substitute for professional help. If you are in
        crisis, contact local emergency services.
      </p>

      <h2>The AI mentors</h2>
      <p>
        The mentors are AI guides inspired by the writings of Stoic philosophers. They are not the historical people and not human beings. Their
        replies are generated automatically and may be inaccurate or incomplete; use your own judgement. Do not use the mentors for anything illegal
        or harmful, and do not try to disrupt or misuse the service. Daily message limits apply, and we may limit access if the service is misused.
      </p>

      <h2>Your account</h2>
      <p>
        You can use parts of STOICUM without an account. An account is required for Premium and for syncing. Keep your sign-in details safe; you are
        responsible for activity under your account. You can delete your account in the app at any time. Deleting your account does not cancel an
        App Store subscription.
      </p>

      <h2>STOICUM Premium</h2>
      <ul>
        <li>Premium is an auto-renewing subscription, offered monthly or yearly, purchased in the app through the App Store.</li>
        <li>Payment is charged to your Apple ID when you confirm the purchase.</li>
        <li>
          The subscription renews automatically at the same price and period unless cancelled at least 24 hours before the end of the current
          period. Your account is charged for renewal within 24 hours before the end of the period. You can manage or cancel it in your Apple ID
          settings; cancellation takes effect at the end of the current period.
        </li>
        <li>
          The yearly plan may include a free trial for eligible new subscribers. If you do not cancel at least 24 hours before the trial ends, the
          subscription starts and is charged. Any unused part of a trial is forfeited when you buy a subscription.
        </li>
        <li>Prices are shown in the app in your local currency and may vary by country.</li>
        <li>
          Payments are processed by Apple, and refund requests are decided by Apple under its policies (reportaproblem.apple.com). We cannot issue
          refunds for App Store purchases ourselves.
        </li>
      </ul>

      <h2>Content</h2>
      <p>
        The lessons, narration, images, design and software of STOICUM belong to us or our licensors and are licensed to you for personal,
        non-commercial use. You may not copy, resell or redistribute them. Classical texts quoted in the app are in the public domain or used with
        their stated translations. What you write in STOICUM remains yours.
      </p>

      <h2>Availability and liability</h2>
      <p>
        We work to keep STOICUM available and accurate, but the service is provided “as is” and may change; we may add, change or discontinue
        features. To the extent the law allows, we are not liable for indirect or consequential losses arising from use of the app. Nothing in these
        terms limits rights you have under mandatory consumer law.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the Republic of Türkiye. The courts and enforcement offices of Istanbul have jurisdiction. If you
        are a consumer, you keep the protection of the mandatory laws of your country of residence and may also bring claims there.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms; the date above will change and significant changes will be announced in the app. Questions:{' '}
        <a href={`mailto:${SITE.emails.support}`}>{SITE.emails.support}</a>.
      </p>
    </LegalPage>
  );
}
