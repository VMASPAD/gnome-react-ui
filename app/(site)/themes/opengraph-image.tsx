import { ImageResponse } from 'next/og';
import { OgCard } from '@/components/site/og-card';

export const alt = 'gnome-ui theme playground';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <OgCard eyebrow="Theme playground" title="Try every gnome-ui theme preset live" subtitle="Switch data-theme, inspect semantic tokens in light and dark, copy ready-made styles." />,
    size,
  );
}
