"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { QuoteFormModal } from "@/components/quote-form-modal"
import { ServiceCardCircles } from "@/components/service-card-circles"
import { ArrowRight } from "lucide-react"

export function Services() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)

  const services = [
    {
      title: "AIRCRAFT MANAGEMENT",
      image: "/private-jet-interior.png",
    },
    {
      title: "CHARTER & BROKERAGE",
      image: "/aircraft-front-view.jpg",
    },
    {
      title: "AIRCRAFT SALES & ACQUISITIONS",
      image: "/luxury-jet-cockpit.jpg",
    },
    {
      title: "DESIGN & COMPLETION MANAGEMENT",
      image: "/jet-interior-design.jpg",
    },
  ]

  return (
    <>
      <section id="services" className="relative min-h-screen py-20 bg-background text-white overflow-hidden flex flex-col items-center pt-32">
        {/* Heading above diamonds */}
        <div className="text-center mb-12 md:mb-24 z-30">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-widest font-trajan">
            NOTHING COMPARES TO
            <br />
            <span className="text-brand">LUXURY ...</span>
          </h2>
        </div>

        {/* MOBILE LAYOUT */}
        <div className="relative w-full flex md:hidden items-center justify-center px-4 py-8">
          {/* Circular border */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[280px] h-[520px] rounded-full border border-white/20"></div>
          </div>

          {/* Diamond arrangement in vertical circular pattern */}
          <div className="relative w-full max-w-[340px] h-[580px] flex items-center justify-center">
            {/* Top diamond - Aircraft Management */}
            <div className="absolute top-[80px] left-[58%] -translate-x-1/2 z-10">
              <div className="relative w-[140px] h-[140px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden">
                  <Image
                    src={services[0].image || "/placeholder.svg"}
                    alt={services[0].title}
                    width={210}
                    height={210}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-[10px] font-light text-white uppercase tracking-wider text-center leading-tight px-3 mb-3">
                    {services[0].title}
                  </h3>
                  <Link href="/management" className="w-9 h-9 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Left diamond - Design & Completion Management */}
            <div className="absolute top-[200px] left-[20px] z-10">
              <div className="relative w-[140px] h-[140px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden ">
                  <Image
                    src={services[3].image || "/placeholder.svg"}
                    alt={services[3].title}
                    width={210}
                    height={210}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-[10px] font-light text-white uppercase tracking-wider text-center leading-tight px-3 mb-3">
                    {services[3].title}
                  </h3>
                  <Link href="/design" className="w-9 h-9 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right diamond - Charter & Brokerage */}
            <div className="absolute top-[250px] right-[20px] z-10">
              <div className="relative w-[140px] h-[140px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden">
                  <Image
                    src={services[1].image || "/placeholder.svg"}
                    alt={services[1].title}
                    width={210}
                    height={210}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-[10px] font-light text-white uppercase tracking-wider text-center leading-tight px-3 mb-3">
                    {services[1].title}
                  </h3>
                  <Link href="/charter" className="w-9 h-9 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom diamond - Aircraft Sales & Acquisitions */}
            <div className="absolute bottom-[80px] left-[42%] -translate-x-1/2 z-10">
              <div className="relative w-[140px] h-[140px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden">
                  <Image
                    src={services[2].image || "/placeholder.svg"}
                    alt={services[2].title}
                    width={210}
                    height={210}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-[10px] font-light text-white uppercase tracking-wider text-center leading-tight px-3 mb-3">
                    {services[2].title}
                  </h3>
                  <Link href="/sales" className="w-9 h-9 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP LAYOUT */}
        <div className="relative w-full hidden md:flex items-center justify-center">
          {/* Single animated circles in background */}
          <div className="absolute inset-0 flex items-center justify-center -mt-40">
            <div className="relative w-[800px] h-[800px]">
              <ServiceCardCircles />
            </div>
          </div>

          {/* Diamond arrangement - form one large diamond shape with spacing */}
          <div className="relative w-[800px] h-[800px] ml-20">
            {/* Top diamond - Aircraft Management */}
            <div className="absolute top-[10px] left-1/2 right-[160px] -translate-x-1/2 z-10">
              <div className="relative w-[280px] h-[280px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden">
                  <Image
                    src={services[0].image || "/placeholder.svg"}
                    alt={services[0].title}
                    width={420}
                    height={420}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-base font-light text-white uppercase tracking-widest text-center leading-relaxed px-8 mb-6">
                    {services[0].title}
                  </h3>
                  <Link href="/management" className="w-14 h-14 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right diamond - Charter & Brokerage */}
            <div className="absolute top-[56%] -translate-y-[90%] right-[89px] z-10">
              <div className="relative w-[230px] h-[230px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden">
                  <Image
                    src={services[1].image || "/placeholder.svg"}
                    alt={services[1].title}
                    width={345}
                    height={345}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-base font-light text-white uppercase tracking-widest text-center leading-relaxed px-8 mb-6">
                    {services[1].title}
                  </h3>
                  <Link href="/charter" className="w-14 h-14 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom diamond - Aircraft Sales & Acquisitions */}
            <div className="absolute bottom-[230px] left-[38%] -translate-x-1/2 z-10">
              <div className="relative w-[260px] h-[260px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden">
                  <Image
                    src={services[2].image || "/placeholder.svg"}
                    alt={services[2].title}
                    width={390}
                    height={390}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-base font-light text-white uppercase tracking-widest text-center leading-relaxed px-8 mb-6">
                    {services[2].title}
                  </h3>
                  <Link href="/sales" className="w-14 h-14 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Left diamond - Design & Completion Management */}
            <div className="absolute top-[30%] -translate-y-1/2 left-[-25px] z-10">
              <div className="relative w-[260px] h-[260px] group cursor-pointer">
                <div className="absolute inset-0 transform rotate-45 overflow-hidden">
                  <Image
                    src={services[3].image || "/placeholder.svg"}
                    alt={services[3].title}
                    width={390}
                    height={390}
                    className="w-full h-full object-cover transform -rotate-45 scale-150 group-hover:scale-[155%] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h3 className="text-base font-light text-white uppercase tracking-widest text-center leading-relaxed px-8 mb-6">
                    {services[3].title}
                  </h3>
                  <Link href="/design" className="w-14 h-14 rounded-full border border-white/40 group-hover:border-white transition flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <QuoteFormModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  )
}
