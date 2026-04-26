import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0f172a',
          width: '1200px',
          height: '1200px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top: wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#f97316',
              borderRadius: '18px',
              width: '64px',
              height: '64px',
            }}
          >
            <div style={{ display: 'flex', width: '34px', height: '34px', background: 'white', borderRadius: '5px' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <div style={{ display: 'flex', color: '#ffffff', fontSize: '36px', fontWeight: 900, letterSpacing: '-0.5px' }}>
              GARAGE
            </div>
            <div style={{ display: 'flex', color: '#f97316', fontSize: '36px', fontWeight: 900, letterSpacing: '-0.5px' }}>
              GUYS
            </div>
          </div>
        </div>

        {/* Middle: headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', color: '#f97316', fontSize: '22px', fontWeight: 700, letterSpacing: '0.14em' }}>
            SAME-DAY · 24/7 · LA &amp; ORANGE COUNTY
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', color: '#ffffff', fontSize: '96px', fontWeight: 900, lineHeight: 1, letterSpacing: '-3px' }}>
              Garage
            </div>
            <div style={{ display: 'flex', color: '#ffffff', fontSize: '96px', fontWeight: 900, lineHeight: 1, letterSpacing: '-3px' }}>
              Door
            </div>
            <div style={{ display: 'flex', color: '#f97316', fontSize: '96px', fontWeight: 900, lineHeight: 1, letterSpacing: '-3px' }}>
              Repair
            </div>
          </div>
          <div style={{ display: 'flex', color: '#64748b', fontSize: '28px', fontWeight: 600, marginTop: '8px' }}>
            Free estimate · Callback in 60 min
          </div>
        </div>

        {/* Bottom: badges */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '14px' }}>
            {['Same-Day Service', '12+ Years Exp'].map((text) => (
              <div
                key={text}
                style={{
                  display: 'flex',
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  padding: '12px 22px',
                  color: '#cbd5e1',
                  fontSize: '20px',
                  fontWeight: 600,
                }}
              >
                {text}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', color: '#475569', fontSize: '20px', fontWeight: 600 }}>
            garageguys.repair · (424) 666-4148
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 1200 }
  )
}
