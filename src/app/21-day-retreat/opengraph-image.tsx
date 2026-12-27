import { ImageResponse } from 'next/og'

export const alt = '21-Day Online Retreat with Dr. Kapil Dev Sharma · From 1 January 2027'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// 1200×630 share card in the page's own style: night indigo, dawn glow, saffron gold.
export default function Image(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 80px',
          color: '#F5F1E8',
          backgroundColor: '#1B1F4A',
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(232,163,61,0.35), rgba(27,31,74,0) 60%), radial-gradient(ellipse at 100% 100%, rgba(200,87,122,0.25), rgba(27,31,74,0) 55%)',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: '#E8A33D', fontFamily: 'sans-serif', fontWeight: 700 }}>MIND UR MIND</div>
        <div style={{ display: 'flex', fontSize: 70, lineHeight: 1.12, marginTop: 28, fontWeight: 700 }}>Your most important resolution for 2027: a calm mind</div>
        <div style={{ display: 'flex', fontSize: 38, marginTop: 34, color: '#E8A33D' }}>21-Day Online Retreat with Dr. Kapil Dev Sharma</div>
        <div style={{ display: 'flex', fontSize: 30, marginTop: 18, fontFamily: 'sans-serif', color: '#C9C7DC' }}>1–29 January 2027 · Class days, 7:30 to 10 PM</div>
      </div>
    ),
    size,
  )
}
