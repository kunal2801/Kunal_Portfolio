import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

/** Open Graph card in the Darkroom Silver & Signal Crimson palette. */
export function renderOg({
  label,
  title,
  footer,
}: {
  label: string
  title: string
  footer: string
}) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#08090b',
        color: '#f3efe8',
        padding: '72px 80px',
        position: 'relative',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: 80,
          top: 72,
          width: 44,
          height: 44,
          border: '2px solid rgba(243, 239, 232, 0.36)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            background: '#e13825',
          }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <div
          style={{ fontSize: 22, letterSpacing: 2, textTransform: 'uppercase', color: '#f04a38' }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: title.length > 48 ? 62 : 76,
            lineHeight: 1.04,
            letterSpacing: -2,
            maxWidth: 960,
          }}
        >
          {title}
        </div>
        <div
          style={{ fontSize: 22, letterSpacing: 2, textTransform: 'uppercase', color: '#a7a198' }}
        >
          {footer}
        </div>
      </div>
    </div>,
    ogSize,
  )
}
