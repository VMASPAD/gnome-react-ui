'use client';

export function SkipLink() {
  return (
    <a
      href="#main-content"
      onClick={(event) => {
        const target = document.getElementById('main-content') ?? document.getElementById('nd-page');
        if (!target) return;
        event.preventDefault();
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: false });
      }}
      className="fixed left-3 top-3 z-[100] -translate-y-20 rounded-full bg-[var(--brand-solid)] px-4 py-2 text-sm font-semibold text-white shadow-lg outline-none transition-transform duration-200 focus-visible:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      Skip to content
    </a>
  );
}
