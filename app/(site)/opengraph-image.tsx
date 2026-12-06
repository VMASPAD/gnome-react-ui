import { ImageResponse } from 'next/og';
import { OgCard } from '@/components/site/og-card';

export const alt = 'gnome-ui: GNOME-style React components built on Base UI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <OgCard eyebrow="Open-source React library" title="Build GNOME-native React interfaces" subtitle="Accessible, themeable components on Base UI with Ubuntu Orange tokens and live docs." />,
    size,
  );
}
