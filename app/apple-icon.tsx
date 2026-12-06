import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #4a1d44, #2a0f28)',
        }}
      >
        <div
          style={{
            width: 100,
            height: 84,
            borderRadius: 18,
            border: '11px solid #ff7a3d',
            display: 'flex',
            alignItems: 'flex-start',
          }}
        >
          <div style={{ width: '100%', height: 20, borderBottom: '11px solid #ff7a3d', display: 'flex' }} />
        </div>
      </div>
    ),
    size,
  );
}
