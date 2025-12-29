"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function ScrollIndicator() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      const progress = Math.min((scrolled / documentHeight) * 100, 100)
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial call

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className="fixed left-8 bottom-10 z-40 hidden md:flex flex-col items-center select-none pointer-events-none"
      style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
    >
      {/* Compact Scroll Text */}
      <div className="flex flex-col items-center mb-6 md:mb-7">
        {['S', 'C', 'R', 'O', 'L', 'L'].map((letter, index) => (
          <span
            key={index}
            className="text-white/30 text-[11px] md:text-[12px] font-extralight uppercase tracking-[0.3em] leading-[1.35]"
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Compact Progress Container */}
      <div className="relative flex items-center">
        {/* Slim Background Line */}
        <div className="relative w-[3px] md:w-[4px] h-64 md:h-72 bg-gradient-to-b from-white/5 via-white/10 to-white/5 rounded-full overflow-visible">
          {/* Progress Fill */}
          <div
            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-brand to-transparent rounded-full transition-all duration-700 ease-out"
            style={{
              height: `${scrollProgress}%`,
            }}
          />

        {/* Plane Icon - Using Custom SVG */}
<div
  className="absolute transition-all duration-700 ease-out will-change-transform"
  style={{
    bottom: `calc(${scrollProgress}% - 18px)`,
    left: 'calc(50% + 3px)',
    transform: 'translateX(-50%)',
    opacity: scrollProgress > 1 ? 1 : 0
  }}
>
  <div className="relative flex items-center justify-center">
    {/* Subtle glow */}
    <div className="absolute w-12 h-12 md:w-14 md:h-14 bg-brand-soft rounded-full blur-md" />

    {/* Custom Plane SVG */}
    <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
      <Image
        src="/planesvg.svg"
        alt=""
        width={40}
        height={40}
        className="filter brightness-0 invert opacity-90 drop-shadow-[0_0_8px_var(--brand)]"
        style={{
          filter: 'brightness(0) invert(85%)'
        }}
      />
    </div>
  </div>
</div>
        </div>
      </div>

      {/* Compact Percentage */}
      <div className="mt-6 text-white/25 text-[11px] md:text-[12px] font-light tracking-wider tabular-nums">
        {Math.round(scrollProgress)}%
      </div>
    </div>
  )
}
