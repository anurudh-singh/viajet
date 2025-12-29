"use client"

import { useState } from "react"
import Image from "next/image"
import { QuoteFormModal } from "@/components/quote-form-modal"
import { ButtonAnimatedCircles } from "@/components/button-animated-circles"
import { useLanguage } from "@/context/language-context"
import { ArrowRight, Sparkles } from "lucide-react"

export function About() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const { t } = useLanguage()

  return (
    <>
      <section id="about" className="relative py-32 lg:py-44 bg-gradient-to-b from-background via-background to-background text-white overflow-hidden">
        {/* Sophisticated Background */}
        <div className="absolute inset-0">
          {/* Gradient orbs */}
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand-soft rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-soft rounded-full blur-[100px]" />
          
          {/* Subtle grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear_gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
          
          {/* Top fade */}
          <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-slate-950 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
        </div>
        
        {/* Decorative lines */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-brand-soft" />
        
        {/* Large elegant plane silhouette */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] h-[80%] opacity-[0.03] pointer-events-none">
          <Image src="/image.png" alt="" fill className="object-contain" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-brand-soft" />
            <span className="text-[10px] font-light text-brand-muted uppercase tracking-[0.4em]">
              {t("about.subtitle")}
            </span>
            <div className="h-px w-8 bg-brand-soft" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-white tracking-tight mb-6 leading-[1.1] font-trajan">
            {t("about.title")}
            <br />
            <span className="gradient-brand bg-clip-text text-transparent">
              {t("about.titleHighlight")}
            </span>
          </h2>
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="h-px w-20 bg-brand-soft" />
            <Sparkles className="w-4 h-4 text-brand-muted" />
            <div className="h-px w-20 bg-brand-soft" />
          </div>
          <p className="text-slate-300/80 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            {t("about.description1")}
          </p>
          <p className="text-slate-300/80 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mt-6">
            {t("about.description2")}
          </p>
          <button
            onClick={() => setIsExpanded(true)}
            className="group inline-flex items-center gap-2 mt-8 text-brand hover:text-brand transition"
          >
            <span className="text-xs uppercase tracking-[0.2em] font-light">Read More</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

          {/* Main Content Grid */}
          <div className="max-w-6xl mx-auto">
          {isExpanded && (
            <div className="relative mb-24">
              <div className="absolute -inset-4 bg-brand-soft rounded-3xl blur-3xl opacity-60" />
              <div className="relative bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-xl rounded-2xl border border-white/[0.06] overflow-hidden">
                <div className="grid lg:grid-cols-5 gap-0">
                  <div className="lg:col-span-3 p-10 lg:p-14 space-y-6 text-slate-300/90 leading-relaxed">
                    <p className="text-lg font-light">
                      Via Jet serves the world&apos;s ultra-high-net-worth individuals, families, and enterprises with precision aviation solutions that redefine private air travel. Our expertise spans bespoke charters, aircraft acquisition, ownership advisory, and other wealth products delivered with an unwavering focus on safety, discretion, and elite service.
                    </p>
                    <p className="text-lg font-light">
                      Headquartered in Dubai, with strategic offices in New York and London, Via Jet operates across the world&apos;s most influential aviation corridors. We offer rapid global access, curated in-flight experiences, and a concierge-driven service model designed around the exacting lifestyles of our clientele.
                    </p>
                    <p className="text-lg font-light">
                      From securing a last-minute Gulfstream to managing the full lifecycle of a client&apos;s aircraft, Via Jet is more than a charter company, we are a trusted partner in global mobility.
                    </p>
                  </div>
                  <div className="lg:col-span-2 bg-gradient-to-br from-white/[0.02] to-transparent p-10 lg:p-14 flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-l border-white/[0.05]">
                    <div className="relative mb-8">
                      <div className="absolute inset-0 bg-brand-soft rounded-full blur-2xl scale-150" />
                      <button
                        onClick={() => setIsQuoteOpen(true)}
                        className="relative flex flex-col items-center justify-center w-40 h-40 transition group cursor-pointer"
                      >
                        <ButtonAnimatedCircles />
                        <span className="relative z-10 text-[11px] font-light text-white/80 group-hover:text-white group-hover:scale-110 uppercase tracking-[0.25em] text-center leading-tight transition-all duration-300">
                          Request
                          <br />
                          Quote
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

            
            {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-24">
              {[
                { icon: Award, titleKey: "about.excellence", valueKey: "about.excellenceValue" },
                { icon: Shield, titleKey: "about.trust", valueKey: "about.trustValue" },
                { icon: Users, titleKey: "about.partnership", valueKey: "about.partnershipValue" },
                { icon: Globe2, titleKey: "about.global", valueKey: "about.globalValue" }
              ].map((item, index) => (
                <div
                  key={index}
                  className="group relative"
                >
                 
                  <div className="absolute -inset-1 bg-brand-soft rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                  
                  <div className="relative bg-white/[0.02] backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-white/[0.04] group-hover:border-brand-soft transition-all duration-500 h-full flex flex-col items-center text-center">
                    
                    <div className="relative mb-5">
                      <div className="absolute inset-0 bg-brand-soft rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative w-16 h-16 rounded-full bg-elevated border border-brand-soft flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <item.icon className="w-7 h-7 text-brand" />
                      </div>
                    </div>
                    
                   
                    <h4 className="text-lg lg:text-xl font-light text-white mb-2 tracking-wide">
                      {t(item.titleKey)}
                    </h4>
                    <p className="text-sm text-brand-muted font-light tracking-wider uppercase">
                      {t(item.valueKey)}
                    </p>
                  </div>
                </div>
              ))}
            </div> */}

         
            {/* <div className="relative">
              
              <div className="absolute inset-0 bg-brand-soft rounded-3xl blur-2xl" />
              
              <div className="relative bg-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/[0.04] overflow-hidden">
               
                <div className="absolute top-0 left-0 right-0 h-px bg-brand-soft" />
                
                <div className="grid grid-cols-2 lg:grid-cols-4">
                  {[
                    { number: "25+", labelKey: "about.yearsExcellence" },
                    { number: "1000+", labelKey: "about.satisfiedClients" },
                    { number: "50+", labelKey: "about.premiumAircraft" },
                    { number: "24/7", labelKey: "about.conciergeService" }
                  ].map((stat, index) => (
                    <div 
                      key={index} 
                      className={`group text-center py-10 lg:py-14 px-6 cursor-default transition-all duration-300 hover:bg-white/[0.02] ${
                        index < 3 ? "border-r border-white/[0.04]" : ""
                      } ${index < 2 ? "border-b lg:border-b-0 border-white/[0.04]" : ""}`}
                    >
                      <div className="mb-4">
                        <p className="text-5xl lg:text-6xl font-extralight text-transparent gradient-brand bg-clip-text group-hover:scale-110 transition-transform duration-300 inline-block">
                          {stat.number}
                        </p>
                      </div>
                      <p className="text-[10px] lg:text-[11px] uppercase tracking-[0.2em] text-slate-500 font-light leading-relaxed">
                        {t(stat.labelKey)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>
      
      <QuoteFormModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  )
}
