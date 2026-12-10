import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How the STOICUM app handles your data: what stays on your phone, what reaches our servers, and what is sent to our AI provider.',
  alternates: { canonical: '/privacy/' },
};

/*
 * Generated from the app repo (docs/legal/PRIVACY_POLICY_DRAFT.md) with scripts/md-to-legal.py.
 * Owner-approved and published 2026-12-10 (STEP 21). Edit the Markdown in the app repo, then regenerate — not this file.
 */
export default function PrivacyPage() {
  return (
    <LegalPage overline="Legal" title="Privacy Policy" updated="10 December 2026" draft={false}>
      <p>This policy explains what personal data the STOICUM app and the website stoicum.net handle, why, where it is kept, how long, and what you can do about it. We have tried to write it plainly and to promise only what the app actually does.</p>
      <h2>1. Who is responsible</h2>
      <p>STOICUM is operated by <strong>Özkan Köse</strong>, Esatpaşa Mahallesi, Salih Omurtak Caddesi, Ataşehir, İstanbul, Türkiye ("we", "us"), the data controller under the Turkish Personal Data Protection Law No. 6698 ("KVKK") and, where it applies, the EU and UK General Data Protection Regulation ("GDPR").</p>
      <p>Contact for privacy questions and requests: <strong><a href="mailto:privacy@stoicum.net">privacy@stoicum.net</a></strong>. General support: <a href="mailto:support@stoicum.net">support@stoicum.net</a>.</p>
      <h2>2. The short version</h2>
      <ul>
      <li>You can use STOICUM <strong>without an account</strong>. Then your practice, journal and Mentor conversations stay on your iPhone.</li>
      <li>With an account, your <strong>progress and preferences</strong> are kept in your account so you can continue on another device.</li>
      <li>Your <strong>journal</strong> and your <strong>Mentor conversations</strong> are saved to your account <strong>only if you choose it</strong>, separately for each. You can withdraw at any time; the copy in your account is then deleted.</li>
      <li>The <strong>AI Mentor</strong> sends your messages to <strong>OpenAI in the United States</strong> to write replies — <strong>only after you agree</strong>, in a separate step before your first conversation.</li>
      <li>We do <strong>not</strong> sell your data, show ads, use advertising trackers or track you across other apps and websites.</li>
      </ul>
      <h2>3. Using the app without an account</h2>
      <p>Your progress, settings, journal entries, drafts and Mentor conversations are stored only on your iPhone. Journal entries, drafts and Mentor conversations are kept in an encrypted vault (XChaCha20-Poly1305); the key is held in the iOS Keychain on that iPhone. If you delete the app or lose the iPhone, this data cannot be recovered by us.</p>
      <p>Without an account, the Mentor and narrated lessons are not available (they need an account).</p>
      <h2>4. Your account</h2>
      <p>If you create an account (e-mail and password, Sign in with Apple or Sign in with Google), we store:</p>
      <ul>
      <li>your e-mail address (with Sign in with Apple this may be a private relay address), the sign-in method and the account's creation date;</li>
      <li>your <strong>profile name</strong>, <strong>progress and preferences</strong>: Journey position, completed lessons, daily challenges, streak, milestones, bookmarks, saved quotes, notification times and app settings. These are part of the service you asked for and are kept in your account while it exists; you can turn their sync off in Settings;</li>
      <li>your <strong>privacy choices</strong> (see section 5), with the date, the version and a fingerprint (hash) of the text you agreed to;</li>
      <li>your <strong>subscription status</strong> (whether Premium is active and until when);</li>
      <li>security records: sign-in events with IP address and device information in our provider's logs (see section 11).</li>
      </ul>
      <p>During sign-up, password sign-in and password reset, a human check from Cloudflare (Turnstile) runs in a page on stoicum.net to stop automated abuse. It processes your IP address and technical browser and device signals.</p>
      <p>We send account e-mails (confirmation, password reset) through Resend.</p>
      <h2>5. Your journal and Mentor conversations — explicit consent</h2>
      <p>Your journal and your Mentor conversations can contain your most personal thoughts, including information about your health, beliefs or relationships. Under KVKK Article 6 and GDPR Article 9 this can be special-category (sensitive) data. We therefore save them to your account <strong>only with your explicit consent</strong>, given separately for each:</p>
      <ul>
      <li><strong>"Save my journal to my account"</strong> — journal entries and drafts;</li>
      <li><strong>"Save my Mentor conversations to my account"</strong> — your Mentor conversation history.</li>
      </ul>
      <p>Both are <strong>off</strong> until you turn them on, on the "Your data, your choice" screen or later in Settings. Not choosing has no effect on the rest of the app. Accepting the Terms of Use is never treated as this consent.</p>
      <p>You can <strong>withdraw</strong> either consent at any time with the same switch. The copy in your account is then deleted from our database straight away; the copy on your iPhone is kept. Copies already in our backups are removed when those backups expire (at most 7 days, see section 11).</p>
      <h2>6. The AI Mentor</h2>
      <h3>Before your first conversation</h3>
      <p>The Mentor is an AI, not a person, a therapist or a crisis service. To write its replies we use <strong>OpenAI</strong> (OpenAI, L.L.C. / OpenAI OpCo, LLC, United States). Before your first conversation the app shows you what is sent, to whom and why, and asks for your <strong>explicit consent</strong> ("Allow AI Mentor"). Until you agree, nothing you write to the Mentor is sent anywhere. You can withdraw at any time in Profile › Privacy & security; the Mentor then stops and nothing more is sent.</p>
      <h3>What is sent</h3>
      <p>Each time you write to the Mentor, our server receives your message, the recent turns of that conversation and the mentor you chose, and forwards them to OpenAI. The server runs in the <strong>United States</strong>.</p>
      <p>Two further switches are <strong>off by default</strong> and need their own consent:</p>
      <ul>
      <li><strong>Use my profile in replies</strong> — your first name, goals, biggest challenge and Journey progress;</li>
      <li><strong>Use journal entries I share</strong> — at most two entries you marked "Share with the Mentor", newest first.</li>
      </ul>
      <p>To help detect misuse we send OpenAI a pseudonymous identifier derived from your account id (a salted hash) — never your name or e-mail address. Messages and replies are also checked with OpenAI's moderation service.</p>
      <h3>What we keep</h3>
      <p>Our server does <strong>not</strong> store your Mentor message or the shared context with the request. It keeps request metadata (a random request id, time, status, model, token counts, cost and the daily message count) for <strong>30 days</strong> to run the service fairly and within budget. So that a reply is not lost if the app closes, the reply is kept <strong>encrypted (AES-256-GCM) for 10 minutes</strong> and is then deleted.</p>
      <p>Your conversation history is kept in your account <strong>only</strong> if you chose "Save my Mentor conversations to my account" (section 5). Otherwise it stays on your iPhone.</p>
      <h3>What OpenAI keeps</h3>
      <p>We send requests with storage turned off. OpenAI does not use API data to train its models. OpenAI keeps requests and replies in <strong>abuse-monitoring logs for up to 30 days</strong>, unless the law requires longer.</p>
      <h3>Safety</h3>
      <p>If a message suggests you may be in danger, the app shows crisis resources. Without your AI consent this happens on your iPhone and nothing is sent. We keep only an anonymous daily count of such events, not linked to you or your account.</p>
      <h2>7. Narrated lessons</h2>
      <p>Premium audio lessons are streamed from private storage through short-lived links. Lessons you download for offline listening are stored on your iPhone and can be removed in the app.</p>
      <h2>8. Notifications</h2>
      <p>Reminders are scheduled on your iPhone. We do not use push notification services and do not receive a device token.</p>
      <h2>9. Subscriptions</h2>
      <p>Premium is sold by <strong>Apple</strong> through the App Store. We never receive your card details. To confirm whether your account has Premium, we use <strong>RevenueCat</strong> (RevenueCat, Inc., United States), which receives your purchase information from Apple together with your account's random identifier. We do not send RevenueCat your e-mail address or name.</p>
      <h2>10. Why we use your data (legal bases)</h2>
      <div className="legal-table"><table>
      <thead><tr><th>Purpose</th><th>Data</th><th>Legal basis (KVKK Art. 5/6 · GDPR Art. 6/9)</th></tr></thead>
      <tbody>
      <tr><td>Providing the app and your account; keeping progress and preferences in your account; Premium</td><td>Account, progress, preferences, subscription status</td><td>Necessary for the contract with you (KVKK 5/2-c · GDPR 6/1-b)</td></tr>
      <tr><td>Saving your journal / Mentor conversations to your account</td><td>Journal entries, drafts, Mentor history (may be sensitive)</td><td>Your explicit consent (KVKK 6 · GDPR 9/2-a)</td></tr>
      <tr><td>Writing Mentor replies with OpenAI</td><td>Mentor messages (may be sensitive)</td><td>Your explicit consent (KVKK 6 · GDPR 9/2-a)</td></tr>
      <tr><td>Using your profile / shared entries in replies</td><td>Profile details, shared entries</td><td>Your explicit consent</td></tr>
      <tr><td>Security, preventing abuse and controlling costs (human check, rate limits, request metadata, moderation)</td><td>IP address, device signals, request metadata</td><td>Our legitimate interests (KVKK 5/2-f · GDPR 6/1-f)</td></tr>
      <tr><td>Keeping proof of your privacy choices</td><td>Consent records</td><td>Our legitimate interests in being able to show what you agreed to (KVKK 5/2-f · GDPR 6/1-f)</td></tr>
      <tr><td>Tax, accounting and other legal duties</td><td>As required</td><td>Legal obligation (KVKK 5/2-ç · GDPR 6/1-c)</td></tr>
      </tbody></table></div>
      <p>We do not make decisions about you that have legal or similarly significant effects by automated means alone.</p>
      <h2>11. How long we keep data</h2>
      <p>When you delete your account, we delete your account and all data linked to it from our database straight away: profile, progress, preferences, privacy choices, and any journal or Mentor history saved to your account. The only copies that remain are the ones listed below, each for the stated time, and Apple's own purchase records, which Apple keeps under its own terms.</p>
      <div className="legal-table"><table>
      <thead><tr><th>Data</th><th>How long</th></tr></thead>
      <tbody>
      <tr><td>Account data, progress and preferences</td><td>Until you delete your account</td></tr>
      <tr><td>Journal / Mentor history in your account</td><td>Until you withdraw consent, delete it, or delete your account</td></tr>
      <tr><td>Privacy choices (consent records)</td><td>Until you delete your account</td></tr>
      <tr><td>Mentor request metadata</td><td>30 days</td></tr>
      <tr><td>Encrypted Mentor reply</td><td>10 minutes</td></tr>
      <tr><td>Database backups (our provider, Supabase)</td><td>Daily backups, kept for 7 days; deleted data leaves the backups within 7 days</td></tr>
      <tr><td>Server logs (sign-in, API; IP address, e-mail, device)</td><td>7 days</td></tr>
      <tr><td>Mentor requests at OpenAI</td><td>Up to 30 days (abuse monitoring)</td></tr>
      <tr><td>Account e-mails at Resend</td><td>30 days</td></tr>
      <tr><td>Website logs at Vercel (IP address, browser, page)</td><td>30 days</td></tr>
      <tr><td>Subscription records at RevenueCat</td><td>Kept by RevenueCat after you delete your account, linked only to your account's random identifier (no name or e-mail), so that purchases and refunds stay correct. We delete them on request (<a href="mailto:privacy@stoicum.net">privacy@stoicum.net</a>).</td></tr>
      <tr><td>Human-check data at Cloudflare</td><td>Under Cloudflare's own privacy policy and retention periods</td></tr>
      <tr><td>E-mails you send to support@ / privacy@</td><td>2 years after the matter is closed, then deleted</td></tr>
      <tr><td>Data on your iPhone</td><td>Until you delete it in the app, delete the app or delete your account</td></tr>
      </tbody></table></div>
      <h2>12. Service providers and transfers abroad</h2>
      <p>We use these providers. They process data on our behalf (as processors), except where noted.</p>
      <div className="legal-table"><table>
      <thead><tr><th>Provider</th><th>What for</th><th>Where</th></tr></thead>
      <tbody>
      <tr><td>Supabase (Supabase Pte. Ltd., Singapore)</td><td>Database, sign-in, storage, server functions</td><td>Data stored in the United States (us-east-1); logs in the European Union</td></tr>
      <tr><td>OpenAI</td><td>Mentor replies and moderation</td><td>United States</td></tr>
      <tr><td>RevenueCat</td><td>Subscription status</td><td>United States</td></tr>
      <tr><td>Apple</td><td>App Store purchases, Sign in with Apple, private relay e-mail</td><td>Apple's own terms; Apple acts as an independent controller</td></tr>
      <tr><td>Google</td><td>Sign in with Google</td><td>Google's own terms; Google acts as an independent controller</td></tr>
      <tr><td>Resend</td><td>Account e-mails</td><td>Account data in the United States; e-mails sent from Japan</td></tr>
      <tr><td>Cloudflare</td><td>Human check (Turnstile), DNS, forwarding of e-mails to support@/privacy@</td><td>Global network; Cloudflare, Inc., United States. For improving bot detection Cloudflare acts as an independent controller</td></tr>
      <tr><td>Vercel</td><td>Hosting of stoicum.net and the human-check page</td><td>United States; global network</td></tr>
      </tbody></table></div>
      <p>Transfers of personal data abroad from Türkiye are governed by KVKK Article 9. For Supabase, which stores the account database, the standard contract clauses approved by the Turkish Personal Data Protection Board apply through Supabase's data processing agreement (section 12.3), as Supabase confirmed to us in writing. OpenAI, RevenueCat, Resend, Cloudflare and Vercel have also told us in writing that the corresponding contractual terms apply under their data processing agreements.</p>
      <p>For users in the EU/UK, our providers' data processing terms include the European Commission's Standard Contractual Clauses and, where the provider is certified, the EU–US Data Privacy Framework.</p>
      <h2>13. Security and its limits</h2>
      <ul>
      <li>Data is encrypted in transit (HTTPS/TLS) and encrypted at rest by our providers.</li>
      <li>Data saved to your account is <strong>not end-to-end encrypted</strong>: it can technically be accessed by the people who operate the service. We access it only to keep the service running, to answer your request or where the law requires it.</li>
      <li>On your iPhone, private data is encrypted with a key kept in the Keychain. When you sign out, your practice stays on the iPhone, encrypted and locked to your account; another account on the same iPhone cannot open it. This protection relies on the app and on your iPhone's own security: someone who can extract data from an unlocked iPhone could read it. You can turn on App Lock (Face ID / Touch ID / passcode).</li>
      <li>Mentor replies kept for collection are encrypted (AES-256-GCM).</li>
      </ul>
      <h2>14. Your choices and rights</h2>
      <p>In the app you can:</p>
      <ul>
      <li>turn journal and Mentor-history sync on or off (Profile › Privacy & security);</li>
      <li>allow or withdraw the AI Mentor and its personalisation (Profile › Privacy & security);</li>
      <li>stop sharing journal entries with the Mentor;</li>
      <li>export a readable copy of the data on your iPhone (Profile › Privacy & security › Export my data);</li>
      <li>delete your journal, your Mentor history or all data on the iPhone;</li>
      <li><strong>delete your account</strong> (Profile › Privacy & security › Account, sessions & deletion). This deletes your account and the data linked to it from our database immediately, revokes Sign in with Apple, and removes STOICUM data from your iPhone. Deleting your account <strong>does not cancel an App Store subscription</strong>; cancel it in Manage subscription (also offered on the deletion screen).</li>
      </ul>
      <p>Under KVKK Article 11 and, where it applies, the GDPR, you may ask whether we process your data and request access, correction, deletion, restriction or a copy in a portable format; object to processing based on legitimate interests; withdraw consent at any time (this does not affect processing before the withdrawal); learn which third parties receive your data; object to a result against you arising solely from automated processing; and claim compensation for unlawful processing.</p>
      <p>Write to <strong><a href="mailto:privacy@stoicum.net">privacy@stoicum.net</a></strong>. We answer <strong>within 30 days</strong> and free of charge, unless the law allows a fee. We may ask you to confirm your identity. You may also complain to the Turkish Personal Data Protection Board (Kişisel Verileri Koruma Kurulu) or to the data protection authority where you live or work. Requests can also be sent in writing to the postal address in section 1.</p>
      <h2>15. Age</h2>
      <p>STOICUM is for people <strong>aged 18 and over</strong>. We do not knowingly collect data from anyone under 18. If you believe a person under 18 has given us data, contact us and we will delete it.</p>
      <p>Where the law requires apps to confirm age (currently some US states), the app asks Apple's Declared Age Range feature whether you are 18 or over. The app learns only that answer — never your birth date — uses it on your iPhone to decide whether STOICUM can be used, and does not store it or send it to us or anyone else.</p>
      <h2>16. The website stoicum.net</h2>
      <p>stoicum.net is a static website. It sets no cookies, has no accounts, takes no payments and runs no analytics or advertising trackers. Our host (Vercel) processes technical data such as IP addresses in server logs (kept for 30 days) to deliver and protect the site.</p>
      <h2>17. Changes</h2>
      <p>If we change this policy, we will update the date above and, for significant changes, tell you in the app. If a change needs new consent, we will ask for it.</p>
    </LegalPage>
  );
}
