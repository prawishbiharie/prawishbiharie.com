// Packets ride the horizontal grid lines (48px apart): [grid row, seconds per crossing, start offset in seconds].
const packets = [
  [2, 22, 0],
  [5, 28, 9],
  [8, 19, 4],
  [11, 31, 14],
  [14, 24, 7],
  [17, 27, 18],
] as const

const Background = () => (
  <div aria-hidden className="app-bg">
    <div className="app-bg-grid" />
    <div className="app-bg-glow app-bg-glow-a" />
    <div className="app-bg-glow app-bg-glow-b" />
    <div className="app-bg-packets">
    {packets.map(([row, duration, offset]) => (
      <span
        key={row}
        className="app-bg-packet"
        style={{
          top: `${row * 48 - 0.5}px`,
          animationDuration: `${duration}s`,
          animationDelay: `-${offset}s`,
        }}
      />
    ))}
    </div>
  </div>
)

export default Background
