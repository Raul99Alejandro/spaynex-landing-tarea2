import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'SPAYNEX, liquidación de pagos on-chain';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '90px',
          background: 'linear-gradient(135deg, #0c2027, #0a1a1f)',
          color: '#f2f5f1',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #5bb0e8, #d9a441)',
            }}
          />
          <div style={{ fontSize: '38px', fontWeight: 800, letterSpacing: '2px' }}>SPAYNEX</div>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: '44px',
            fontSize: '72px',
            fontWeight: 800,
            lineHeight: 1.05,
            maxWidth: '950px',
          }}
        >
          Liquida pagos transfronterizos en segundos.
        </div>
        <div style={{ display: 'flex', marginTop: '34px', fontSize: '30px', color: '#b7cbc7' }}>
          Stablecoins sobre redes EVM, con comprobante on-chain.
        </div>
      </div>
    ),
    { ...size }
  );
}
