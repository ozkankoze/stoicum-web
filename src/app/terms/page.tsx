import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms for using the STOICUM app and STOICUM Premium subscriptions.',
  alternates: { canonical: '/terms/' },
};

/* DRAFT — [OWNER] items need the owner's / a lawyer's input before publication. */
export default function TermsPage() {
  return (
    <LegalPage overline="Legal" title="Terms of Use" updated="9 December 2026 (draft)">
      <p>
        These terms apply to the STOICUM app and this website, operated by <strong>[OWNER: legal name and address]</strong>. By using STOICUM you agree
        to them. If you obtained the app from the App Store, Apple’s Licensed Application End User License Agreement also applies.
      </p>

      <h2>What STOICUM is</h2>
      <p>
        STOICUM is an educational and self-reflection app based on Stoic philosophy: a 90-day program of lessons, daily practices, a private journal
        and AI mentors. It is not medical, psychological, legal or financial advice, and it is not a substitute for professional help. If you are in
        crisis, contact local emergency services.
      </p>

      <h2>The AI mentors</h2>
      <p>
        The mentors are AI guides inspired by the writings of Stoic philosophers. They are not the historical people and not human beings. Their
        replies are generated automatically and may be inaccurate or incomplete. Use your own judgement. Do not use the mentors for anything illegal
        or harmful; we may limit access if the service is misused.
      </p>

      <h2>Your account</h2>
      <p>
        You can use parts of STOICUM without an account. An account is required for Premium and for syncing. Keep your sign-in details safe. You can
        delete your account in the app at any time.
      </p>

      <h2>STOICUM Premium</h2>
      <ul>
        <li>Premium is an auto-renewing subscription, offered monthly or yearly, purchased in the app through the App Store.</li>
        <li>Payment is charged to your Apple ID when you confirm the purchase.</li>
        <li>
          The subscription renews automatically at the same price and period unless cancelled at least 24 hours before the end of the current
          period. You can manage or cancel it in your Apple ID settings.
        </li>
        <li>
          The yearly plan may include a free trial for eligible new subscribers. If you do not cancel at least 24 hours before the trial ends, the
          subscription starts and is charged. Any unused part of a trial is forfeited when you buy a subscription.
        </li>
        <li>Prices are shown in the app in your local currency and may vary by country.</li>
        <li>Refunds are handled by Apple under its policies. [OWNER: confirm refund wording.]</li>
      </ul>

      <h2>Content</h2>
      <p>
        The lessons, narration, images, design and software of STOICUM belong to us or our licensors and are licensed to you for personal,
        non-commercial use. Classical texts quoted in the app are in the public domain or used with their stated translations. What you write in
        STOICUM remains yours.
      </p>

      <h2>Availability</h2>
      <p>
        We work to keep STOICUM available and accurate, but the service is provided “as is”. We may change or discontinue features. To the extent the
        law allows, we are not liable for indirect losses arising from use of the app. Nothing in these terms limits rights you have under consumer law.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms; the date above will change and significant changes will be announced in the app. [OWNER: governing law and
        jurisdiction.] Questions: <a href={`mailto:${SITE.emails.support}`}>{SITE.emails.support}</a>.
      </p>
    </LegalPage>
  );
}
