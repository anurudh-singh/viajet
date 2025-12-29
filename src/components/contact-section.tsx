"use client"

import { useState } from "react"
import { ButtonAnimatedCircles } from "@/components/button-animated-circles"
import { QuoteFormModal } from "@/components/quote-form-modal"

export function ContactSection() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)

  return (
    <>
      <section id="contact" className="relative py-32 lg:py-40 bg-gradient-to-br from-background via-background to-background text-white overflow-hidden">
        {/* Sophisticated background elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,color-mix(in_oklch,var(--brand),transparent_96%),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,color-mix(in_oklch,var(--brand),transparent_97%),transparent_50%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:100px_100px]" />
        </div>

        {/* Decorative lines */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-brand-soft" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-px bg-brand-soft" />

        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
          {/* Main Content - Minimal and Elegant */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left: Contact Information */}
            <div className="space-y-16">
              {/* Header */}
              <div>
                <h2 className="text-5xl md:text-5xl font-extralight text-white tracking-tight mb-6 leading-tight font-trajan">
                  Start Your New
                  <br />
                  <span className="gradient-brand bg-clip-text text-transparent font-light">JOURNEY WITH US</span>
                </h2>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-px w-16 bg-brand-soft"></div>
                </div>
                
                <p className="text-slate-300 text-lg font-light leading-relaxed max-w-xl">EXPERIENCE OUR WHITE GLOVE SERVICES.</p>
              </div>

              {/* Contact Details - Clean Typography */}
              <div className="space-y-12">

                <div className="group">
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-muted mb-4 font-light">Email</p>
                  <a href="mailto:info@fvj.ae" className="block text-2xl font-light text-white hover:text-brand transition-colors">
                    info@fvj.ae
                  </a>
                </div>

                
              </div>
            </div>

            {/* Right: Animated Button */}
            <div className="flex justify-center lg:justify-end">
              <button
                onClick={() => setIsQuoteOpen(true)}
                className="relative flex flex-col items-center justify-center w-48 h-48 transition group cursor-pointer"
              >
                <ButtonAnimatedCircles />
                <span className="relative z-10 text-xs font-light text-white/90 group-hover:text-white group-hover:scale-110 uppercase tracking-[0.25em] text-center leading-tight transition-all duration-300">
                  Request
                  <br />
                  Quote
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <QuoteFormModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  )
}
