"use client"

export function AnimatedCircles() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 400 400" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="diamond-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(218,165,32,0.45)" />
          </linearGradient>
        </defs>
        {/* Outer diamond */}
        <g className="animate-float-2" style={{ transformOrigin: "200px 200px" }}>
          <rect x="60" y="60" width="280" height="280" rx="22" fill="none" stroke="url(#diamond-stroke)" strokeWidth="1" transform="rotate(45 200 200)" />
          <circle cx="200" cy="60" r="2.8" fill="rgba(218,165,32,0.75)" />
          <circle cx="340" cy="200" r="2.8" fill="rgba(218,165,32,0.65)" />
          <circle cx="200" cy="340" r="2.8" fill="rgba(218,165,32,0.55)" />
          <circle cx="60" cy="200" r="2.8" fill="rgba(218,165,32,0.65)" />
        </g>

        {/* Middle diamond */}
        <g className="animate-float-1" style={{ transformOrigin: "200px 200px" }}>
          <rect x="80" y="80" width="240" height="240" rx="18" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" transform="rotate(45 200 200)" />
        </g>

        {/* Inner diamond */}
        <g className="animate-float-3" style={{ transformOrigin: "200px 200px" }}>
          <rect x="95" y="95" width="210" height="210" rx="16" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" transform="rotate(45 200 200)" />
        </g>
      </svg>
    </div>
  )
}

