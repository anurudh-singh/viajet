"use client"

import { useState } from "react"
import Image from "next/image"
import { QuoteFormModal } from "@/components/quote-form-modal"
import { Plane } from "lucide-react"

export function Fleet() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("ALL")
  const [hoveredPlane, setHoveredPlane] = useState<string | null>(null)

  const categories = [
    { id: "ALL", name: "ALL" },
    { id: "LIGHT JET", name: "LIGHT JET" },
    { id: "MID SIZE JET", name: "MID SIZE JET" },
    { id: "LARGE SIZE JET", name: "LARGE SIZE JET" },
    { id: "LONG RANGE JET", name: "LONG RANGE JET" },
    { id: "VIP AIRLINER", name: "VIP AIRLINER" },
  ]

  const aircraft = [
    {
      id: "phenom-300",
      name: "EMBRAER PHENOM 300",
      passengers: 7,
      range: 2010,
      image: "/phenom-300.webp",
      category: "LIGHT JET",
      manufacturer: "EMBRAER",
      floorPlan: "/EmbraerPlan.png",
      speed: 839,
      altitude: 45000,
      description: "The Phenom 300 combines exceptional performance with luxurious comfort, making it the perfect choice for regional and transcontinental flights."
    },
    {
      id: "citation-latitude",
      name: "CESSNA CITATION LATITUDE",
      passengers: 7,
      range: 2700,
      image: "/Latitude.png",
      category: "MID SIZE JET",
      manufacturer: "CESSNA",
      floorPlan: "/Latitude_Floorplan.png",
      speed: 850,
      altitude: 45000,
      description: "Experience unmatched comfort and efficiency with the Citation Latitude's spacious cabin and advanced technology."
    },
    {
      id: "challenger-350",
      name: "BOMBARDIER CHALLENGER 350",
      passengers: 9,
      range: 3200,
      image: "/Challenger.png",
      category: "MID SIZE JET",
      manufacturer: "BOMBARDIER",
      floorPlan: "/Challenger_plan.png",
      speed: 870,
      altitude: 45000,
      description: "The Challenger 350 sets the standard for midsize business jets with its exceptional range and premium cabin experience."
    },
    {
      id: "gulfstream-g650",
      name: "GULFSTREAM G650",
      passengers: 12,
      range: 7000,
      image: "/G650.png",
      category: "LONG RANGE JET",
      manufacturer: "GULFSTREAM",
      floorPlan: "/G650Plan.png",
      speed: 956,
      altitude: 51000,
      description: "The pinnacle of private aviation, the G650 offers unrivaled range, speed, and luxury for global travel."
    },
    {
      id: "global-6000",
      name: "BOMBARDIER GLOBAL 6000",
      passengers: 14,
      range: 6000,
      image: "/6000.png",
      category: "LARGE SIZE JET",
      manufacturer: "BOMBARDIER",
      floorPlan: "/6000floor.png",
      speed: 907,
      altitude: 51000,
      description: "Spacious cabin, intercontinental capability, and refined comfort for large party travel."
    },
    {
      id: "Airbus A340",
      name: "Airbus A340",
      passengers: 267,
      range: "12,700 km",
      image: "/airbusA340.png",
      category: "VIP AIRLINER",
      manufacturer: "Airbus",
      floorPlan: "/a340floorplan.png",
      speed: "Mach 0.86",
      altitude: "41,000 ft",
      description: "With a service range of 7,400 nautical miles, the Airbus A340-300 is tailored to meet the needs of the long-range market, offering direct point-to-point services. As a result of its four engines, the A340-300 is ideal for quick start-up of long-haul operations with good 'hot and high' capability at airports that would be off-limits to other aircraft."
    },
    {
      id: "airbus-acj319",
      name: "AIRBUS ACJ319",
      passengers: 19,
      range: 6000,
      image: "/ac.png",
      category: "VIP AIRLINER",
      manufacturer: "AIRBUS",
      floorPlan: "/acfloor.png",
      speed: 850,
      altitude: 41000,
      description: "VIP airliner with lounge zones, private suites, and bespoke amenities for heads of state and UHNW travel."
    },
  ]

  const filteredAircraft = aircraft.filter((plane) => {
    return selectedCategory === "ALL" || plane.category === selectedCategory
  })

  return (
    <>
      <section id="fleet" className="py-20 lg:py-28 bg-background relative overflow-hidden">
        {/* Ambient Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-brand-soft rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-soft rounded-full blur-3xl" />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          {/* Elegant Header */}
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-brand-soft" />
              <span className="text-[9px] uppercase tracking-[0.35em] text-brand-muted font-light">
                Curated Collection
              </span>
              <div className="h-px w-8 bg-brand-soft" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-light text-white/95 mb-4 font-trajan tracking-wide">
              OUR CHARTER FLEET
            </h2>
            
            <p className="text-white/40 text-sm font-light max-w-xl mx-auto leading-relaxed">
              Each aircraft in our collection represents the pinnacle of aviation excellence
            </p>
          </div>

          {/* Refined Category Filter */}
          <div className="mb-16">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative px-5 py-2.5 text-[9px] uppercase tracking-[0.25em] font-light transition-all duration-500 overflow-hidden group ${
                    selectedCategory === category.id
                      ? "text-white"
                      : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {/* Background Effect */}
                  <div className={`absolute inset-0 transition-all duration-500 ${
                    selectedCategory === category.id 
                      ? "bg-brand-soft"
                      : "bg-white/5 group-hover:bg-white/10"
                  }`} style={{ clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)" }} />
                  
                  {/* Bottom Border */}
                  <div className={`absolute bottom-0 left-0 right-0 h-px transition-all duration-500 ${
                    selectedCategory === category.id 
                      ? "bg-brand-soft"
                      : "bg-white/10"
                  }`} />
                  
                  <span className="relative z-10">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Aircraft Showcase - Flowing Layout */}
          <div className="space-y-20">
            {filteredAircraft.map((plane, index) => (
              <article
                key={plane.id}
                className="group relative"
                itemScope
                itemType="https://schema.org/Product"
                onMouseEnter={() => setHoveredPlane(plane.id)}
                onMouseLeave={() => setHoveredPlane(null)}
              >
                {/* Alternating Layout */}
                <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} gap-8 lg:gap-12 items-center`}>
                  
                  {/* Aircraft Visual Side - 55% width */}
                  <div className="w-full lg:w-[55%] relative">
                    {/* Decorative Corner */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 border-l border-t border-brand-soft" />
                    
                    {/* Main Image Container */}
                    <div className="relative">
                      {/* Diagonal Accent Line */}
                      <div 
                        className={`absolute transition-all duration-700 ${
                          hoveredPlane === plane.id ? 'opacity-100' : 'opacity-0'
                        } ${index % 2 === 0 ? '-right-8 top-0' : '-left-8 top-0'}`}
                        style={{
                          width: '2px',
                          height: '140%',
                          background: 'linear-gradient(to bottom, transparent, color-mix(in oklch, var(--brand), transparent 70%), transparent)',
                          transform: index % 2 === 0 ? 'rotate(15deg)' : 'rotate(-15deg)'
                        }}
                      />
                      
                      {/* Aircraft Image */}
                      <div className="relative h-72 lg:h-96 bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-sm overflow-hidden">
                        {/* Subtle mesh pattern */}
                        <div className="absolute inset-0" style={{
                          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)',
                          backgroundSize: '24px 24px'
                        }} />
                        
                        <Image
                          src={plane.image}
                          alt={`${plane.name} Private Jet`}
                          fill
                          className="object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                          itemProp="image"
                        />
                        
                        {/* Glow effect on hover */}
                        <div className={`absolute inset-0 transition-opacity duration-700 ${
                          hoveredPlane === plane.id ? 'opacity-100' : 'opacity-0'
                        }`} style={{
                          background: 'radial-gradient(circle at center, color-mix(in oklch, var(--brand), transparent 97%), transparent 70%)'
                        }} />
                      </div>

                     
                    </div>
                  </div>

                  {/* Info Side - 45% width */}
                  <div className="w-full lg:w-[45%] space-y-6">
                    {/* Category Badge */}
                    <div className="flex items-center gap-3">
                      <Plane className="w-3 h-3 text-brand-muted" />
                      <span className="text-[8px] uppercase tracking-[0.3em] text-brand-muted font-light">
                        {plane.category}
                      </span>
                    </div>

                    {/* Aircraft Name */}
                    <div>
                      <h3 
                        className="text-2xl lg:text-3xl font-light text-white/95 uppercase tracking-wide mb-2 group-hover:text-brand transition-colors duration-500 font-trajan"
                        itemProp="name"
                      >
                        {plane.name}
                      </h3>
                      <div className="h-px w-16 bg-brand-soft" />
                    </div>

                    {/* Description */}
                    <p className="text-white/50 text-sm font-light leading-relaxed" itemProp="description">
                      {plane.description}
                    </p>

                    {/* Specs - Horizontal Pills */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      <div className="group/spec relative overflow-hidden">
                        <div className="px-4 py-2 bg-white/[0.02] backdrop-blur-sm border border-white/5 group-hover/spec:border-brand-soft transition-all duration-300">
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-light text-brand">{plane.passengers}</span>
                            <span className="text-[8px] uppercase tracking-wider text-white/30 font-light">Seats</span>
                          </div>
                        </div>
                      </div>

                      <div className="group/spec relative overflow-hidden">
                        <div className="px-4 py-2 bg-white/[0.02] backdrop-blur-sm border border-white/5 group-hover/spec:border-brand-soft transition-all duration-300">
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-light text-brand">{plane.range}</span>
                            <span className="text-[8px] uppercase tracking-wider text-white/30 font-light">nm</span>
                          </div>
                        </div>
                      </div>

                      <div className="group/spec relative overflow-hidden">
                        <div className="px-4 py-2 bg-white/[0.02] backdrop-blur-sm border border-white/5 group-hover/spec:border-brand-soft transition-all duration-300">
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-light text-brand">{plane.speed}</span>
                            <span className="text-[8px] uppercase tracking-wider text-white/30 font-light">km/h</span>
                          </div>
                        </div>
                      </div>

                      <div className="group/spec relative overflow-hidden">
                        <div className="px-4 py-2 bg-white/[0.02] backdrop-blur-sm border border-white/5 group-hover/spec:border-brand-soft transition-all duration-300">
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-light text-brand">{plane.altitude.toLocaleString()}</span>
                            <span className="text-[8px] uppercase tracking-wider text-white/30 font-light">ft</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floor Plan Preview - Compact */}
                    <div className="pt-2">
                      <p className="text-[8px] uppercase tracking-[0.3em] text-brand-muted font-light mb-2">
                        Floor Plan
                      </p>
                      <div className="relative h-20 bg-white/[0.01] border border-white/5 group-hover:border-white/10 transition-all duration-300">
                        <Image
                          src={plane.floorPlan}
                          alt="Floor Plan"
                          fill
                          className="object-contain p-2 opacity-60 group-hover:opacity-80 transition-opacity"
                        />
                      </div>
                    </div>

                    {/* Action */}
                    <div className="pt-4">
                      <button
                        onClick={() => setIsQuoteOpen(true)}
 className="group/btn w-full relative overflow-hidden px-6 py-4 flex items-center justify-center bg-white/[0.03] backdrop-blur-sm border border-white/10 transition-all duration-300 cursor-pointer hover:border-brand-soft hover:bg-white/[0.06] hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft/60"                      >
                        <span className="text-[10px] uppercase tracking-[0.25em] text-brand font-light leading-none">
                          Quote
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                {index < filteredAircraft.length - 1 && (
                  <div className="mt-20 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                )}
              </article>
            ))}
          </div>

          {/* Empty State */}
          {filteredAircraft.length === 0 && (
            <div className="text-center py-32">
              <div className="w-20 h-20 mx-auto mb-6 relative">
                <div className="absolute inset-0 border border-white/10" style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Plane className="w-8 h-8 text-white/20" />
                </div>
              </div>
              <h3 className="text-xl font-light text-white/50 mb-3 font-trajan">No Aircraft Available</h3>
              <p className="text-white/30 text-sm font-light">Please adjust your filters</p>
            </div>
          )}
        </div>
      </section>

      <QuoteFormModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  )
}
