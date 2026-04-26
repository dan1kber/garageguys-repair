import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Garage Guys — Garage Door Repair in LA & Orange County'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0f172a',
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top: wordmark + pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#f97316',
              borderRadius: '14px',
              width: '52px',
              height: '52px',
            }}
          >
            <div style={{ display: 'flex', width: '28px', height: '28px', background: 'white', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <div style={{ display: 'flex', color: '#ffffff', fontSize: '30px', fontWeight: 900, letterSpacing: '-0.5px' }}>
              GARAGE
            </div>
            <div style={{ display: 'flex', color: '#f97316', fontSize: '30px', fontWeight: 900, letterSpacing: '-0.5px' }}>
              GUYS
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              marginLeft: '12px',
              background: 'rgba(249,115,22,0.15)',
              border: '1.5px solid rgba(249,115,22,0.4)',
              borderRadius: '999px',
              padding: '6px 20px',
              color: '#fb923c',
              fontSize: '15px',
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            LOS ANGELES &amp; ORANGE COUNTY
          </div>
        </div>

        {/* Middle: headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', color: '#f97316', fontSize: '20px', fontWeight: 700, letterSpacing: '0.12em' }}>
            SAME-DAY SERVICE  ·  24/7 EMERGENCY
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', color: '#ffffff', fontSize: '80px', fontWeight: 900, lineHeight: 1, letterSpacing: '-2px' }}>
              Garage Door
            </div>
            <div style={{ display: 'flex', color: '#ffffff', fontSize: '80px', fontWeight: 900, lineHeight: 1, letterSpacing: '-2px' }}>
              Repair &amp; Installation
            </div>
          </div>
        </div>

        {/* Bottom: badges + URL */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {[
            '4.9 Google Rating',
            'Callback in 60 Min',
            '12+ Years Experience',
          ].map((text) => (
            <div
              key={text}
              style={{
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '10px 20px',
                color: '#cbd5e1',
                fontSize: '17px',
                fontWeight: 600,
              }}
            >
              {text}
            </div>
          ))}
          <div style={{ display: 'flex', marginLeft: 'auto', color: '#475569', fontSize: '17px', fontWeight: 600 }}>
            garageguys.repair
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
