import { ImageResponse } from '@vercel/og'
export const runtime = 'edge'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title') || 'ctolab'
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          height: '100%',
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a, #111827)',
          color: 'white',
          fontSize: 64,
          padding: '40px',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            maxWidth: '1000px'
          }}
        >
          <div style={{ fontSize: 28, opacity: 0.7, marginBottom: 16 }}>ctolab · 博客</div>
          <div style={{ fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  )
}
