"use client"

export function ServiceCardCircles() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 400 400" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="svc-diamond" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
            <stop offset="100%" stopColor="rgba(218,165,32,0.25)" />
          </linearGradient>
        </defs>
        <g className="animate-float-2" style={{ transformOrigin: "200px 200px" }}>
          <rect x="50" y="50" width="300" height="300" rx="22" fill="none" stroke="url(#svc-diamond)" strokeWidth="0.8" transform="rotate(45 200 200)" />
        </g>
        <g className="animate-float-1" style={{ transformOrigin: "200px 200px" }}>
          <rect x="80" y="80" width="240" height="240" rx="18" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" transform="rotate(45 200 200)" />
        </g>
        <g className="animate-float-3" style={{ transformOrigin: "200px 200px" }}>
          <rect x="100" y="100" width="200" height="200" rx="16" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" transform="rotate(45 200 200)" />
        </g>
      </svg>
    </div>
  )
}

