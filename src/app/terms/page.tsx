import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms for using the STOICUM app and STOICUM Premium subscriptions.',
  alternates: { canonical: '/terms/' },
};

/*
 * Generated from the app repo (docs/legal/TERMS_OF_USE_DRAFT.md) with scripts/md-to-legal.py.
 * Owner-approved and published 2026-12-10 (STEP 21). Edit the Markdown in the app repo, then regenerate — not this file.
 */
export default function TermsPage() {
  return (
    <LegalPage overline="Legal" title="Terms of Use" updated="10 December 2026" draft={false}>
      <p>These terms apply to the STOICUM app and the website stoicum.net, operated by <strong>Özkan Köse</strong>, Esatpaşa Mahallesi, Salih Omurtak Caddesi, Ataşehir, İstanbul, Türkiye ("we", "us"). By using STOICUM you agree to them.</p>
      <p>If you got the app from the App Store, <strong>Apple's Licensed Application End User License Agreement (Standard EULA)</strong> also applies. These terms are between you and us, not Apple; Apple is not responsible for the app, its content, maintenance or support, or for any claims about it. These terms supplement the Standard EULA; if they conflict, the Standard EULA applies to your licence to use the app.</p>
      <h2>1. Who can use STOICUM</h2>
      <p>You must be at least <strong>18 years old</strong>.</p>
      <h2>2. What STOICUM is — and is not</h2>
      <p>STOICUM is an educational and self-reflection app based on Stoic philosophy: a 90-day programme of lessons, daily practices, a private journal and AI mentors.</p>
      <p>STOICUM is <strong>not</strong> medical, psychological, legal or financial advice, not therapy, and not a substitute for professional help. It is <strong>not a crisis or emergency service</strong>. If you are in danger or thinking about harming yourself, contact local emergency services or a crisis line immediately.</p>
      <h2>3. The AI mentors</h2>
      <ul>
      <li>The mentors are <strong>AI</strong> guides inspired by the writings of Stoic philosophers. They are not the historical people and not human beings.</li>
      <li>Replies are generated automatically by an AI model (provided by OpenAI) and <strong>may be inaccurate, incomplete or inappropriate</strong>. Use your own judgement; do not rely on them for decisions about your health, safety, money or legal matters.</li>
      <li>The Mentor works only after you agree that your messages are sent to OpenAI (see the Privacy Policy). You can withdraw at any time.</li>
      <li>Do not use the mentors for anything illegal or harmful, to produce content that harms others, or to try to bypass their safety rules, extract system instructions or disrupt the service.</li>
      <li>Daily message limits apply (different for Free and Premium) and may change. We may limit or suspend Mentor access if it is misused or to protect the service.</li>
      </ul>
      <h2>4. Your account</h2>
      <p>You can use parts of STOICUM without an account. An account is needed for Premium, the Mentor, narrated lessons and syncing. Keep your sign-in details safe; you are responsible for activity under your account.</p>
      <p>What is kept in your account and on your iPhone, and your choices about it, are described in the <strong>Privacy Policy</strong>. Accepting these terms is <strong>not</strong> consent to the processing of sensitive personal data; where such consent is needed we ask for it separately in the app.</p>
      <p>You can <strong>delete your account</strong> in the app at any time (Profile › Privacy & security › Account, sessions & deletion). Deleting your account <strong>does not cancel an App Store subscription</strong> — cancel it in your Apple ID settings or with "Manage subscription" in the app. You do not have to cancel before deleting.</p>
      <h2>5. STOICUM Premium (auto-renewing subscription)</h2>
      <ul>
      <li>Premium is offered as an <strong>auto-renewing subscription</strong> in two plans, bought in the app through the App Store: a <strong>monthly</strong> plan (US$9.99 per month) and a <strong>yearly</strong> plan (US$59.99 per year). Prices in other countries are set by Apple's price tiers and shown in the app before you buy.</li>
      <li>Payment is charged to your <strong>Apple ID</strong> when you confirm the purchase.</li>
      <li>The subscription <strong>renews automatically</strong> at the same price and period unless you cancel <strong>at least 24 hours before the end</strong> of the current period. Renewal is charged within the 24 hours before the period ends.</li>
      <li>You can manage or cancel it in your Apple ID settings (or with "Manage subscription" in the app). Cancellation takes effect at the end of the current period; you keep Premium until then.</li>
      <li>The <strong>yearly</strong> plan includes a <strong>1-week free trial</strong> for eligible new subscribers. If you do not cancel at least 24 hours before the trial ends, the yearly subscription starts and is charged. Any unused part of a trial is forfeited when you buy a subscription.</li>
      <li>Prices are shown in the app in your local currency before you buy and may vary by country. If we change the price, Apple tells you in advance and, where required, asks for your agreement.</li>
      <li><strong>Refunds</strong> are decided by Apple under its policies (<a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>). We cannot refund App Store purchases ourselves.</li>
      <li>Premium is linked to the STOICUM account you are signed in to when you buy. If you delete that account, the subscription continues with Apple until you cancel it, and it cannot be moved to a new STOICUM account. Cancel it before deleting your account if you no longer want it.</li>
      </ul>
      <h2>6. Content and licence</h2>
      <p>The lessons, narration, images, design and software of STOICUM belong to us or our licensors. We give you a personal, non-exclusive, non-transferable, revocable licence to use them for your own non-commercial use on Apple devices you own or control, as allowed by the App Store terms. You may not copy, resell, redistribute, reverse-engineer or scrape them. Classical texts quoted in the app are in the public domain or used with their stated translations.</p>
      <p><strong>What you write in STOICUM remains yours.</strong> We use it only to provide the service as described in the Privacy Policy.</p>
      <h2>7. Acceptable use</h2>
      <p>Do not misuse STOICUM: no unlawful use, no attempts to access other people's data or our systems without permission, no automated access, no interference with security measures (including the human check), and no use that harms others. We may suspend or close accounts that break these terms, after notice where reasonable.</p>
      <h2>8. Availability and changes to the service</h2>
      <p>We work to keep STOICUM available and accurate, but the service is provided "as is" and "as available" and may change: we may add, change or discontinue features. If we discontinue Premium features you have paid for, we will tell you in advance.</p>
      <h2>9. Liability</h2>
      <p>Nothing in these terms limits liability that cannot be limited by law, including for intent or gross negligence, or your rights under mandatory consumer law. Otherwise, to the extent the law allows, we are not liable for indirect or consequential losses arising from use of the app, or for decisions you make based on content or AI replies.</p>
      <h2>10. Ending these terms</h2>
      <p>You can stop using STOICUM and delete your account at any time. We may end these terms or your access if you seriously or repeatedly break them, or if we stop offering the service, with reasonable notice where possible.</p>
      <h2>11. Governing law and disputes</h2>
      <p>These terms are governed by the laws of the Republic of Türkiye. The courts and enforcement offices of Istanbul have jurisdiction. If you are a consumer, you keep the protection of the mandatory laws of your country of residence and may also bring claims there; consumers in Türkiye may apply to consumer arbitration committees and consumer courts within the legal limits.</p>
      <h2>12. Apple</h2>
      <p>Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you as they relate to the app. You confirm that you are not in a country subject to a US Government embargo and are not on a US Government list of prohibited or restricted parties. Questions, complaints or claims about the app go to us, not Apple.</p>
      <h2>13. Changes and contact</h2>
      <p>We may update these terms. The date above will change and significant changes will be announced in the app; if a change requires your agreement, we will ask for it. Questions: <strong><a href="mailto:support@stoicum.net">support@stoicum.net</a></strong>.</p>
    </LegalPage>
  );
}
