/**
 * gnome-ui brand mark: rounded aubergine tile + orange window glyph.
 * Flat fills only (no gradient ids) so several copies can live on one page without id clashes.
 */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="gnome-ui logo" className={className}>
      <rect width="64" height="64" rx="15" fill="#3a1736" />
      <rect x="14" y="17" width="36" height="30" rx="6" fill="none" stroke="#ff7a3d" strokeWidth="4" />
      <path d="M14 26h36" stroke="#ff7a3d" strokeWidth="4" />
      <circle cx="22" cy="21.5" r="1.8" fill="#ff8a4c" />
    </svg>
  );
}
