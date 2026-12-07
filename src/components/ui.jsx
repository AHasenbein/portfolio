import { useEffect, useRef, useState } from 'react';

// Fades and lifts its children in once they scroll into view.
export function Reveal({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const Tag = as;
  const ref = useRef(null);
  // Without IntersectionObserver, show the content rather than leave it invisible.
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionIntro({ label, title, children, className = '' }) {
  return (
    <Reveal className={`mb-14 md:mb-20 max-w-3xl ${className}`}>
      <p className="label mb-5">{label}</p>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-fg">
        {title}
      </h2>
      {children && <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed">{children}</p>}
    </Reveal>
  );
}

export function Arrow({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`h-[0.8em] w-[0.8em] ${className}`}>
      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TextLink({ href, children, className = '' }) {
  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`group inline-flex items-center gap-1.5 text-fg transition-colors hover:text-bright ${className}`}
    >
      <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-fg">{children}</span>
      <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

// Modal sheet built on <dialog>: Escape, focus trapping and inert background come from the browser.
export function Sheet({ open, onClose, label, children }) {
  const ref = useRef(null);

  // Scroll lock follows the open lifecycle, so it is released even if the sheet unmounts while open.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    const handleClose = () => {
      // Ignore a stale close event if the sheet was reopened before it arrived.
      if (dialog.open) return;
      onClose();
    };
    dialog?.addEventListener('close', handleClose);
    return () => dialog?.removeEventListener('close', handleClose);
  }, [onClose]);

  // Clicking the backdrop (the dialog element itself, outside the panel) closes it.
  const handleClick = (e) => {
    if (e.target === ref.current) ref.current.close();
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClick={handleClick}
      className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-md md:h-auto md:max-h-[90vh] md:max-w-5xl md:p-6 open:animate-[sheet-in_500ms_var(--ease-out-expo)]"
    >
      <div className="relative h-full overflow-y-auto bg-surface text-fg md:h-auto md:max-h-[calc(90vh-3rem)] md:rounded-[28px] md:border md:border-line">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="sticky top-4 z-10 float-right mr-4 mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-raised/90 text-muted backdrop-blur transition-colors hover:text-fg"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5">
            <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        {open && children}
      </div>
    </dialog>
  );
}

export function Gallery({ images, alt }) {
  const [active, setActive] = useState(0);
  if (!images?.length) return null;
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-line bg-black">
        <img src={images[active]} alt={`${alt}, screenshot ${active + 1} of ${images.length}`} className="aspect-[16/10] w-full object-contain" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show screenshot ${i + 1}`}
              aria-current={i === active}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all ${
                i === active ? 'border-fg opacity-100' : 'border-line opacity-50 hover:opacity-90'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
