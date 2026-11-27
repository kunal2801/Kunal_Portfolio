import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

/** Open Graph card in the site's language: L2 graphite, the trace with its nodes, mono labels. */
export function renderOg({
  label,
  title,
  footer,
}: {
  label: string
  title: string
  footer: string
}) {
  const nodes = [120, 300, 470]
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#171a1e',
        color: '#ecede8',
        padding: '72px 80px 64px 140px',
        position: 'relative',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 79,
          top: 0,
          bottom: 0,
          width: 2,
          background: '#ff8a4c',
        }}
      />
      {nodes.map((top) => (
        <div
          key={top}
          style={{
            position: 'absolute',
            left: 72,
            top,
            width: 16,
            height: 16,
            borderRadius: 8,
            background: '#ff8a4c',
          }}
        />
      ))}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <div
          style={{ fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: '#9ba1a8' }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: title.length > 48 ? 64 : 80,
            lineHeight: 1.02,
            letterSpacing: -2,
            maxWidth: 940,
          }}
        >
          {title}
        </div>
        <div
          style={{ fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: '#9ba1a8' }}
        >
          {footer}
        </div>
      </div>
    </div>,
    ogSize,
  )
}
