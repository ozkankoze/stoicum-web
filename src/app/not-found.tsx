export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center gap-8 bg-ink px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display text-[clamp(2.6rem,7vw,5rem)] text-ivory">
        This path <span className="italic text-gold">leads nowhere.</span>
      </h1>
      <a href="/" className="border border-gold/60 px-7 py-3.5 text-[0.75rem] tracking-[0.2em] text-gold uppercase hover:bg-gold hover:text-ink">
        Return home
      </a>
    </div>
  );
}
