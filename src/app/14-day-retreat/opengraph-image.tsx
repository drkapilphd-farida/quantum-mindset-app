import { ImageResponse } from 'next/og'

export const alt = '14-Day Online Retreat with Dr. Kapil Dev Sharma · Part 1: 11–17 Jan · Part 2: 28 Jan–3 Feb 2027'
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
        <div style={{ display: 'flex', fontSize: 64, lineHeight: 1.12, marginTop: 28, fontWeight: 700 }}>From overthinking to peace, and then to deeper experiences</div>
        <div style={{ display: 'flex', fontSize: 38, marginTop: 34, color: '#E8A33D' }}>14-Day Online Retreat with Dr. Kapil Dev Sharma</div>
        <div style={{ display: 'flex', fontSize: 30, marginTop: 18, fontFamily: 'sans-serif', color: '#C9C7DC' }}>11–17 Jan · 28 Jan–3 Feb 2027 · Live, 7:30 to 10 PM · from ₹4,999</div>
      </div>
    ),
    size,
  )
}
