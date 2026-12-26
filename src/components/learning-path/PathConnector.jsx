// Curved SVG connector trail drawn behind the circular lesson nodes.
// Uses viewBox width 0..100 mapped directly to percentage positions and
// vectorEffect="non-scaling-stroke" for uniform line weight across all screens.

function PathConnector({ points, trackHeight, accentLineColor = '#22C55E' }) {
  if (points.length < 2) return null

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 100 ${trackHeight}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      {points.slice(0, -1).map((from, index) => {
        const to = points[index + 1]
        const dy = to.y - from.y
        const d = `M ${from.x} ${from.y} C ${from.x} ${from.y + dy * 0.52}, ${to.x} ${to.y - dy * 0.52}, ${to.x} ${to.y}`
        const isLit = from.status === 'completed'

        return (
          <g key={`${from.id}-${to.id}`}>
            {/* Soft dark backing stroke matching bg-inset for crisp separation over dots */}
            <path
              d={d}
              fill="none"
              stroke="#0E1422"
              strokeWidth="12"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />

            {isLit ? (
              <>
                <path
                  d={d}
                  fill="none"
                  stroke={accentLineColor}
                  strokeWidth="10"
                  strokeOpacity="0.22"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={d}
                  fill="none"
                  stroke={accentLineColor}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            ) : (
              <path
                d={d}
                fill="none"
                stroke="#334155"
                strokeWidth="4"
                strokeDasharray="7 8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}

export default PathConnector
