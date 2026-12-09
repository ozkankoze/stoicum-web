/**
 * A destination that is not live yet (web sign-in, App Store). Rendered as a non-link that says so —
 * never a link to a page that does not exist.
 */
export function ComingSoon({ label, note, variant = 'text' }: { label: string; note: string; variant?: 'text' | 'block' | 'badge' }) {
  if (variant === 'block') {
    return (
      <span aria-disabled="true" className="flex flex-col items-center gap-1 border border-line py-4 text-sm tracking-[0.14em] text-faint uppercase">
        {label}
        <span className="text-[0.65rem] tracking-[0.2em] normal-case text-faint">{note}</span>
      </span>
    );
  }
  if (variant === 'badge') {
    return (
      <span aria-disabled="true" className="inline-flex items-center gap-3 border border-line px-5 py-3.5 text-left">
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" className="fill-parchment">
          <path d="M16.37 12.73c-.02-2.13 1.74-3.15 1.82-3.2-1-1.45-2.54-1.65-3.08-1.67-1.31-.13-2.56.77-3.22.77-.67 0-1.69-.75-2.78-.73-1.43.02-2.75.83-3.48 2.11-1.49 2.58-.38 6.39 1.07 8.48.71 1.02 1.55 2.17 2.65 2.13 1.07-.04 1.47-.69 2.76-.69 1.28 0 1.65.69 2.77.67 1.15-.02 1.87-1.04 2.57-2.07.81-1.18 1.14-2.33 1.16-2.39-.03-.01-2.23-.85-2.24-3.41zM14.3 6.47c.58-.71.98-1.7.87-2.68-.84.03-1.86.56-2.46 1.27-.54.62-1.01 1.62-.89 2.58.94.07 1.89-.47 2.48-1.17z" />
        </svg>
        <span className="flex flex-col leading-tight">
          <span className="text-[0.62rem] tracking-[0.22em] text-muted uppercase">{note}</span>
          <span className="font-serif text-lg text-ivory">{label}</span>
        </span>
      </span>
    );
  }
  return (
    <span aria-disabled="true" title={note} className="group relative cursor-default text-[0.82rem] tracking-wide text-faint">
      {label}
      <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap border border-line bg-coal px-3 py-1.5 text-[0.65rem] tracking-[0.12em] text-muted opacity-0 transition-opacity group-hover:opacity-100">
        Coming soon
      </span>
    </span>
  );
}
