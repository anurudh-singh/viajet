"use client"

export function ButtonAnimatedCircles() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 100 100" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="btn-diamond" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="100%" stopColor="rgba(218,165,32,0.35)" />
          </linearGradient>
        </defs>
        {/* Outer diamond */}
        <g className="animate-float-btn-2 group-hover:animate-float-btn-2-fast" style={{ transformOrigin: "50px 50px" }}>
          <rect x="10" y="10" width="80" height="80" rx="10" fill="none" stroke="url(#btn-diamond)" strokeWidth="1" transform="rotate(45 50 50)" />
        </g>
        {/* Middle diamond */}
        <g className="animate-float-btn-1 group-hover:animate-float-btn-1-fast" style={{ transformOrigin: "50px 50px" }}>
          <rect x="18" y="18" width="64" height="64" rx="9" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" transform="rotate(45 50 50)" />
        </g>
        {/* Inner diamond */}
        <g className="animate-float-btn-3 group-hover:animate-float-btn-3-fast" style={{ transformOrigin: "50px 50px" }}>
          <rect x="26" y="26" width="48" height="48" rx="8" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" transform="rotate(45 50 50)" />
        </g>
      </svg>
    </div>
  )
}

