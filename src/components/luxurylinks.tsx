"use client"

import Image from "next/image"
import Link from "next/link"
import { ScrollIndicator } from "./scroll-indicator"

// legacy luxuryLinks mapping removed

export function LuxuryLinks() {
  return (
    <section id="luxury-links" className="relative py-32 lg:py-44 bg-background text-white overflow-visible">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image 
          src="/img2.avif" 
          alt="" 
          fill 
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      </div>

      {/* Decorative top line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-[0.3em] mb-6 font-trajan">
            PARTNERSHIPS
          </h2>
          <div className="flex justify-center">
            <div className="w-24 h-px bg-white/30"></div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block relative max-w-5xl mx-auto min-h-[520px] lg:min-h-[600px]">
          {/* The diamond container - centered */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] lg:w-[500px] aspect-square overflow-visible">
            {/* SVG Diamond Animation */}
            <svg 
              className="absolute inset-0 w-full h-full overflow-visible" 
              viewBox="-10 -10 220 220"
              style={{ overflow: "visible" }}
            >
              <defs>
                <linearGradient id="diamond-gradient-1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(218,165,32,0.35)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
                </linearGradient>
                <linearGradient id="diamond-gradient-2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                  <stop offset="100%" stopColor="rgba(218,165,32,0.25)" />
                </linearGradient>
                <filter id="corner-glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Outer diamond - ANIMATED */}
              <g className="animate-float-2" style={{ transformOrigin: "100px 100px" }}>
                <rect 
                  x="15" y="15" 
                  width="170" height="170" 
                  rx="10" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.15)" 
                  strokeWidth="0.8" 
                  transform="rotate(45 100 100)" 
                />
              </g>

              {/* Middle diamond - ANIMATED */}
              <g className="animate-float-1" style={{ transformOrigin: "100px 100px" }}>
                <rect 
                  x="28" y="28" 
                  width="144" height="144" 
                  rx="8" 
                  fill="none" 
                  stroke="url(#diamond-gradient-1)" 
                  strokeWidth="1" 
                  transform="rotate(45 100 100)" 
                />
              </g>

              {/* Inner diamond - ANIMATED with small accent diamonds */}
              <g className="animate-float-3" style={{ transformOrigin: "100px 100px" }}>
                <rect 
                  x="38" y="38" 
                  width="124" height="124" 
                  rx="6" 
                  fill="none" 
                  stroke="url(#diamond-gradient-2)" 
                  strokeWidth="0.8" 
                  transform="rotate(45 100 100)" 
                />
                
                {/* Small accent diamonds - positioned exactly on inner diamond perimeter */}
                {/* Inner diamond vertices after 45° rotation: Top(100,12.3), Right(187.7,100), Bottom(100,187.7), Left(12.3,100) */}
                <g filter="url(#corner-glow)">
                  {/* Top vertex - Aircraft Manufacturer */}
                  <rect x="98.5" y="10.8" width="3" height="3" fill="rgba(255,255,255,0.9)" transform="rotate(45 100 12.3)" />
                  {/* Top-Left edge - Yachting */}
                  <rect x="67.8" y="41.5" width="3" height="3" fill="rgba(255,255,255,0.85)" transform="rotate(45 69.3 43)" />
                  {/* Top-Right edge - Hotels & Palaces */}
                  <rect x="129.2" y="41.5" width="3" height="3" fill="rgba(255,255,255,0.85)" transform="rotate(45 130.7 43)" />
                  {/* Left upper - Designers */}
                  <rect x="32.8" y="76.6" width="3" height="3" fill="rgba(255,255,255,0.8)" transform="rotate(45 34.3 78.1)" />
                  {/* Right upper - Fine Food & Dining */}
                  <rect x="164.2" y="76.6" width="3" height="3" fill="rgba(255,255,255,0.8)" transform="rotate(45 165.7 78.1)" />
                  {/* Left lower - Partners */}
                  <rect x="32.8" y="120.4" width="3" height="3" fill="rgba(255,255,255,0.75)" transform="rotate(45 34.3 121.9)" />
                  {/* Right lower - Watches & Jewellery */}
                  <rect x="164.2" y="120.4" width="3" height="3" fill="rgba(255,255,255,0.75)" transform="rotate(45 165.7 121.9)" />
                  {/* Bottom-Left edge - Real Estate */}
                  <rect x="67.8" y="155.5" width="3" height="3" fill="rgba(255,255,255,0.7)" transform="rotate(45 69.3 157)" />
                  {/* Bottom-Right edge - Luxury Cars & Racing */}
                  <rect x="129.2" y="155.5" width="3" height="3" fill="rgba(255,255,255,0.7)" transform="rotate(45 130.7 157)" />
                  {/* Bottom vertex - Others */}
                  <rect x="98.5" y="186.2" width="3" height="3" fill="rgba(255,255,255,0.65)" transform="rotate(45 100 187.7)" />
                </g>
              </g>
            </svg>

            {/* Center image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 blur-2xl opacity-60 bg-gradient-radial from-brand/40 via-brand/20 to-transparent scale-150" />
                <Image
                  src="/heromain.png"
                  alt="VIA JET"
                  width={125}
                  height={67}
                  className="relative w-auto h-auto max-w-[16vw] max-h-[16vh] object-contain drop-shadow-[0_0_30px_rgba(198,168,124,0.5)] brightness-110"
                />
              </div>
            </div>
          </div>

          {/* Labels positioned OUTSIDE the diamond - six sections */}
          {/* Top */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[-2%]">
            <LinkButton label="ART" diamond="bottom" href="/luxury/art" />
          </div>

          {/* Left Upper */}
          <div className="absolute left-[0%] lg:left-[3%] top-[30%]">
            <LinkButton label="REAL ESTATE" diamond="right" align="right" href="/luxury/real-estate" />
          </div>

          {/* Right Upper */}
          <div className="absolute right-[0%] lg:right-[3%] top-[30%]">
            <LinkButton label="HOSPITALITY" diamond="left" align="left" href="/luxury/hospitality" />
          </div>

          {/* Left Lower */}
          <div className="absolute left-[0%] lg:left-[3%] top-[58%]">
            <LinkButton label="SAFE VAULTS" diamond="right" align="right" href="/luxury/vaults" />
          </div>

          {/* Right Lower */}
          <div className="absolute right-[0%] lg:right-[3%] top-[58%]">
            <LinkButton label="YACHTS" diamond="left" align="left" href="/luxury/yachts" />
          </div>

          {/* Bottom */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[-2%]">
            <LinkButton label="THE COLLECTIVE" diamond="top" href="/luxury/the-collective" />
          </div>
        </div>

        {/* Mobile Layout - same positioning as desktop, smaller text */}
        <div className="md:hidden relative min-h-[420px]">
          {/* Mobile diamond - centered */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] aspect-square overflow-visible">
            <svg 
              className="absolute inset-0 w-full h-full overflow-visible" 
              viewBox="-10 -10 220 220"
              style={{ overflow: "visible" }}
            >
              <defs>
                <linearGradient id="diamond-gradient-1-m" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(218,165,32,0.35)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
                </linearGradient>
                <linearGradient id="diamond-gradient-2-m" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                  <stop offset="100%" stopColor="rgba(218,165,32,0.25)" />
                </linearGradient>
                <filter id="corner-glow-m">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Outer - animated */}
              <g className="animate-float-2" style={{ transformOrigin: "100px 100px" }}>
                <rect x="15" y="15" width="170" height="170" rx="10" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" transform="rotate(45 100 100)" />
              </g>

              {/* Middle - animated */}
              <g className="animate-float-1" style={{ transformOrigin: "100px 100px" }}>
                <rect x="28" y="28" width="144" height="144" rx="8" fill="none" stroke="url(#diamond-gradient-1-m)" strokeWidth="1" transform="rotate(45 100 100)" />
              </g>

              {/* Inner - animated with small accent diamonds */}
              <g className="animate-float-3" style={{ transformOrigin: "100px 100px" }}>
                <rect x="38" y="38" width="124" height="124" rx="6" fill="none" stroke="url(#diamond-gradient-2-m)" strokeWidth="0.8" transform="rotate(45 100 100)" />
                <g filter="url(#corner-glow-m)">
                  <rect x="98.5" y="10.8" width="3" height="3" fill="rgba(255,255,255,0.9)" transform="rotate(45 100 12.3)" />
                  <rect x="67.8" y="41.5" width="3" height="3" fill="rgba(255,255,255,0.85)" transform="rotate(45 69.3 43)" />
                  <rect x="129.2" y="41.5" width="3" height="3" fill="rgba(255,255,255,0.85)" transform="rotate(45 130.7 43)" />
                  <rect x="32.8" y="76.6" width="3" height="3" fill="rgba(255,255,255,0.8)" transform="rotate(45 34.3 78.1)" />
                  <rect x="164.2" y="76.6" width="3" height="3" fill="rgba(255,255,255,0.8)" transform="rotate(45 165.7 78.1)" />
                  <rect x="32.8" y="120.4" width="3" height="3" fill="rgba(255,255,255,0.75)" transform="rotate(45 34.3 121.9)" />
                  <rect x="164.2" y="120.4" width="3" height="3" fill="rgba(255,255,255,0.75)" transform="rotate(45 165.7 121.9)" />
                  <rect x="67.8" y="155.5" width="3" height="3" fill="rgba(255,255,255,0.7)" transform="rotate(45 69.3 157)" />
                  <rect x="129.2" y="155.5" width="3" height="3" fill="rgba(255,255,255,0.7)" transform="rotate(45 130.7 157)" />
                  <rect x="98.5" y="186.2" width="3" height="3" fill="rgba(255,255,255,0.65)" transform="rotate(45 100 187.7)" />
                </g>
              </g>
            </svg>

            {/* Center image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 blur-xl opacity-50 bg-gradient-radial from-brand/40 via-brand/20 to-transparent scale-150" />
                <Image
                  src="/heromain.png"
                  alt="VIA JET"
                  width={60}
                  height={20}
                  className="relative w-auto h-auto max-w-[22vw] max-h-[10vh] object-contain drop-shadow-[0_0_20px_rgba(198,168,124,0.5)] brightness-110"
                />
              </div>
            </div>
          </div>

          {/* Mobile labels positioned around diamond - six sections */}
          {/* Top */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[8%]">
            <MobileLinkButton label="ART" diamond="bottom" href="/luxury/art" />
          </div>

          {/* Left Upper */}
          <div className="absolute left-[0%] top-[32%]">
            <MobileLinkButton label="REAL ESTATE" diamond="right" align="right" href="/luxury/real-estate" />
          </div>

          {/* Right Upper */}
          <div className="absolute right-[0%] top-[32%]">
            <MobileLinkButton label="HOSPITALITY" diamond="left" align="left" href="/luxury/hospitality" />
          </div>

          {/* Left Lower */}
          <div className="absolute left-[0%] top-[56%]">
            <MobileLinkButton label="SAFE VAULTS" diamond="right" align="right" href="/luxury/vaults" />
          </div>

          {/* Right Lower */}
          <div className="absolute right-[0%] top-[56%]">
            <MobileLinkButton label="YACHTS" diamond="left" align="left" href="/luxury/yachts" />
          </div>

          {/* Bottom */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[8%]">
            <MobileLinkButton label="THE COLLECTIVE" diamond="top" href="/luxury/the-collective" />
          </div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  )
}

// Link button component with diamond indicator
function LinkButton({ 
  label, 
  diamond = "left", 
  align = "center",
  href
}: { 
  label: string
  diamond?: "left" | "right" | "top" | "bottom"
  align?: "left" | "right" | "center"
  href: string
}) {
  const diamondElement = (
    <span className="w-2 h-2 bg-brand/80 rotate-45 group-hover:bg-brand group-hover:scale-125 group-hover:shadow-[0_0_8px_rgba(218,165,32,0.6)] transition-all duration-300 flex-shrink-0" />
  )

  const isHorizontal = diamond === "left" || diamond === "right"
  const flexDirection = isHorizontal 
    ? (diamond === "left" ? "flex-row" : "flex-row-reverse")
    : (diamond === "top" ? "flex-col" : "flex-col-reverse")

  return (
    <Link href={href} className={`group flex items-center gap-2 cursor-pointer ${flexDirection}`}>
      {diamondElement}
      <span className={`text-sm lg:text-base font-medium uppercase tracking-[0.12em] text-white/80 group-hover:text-brand transition-colors duration-300 whitespace-nowrap ${
        align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center"
      }`}>
        {label}
      </span>
    </Link>
  )
}

// Mobile link button - smaller text
function MobileLinkButton({ 
  label, 
  diamond = "left", 
  align = "center",
  href
}: { 
  label: string
  diamond?: "left" | "right" | "top" | "bottom"
  align?: "left" | "right" | "center"
  href: string
}) {
  const diamondElement = (
    <span className="w-1.5 h-1.5 bg-brand/80 rotate-45 group-hover:bg-brand group-hover:scale-125 transition-all duration-300 flex-shrink-0" />
  )

  const isHorizontal = diamond === "left" || diamond === "right"
  const flexDirection = isHorizontal 
    ? (diamond === "left" ? "flex-row" : "flex-row-reverse")
    : (diamond === "top" ? "flex-col" : "flex-col-reverse")

  return (
    <Link href={href} className={`group flex items-center gap-1.5 cursor-pointer ${flexDirection}`}>
      {diamondElement}
      <span className={`text-[10px] font-medium uppercase tracking-[0.1em] text-white/80 group-hover:text-brand transition-colors duration-300 whitespace-nowrap ${
        align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center"
      }`}>
        {label}
      </span>
    </Link>
  )
}
