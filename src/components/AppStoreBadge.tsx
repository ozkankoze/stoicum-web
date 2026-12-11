import { SITE } from '@/lib/site';

/** Link to STOICUM on the App Store. */
export function AppStoreBadge() {
  return (
    <a
      href={SITE.appStoreUrl ?? undefined}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download STOICUM on the App Store"
      className="inline-flex items-center gap-3 border border-gold/60 px-5 py-3.5 text-left transition-colors hover:border-gold hover:bg-gold/10"
    >
      <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" className="fill-ivory">
        <path d="M16.37 12.73c-.02-2.13 1.74-3.15 1.82-3.2-1-1.45-2.54-1.65-3.08-1.67-1.31-.13-2.56.77-3.22.77-.67 0-1.69-.75-2.78-.73-1.43.02-2.75.83-3.48 2.11-1.49 2.58-.38 6.39 1.07 8.48.71 1.02 1.55 2.17 2.65 2.13 1.07-.04 1.47-.69 2.76-.69 1.28 0 1.65.69 2.77.67 1.15-.02 1.87-1.04 2.57-2.07.81-1.18 1.14-2.33 1.16-2.39-.03-.01-2.23-.85-2.24-3.41zM14.3 6.47c.58-.71.98-1.7.87-2.68-.84.03-1.86.56-2.46 1.27-.54.62-1.01 1.62-.89 2.58.94.07 1.89-.47 2.48-1.17z" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="text-[0.62rem] tracking-[0.22em] text-muted uppercase">Download on the</span>
        <span className="font-serif text-lg text-ivory">App Store</span>
      </span>
    </a>
  );
}
