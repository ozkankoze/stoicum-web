import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How the STOICUM app handles your data: what stays on your phone, what reaches our servers, and what is sent to our AI provider.',
  alternates: { canonical: '/privacy/' },
};

/*
 * Every statement below is taken from the app's own documentation (docs/PRIVACY_MENTOR.md, SECURITY.md,
 * docs/BACKEND.md). Keep it in sync with the app. Owner-approved 2026-12-09.
 */
export default function PrivacyPage() {
  const mail = SITE.emails.privacy;
  const Mail = () => <a href={`mailto:${mail}`}>{mail}</a>;
  return (
    <LegalPage overline="Legal" title="Privacy Policy" updated="9 December 2026" draft={false}>
      <p>
        This policy explains what data the STOICUM app and the website stoicum.net handle, why, where it is kept, and what you can do about it. We
        have tried to write it plainly and to promise only what the app actually does.
      </p>

      <h2>Who is responsible</h2>
      <p>
        STOICUM is operated by <strong>Özkan Köse</strong>, Istanbul, Türkiye, who is the data controller for the purposes of the Turkish Personal
        Data Protection Law No. 6698 (“KVKK”) and, where it applies, the EU and UK General Data Protection Regulation (“GDPR”). For any privacy
        question or request, write to <Mail />.
      </p>

      <h2>This website</h2>
      <p>
        stoicum.net is a static website. It sets no cookies, has no accounts, takes no payments and runs no analytics or advertising trackers. Our
        hosting provider (Vercel) processes technical data such as IP addresses in server logs to deliver and protect the site.
      </p>

      <h2>Using the app without an account</h2>
      <p>
        You can use STOICUM without an account. Your progress, settings and private writing then stay on your phone. Journal entries, drafts and
        Mentor conversations are stored on the device in an encrypted vault (XChaCha20-Poly1305) whose key is kept in the iOS Keychain and is not
        included in backups. If that key is lost — for example after moving to a new phone without an account and sync — the encrypted data cannot be
        recovered.
      </p>

      <h2>Your account</h2>
      <p>
        If you create an account, we store your e-mail address and sign-in data with our backend provider, Supabase. Your account also holds your
        profile answers, progress, settings and, if you choose, synced content (see below). We send account e-mails, such as confirmation and password
        reset, through an e-mail delivery provider. Data is encrypted in transit (HTTPS) and encrypted at rest by the provider. It is{' '}
        <strong>not end-to-end encrypted</strong>: synced content can technically be read by the people who operate the service. We do not read it
        except where needed to keep the service running, to answer a request from you, or where the law requires it.
      </p>

      <h2>Cloud Sync is your choice</h2>
      <ul>
        <li>Journal entries are synced to your account only if you turn on journal sync.</li>
        <li>Mentor conversations are synced only if you turn on “Sync Mentor conversations”. Turning it off deletes them from the server.</li>
        <li>Your choices are recorded so that the server can respect them.</li>
      </ul>

      <h2>The AI Mentor</h2>
      <h3>What is sent</h3>
      <p>
        When you write to the Mentor, your message and the recent turns of that conversation are sent to our server and from there to our AI
        provider, OpenAI, L.L.C. (USA), to write the reply. Your first name, goals, biggest challenge and journey progress are sent only if you turned
        on “Use my profile in replies”. Journal entries are sent only if you turned on “Use journal entries I share” and marked those entries “Share
        with the Mentor” (at most two, newest first). Both switches are off by default.
      </p>
      <h3>What we keep</h3>
      <p>
        Our server does not store your message or the shared context. Request metadata (a random request id, time, status, model, token counts,
        cost and daily message count) is kept to run the service fairly and within budget, and is deleted after 30 days.
      </p>
      <p>
        So that a reply is not lost if the app closes while the Mentor is answering, the server keeps the reply encrypted (AES-256-GCM) for 10
        minutes. Only your app can collect it. It is deleted automatically after that time, or immediately if you delete your account.
      </p>
      <h3>What OpenAI does with it</h3>
      <p>
        We send requests with storage turned off, so OpenAI keeps no conversation for us, and OpenAI does not use API data to train its models.
        OpenAI may keep requests and replies in abuse-monitoring logs for up to 30 days (longer only where the law requires it). To help detect
        misuse we send a pseudonymous identifier derived from your account id — never your name or e-mail. Messages are also checked with OpenAI’s
        moderation service.
      </p>
      <h3>Safety</h3>
      <p>
        Messages that suggest you may be in danger are answered with crisis resources without being sent to the AI. The Mentor is an AI, not a
        person, a therapist or a crisis service.
      </p>

      <h2>Narrated lessons</h2>
      <p>
        Premium audio lessons are streamed from private storage through short-lived links. If you download lessons for offline listening, they are
        stored on your phone and can be removed in the app at any time.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Purchases are handled by Apple through the App Store. We never receive your card details. To confirm whether your account has Premium, we
        use RevenueCat, a subscription service, which receives purchase information from Apple together with an identifier for your account.
      </p>

      <h2>Why we use your data (legal bases)</h2>
      <ul>
        <li>To provide the app and your account, Premium and the Mentor you ask for — performance of our contract with you.</li>
        <li>To use your profile or shared journal entries in Mentor replies, and to sync your journal or conversations — your consent, which you can withdraw at any time with the switches in the app.</li>
        <li>To keep the service secure, prevent abuse and control costs (for example request metadata and moderation) — our legitimate interests.</li>
        <li>To meet tax, accounting or other legal duties — legal obligation.</li>
      </ul>
      <p>We do not sell your data, use it for advertising or make decisions about you that have legal or similarly significant effects by automated means alone.</p>

      <h2>Service providers and international transfers</h2>
      <p>
        We use these providers to run STOICUM: Supabase (database, sign-in, storage), OpenAI (AI replies and moderation), Apple and RevenueCat
        (purchases), an e-mail delivery provider (account e-mails), Cloudflare (e-mail routing) and Vercel (website hosting). They process data on
        our behalf and may store it outside Türkiye and outside your country, including in the European Union and the United States. Where the law
        requires it, these transfers rely on the safeguards it provides, such as standard contractual clauses, or on your explicit consent.
      </p>

      <h2>How long we keep data</h2>
      <ul>
        <li>Account data: until you delete your account.</li>
        <li>Synced content: until you delete it, turn sync off, or delete your account.</li>
        <li>Mentor request metadata: 30 days. Temporary encrypted replies: 10 minutes.</li>
        <li>Purchase records: as long as needed for the subscription and as required by law.</li>
      </ul>

      <h2>Your choices and rights</h2>
      <p>
        In the app you can turn the personalisation switches off, stop syncing, delete your Mentor history on the phone, export your data, and delete
        your account (Settings → Privacy &amp; security). Deleting your account removes your account and the data linked to it from our database.
      </p>
      <p>
        Under KVKK (Article 11) and, where it applies, the GDPR, you may ask whether we process your data and request access to it, correction,
        deletion, restriction or a copy in a portable format; object to processing based on legitimate interests; withdraw consent; learn which third
        parties receive it; and claim compensation for unlawful processing. Write to <Mail /> — we answer within 30 days. You may also complain to
        the Turkish Personal Data Protection Authority (KVKK) or to the data protection authority where you live.
      </p>

      <h2>Age</h2>
      <p>STOICUM is intended for people aged 18 and over. We do not knowingly collect data from anyone under 18; if you believe we have, contact us and we will delete it.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date above and, for significant changes, tell you in the app.</p>
    </LegalPage>
  );
}
