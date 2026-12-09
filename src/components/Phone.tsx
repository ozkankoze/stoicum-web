/**
 * A minimal iPhone frame around a real STOICUM screenshot (rendered from the app's own code).
 * Pure CSS — no device artwork.
 */
export function Phone({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative aspect-[393/852] w-full ${className}`}>
      <div className="absolute inset-0 rounded-[14%/6.5%] bg-[linear-gradient(145deg,#3a3a37,#121210_40%,#2a2a27)] p-[2.2%] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(197,164,109,0.18)]">
        <div className="relative h-full w-full overflow-hidden rounded-[12.4%/5.7%] bg-charcoal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={590}
            height={1279}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="absolute inset-x-0 top-[5.4%] h-auto w-full"
          />
          {/* status area + dynamic island */}
          <div className="absolute inset-x-0 top-0 h-[5.6%] bg-charcoal" />
          <div className="absolute left-1/2 top-[1.3%] h-[3.3%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
          <div className="absolute bottom-[1.1%] left-1/2 h-[0.5%] w-[34%] -translate-x-1/2 rounded-full bg-ivory/70" />
        </div>
      </div>
    </div>
  );
}
