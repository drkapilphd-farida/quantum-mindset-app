import { ImageResponse } from 'next/og'

export const alt = '4-Day Live Workshop: From Overthinking to Calm · Dr. Kapil Dev Sharma'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// 1200×630 share card in the page's own style. English on the image (the
// default image font has no Devanagari); the Hindi title is in the meta tags.
export default function Image(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px', color: '#F5F1E8', backgroundColor: '#1B1F4A',
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(232,163,61,0.35), rgba(27,31,74,0) 60%), radial-gradient(ellipse at 100% 100%, rgba(200,87,122,0.25), rgba(27,31,74,0) 55%)',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: '#E8A33D', fontFamily: 'sans-serif', fontWeight: 700 }}>MIND UR MIND</div>
        <div style={{ display: 'flex', fontSize: 74, lineHeight: 1.12, marginTop: 28, fontWeight: 700 }}>4 days live: from overthinking to calm</div>
        <div style={{ display: 'flex', fontSize: 38, marginTop: 34, color: '#E8A33D' }}>with Dr. Kapil Dev Sharma</div>
        <div style={{ display: 'flex', fontSize: 30, marginTop: 18, fontFamily: 'sans-serif', color: '#C9C7DC' }}>Live on Zoom · Rs 2,499 · Full refund if no difference in 2 days</div>
      </div>
    ),
    size,
  )
}
