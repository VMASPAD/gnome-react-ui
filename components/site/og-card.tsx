import type { ReactElement } from 'react';

/** Shared 1200x630 social card (rendered by next/og). Pure inline styles: no external fonts or assets. */
export function OgCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }): ReactElement {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: '#ffffff',
        backgroundColor: '#1b0f1b',
        backgroundImage:
          'radial-gradient(circle at 80% 0%, rgba(233,84,32,0.55), rgba(233,84,32,0) 55%), radial-gradient(circle at 0% 100%, rgba(119,41,83,0.7), rgba(119,41,83,0) 55%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#3a1736',
            border: '2px solid rgba(255,255,255,0.15)',
          }}
        >
          <div style={{ width: 34, height: 28, borderRadius: 7, border: '4px solid #ff7a3d', display: 'flex' }} />
        </div>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>gnome-ui</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: '#ffb08a' }}>{eyebrow}</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
        <div style={{ fontSize: 32, lineHeight: 1.35, color: 'rgba(255,255,255,0.78)', maxWidth: 940 }}>{subtitle}</div>
      </div>

      <div style={{ display: 'flex', gap: 14, fontSize: 24, color: 'rgba(255,255,255,0.7)' }}>
        <span>React</span>
        <span>·</span>
        <span>Base UI</span>
        <span>·</span>
        <span>MIT</span>
      </div>
    </div>
  );
}
