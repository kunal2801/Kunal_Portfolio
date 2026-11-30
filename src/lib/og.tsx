import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

/** Open Graph card in the Obsidian & Electric Cyan palette. */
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
        background: '#07090d',
        color: '#f3f5f8',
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
          width: 48,
          height: 48,
          borderRadius: 24,
          border: '3.5px solid #f3f5f8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            background: '#22d3ee',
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
          style={{ fontSize: 22, letterSpacing: 2, textTransform: 'uppercase', color: '#22d3ee' }}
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
          style={{ fontSize: 22, letterSpacing: 2, textTransform: 'uppercase', color: '#8d97a8' }}
        >
          {footer}
        </div>
      </div>
    </div>,
    ogSize,
  )
}
