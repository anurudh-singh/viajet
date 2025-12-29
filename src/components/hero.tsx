"use client"

import { useState, useRef, useEffect } from "react"
import { QuoteFormModal } from "@/components/quote-form-modal"
import { AnimatedCircles } from "@/components/animated-circles"
import { ButtonAnimatedCircles } from "@/components/button-animated-circles"
import Image from "next/image"

export function Hero() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [])


  return (
    <>
      <section id="hero" className="relative w-full h-screen overflow-hidden bg-background pt-20">
        {/* Background video */}
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          loop 
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-93"
        >
          <source src="/herovid.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/70"></div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {/* Top right quote button */}
          <div className="absolute top-28 right-6 md:right-12">
            <button
              onClick={() => setIsQuoteOpen(true)}
              className="relative flex flex-col items-center justify-center w-28 h-28 transition group cursor-pointer"
            >
              <ButtonAnimatedCircles />
              <span className="relative z-10 text-[10px] font-light text-white/80 group-hover:text-white group-hover:scale-110 uppercase tracking-widest text-center leading-tight transition-all duration-300">
                Request
                <br />
                Quote
              </span>
            </button>
          </div>

          {/* Center circular design */}
          <div className="relative w-full h-full max-w-3xl max-h-3xl flex items-center justify-center">
            {/* Animated floating circles */}
            <AnimatedCircles />

            {/* Center image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative animate-float">
                {/* Glow effect behind image */}
                <div className="absolute inset-0 blur-2xl opacity-60 bg-gradient-radial from-brand/40 via-brand/20 to-transparent scale-150" />
                <Image
                  src="/heromain.png"
                  alt="VIA JET"
                  width={133}
                  height={67}
                  className="relative w-auto h-auto max-w-[16vw] max-h-[16vh] object-contain drop-shadow-[0_0_30px_rgba(198,168,124,0.5)] brightness-110"
                  priority
                />
              </div>
            </div>

            
          </div>
         
        </div>
      </section>
      <QuoteFormModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  )
}
