/** Wordmark: the name set wide and heavy, a flame for the dot. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <span role="img" aria-label="Chapa Hamburgueria" className="inline-flex items-center gap-1.5" style={{ fontSize: size, lineHeight: 1 }}>
      <svg aria-hidden viewBox="0 0 20 24" style={{ width: size * 0.62, height: size * 0.75 }}>
        <path d="M10 1c1.2 4.2 6 6.4 6 12.2A6 6 0 0 1 4 13.2c0-2.6 1.2-4 2.4-5.4.3 1.8 1 2.8 2.2 3.2C8.2 7.6 8.6 4.2 10 1z" fill="#c8321c" />
        <path d="M10 12c.6 1.8 2.6 2.6 2.6 5a2.6 2.6 0 0 1-5.2 0c0-1.4.8-2.2 1.4-2.8.2 1 .6 1.4 1.2 1.6-.4-1.4-.4-2.6 0-3.8z" fill="#f2b227" />
      </svg>
      <span aria-hidden style={{ fontWeight: 900, fontStretch: '125%', letterSpacing: '-0.02em' }}>chapa</span>
    </span>
  )
}
