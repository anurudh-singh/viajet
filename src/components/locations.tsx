"use client"

import { useState } from "react"
import Image from "next/image"
import { QuoteFormModal } from "@/components/quote-form-modal"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Locations() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  const [selectedOffice, setSelectedOffice] = useState(0)

  const allOfficeNames = [
    "DUBAI", "NEW YORK", "LONDON"
  ]

  const offices = [
    {
      name: "DUBAI",
      address: "4134, Level 41, Jumeirah Emirates Towers, Sheikh Zayed Road, Dubai, United Arab Emirates",
      phone: "+971 4 313 2083",
      email: "info@fvj.ae",
      hours: "Monday - Friday: 09:00 hrs to 18:00 hrs",
    },
    {
      name: "NEW YORK",
      address: "One World Trade Centre, 85th Floor, Lower Manhattan, New York 10007, United States of America",
      phone: "+971 4 313 2083",
      email: "info@fvj.ae",
      hours: "Monday - Friday: 09:00 hrs to 18:00 hrs",
    },
    {
      name: "LONDON",
      address: "One Mayfair Place, London W1J 8AJ, United Kingdom",
      phone: "+971 4 313 2083",
      email: "info@fvj.ae",
      hours: "Monday - Friday: 09:00 hrs to 18:00 hrs",
    },
  ]

  return (
    <>
      <section id="locations" className="relative py-20 lg:py-32 bg-background text-white overflow-hidden">
        {/* Background plane image - centered and larger */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <Image src="/img2.avif" alt="" fill className="object-cover" />
        </div>

        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background/80"></div>
        
        {/* Top decorative line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-white tracking-[0.3em] mb-8 font-trajan">
              OFFICES
            </h2>
            <div className="flex justify-center mb-12">
              <div className="w-32 h-px bg-white/30"></div>
            </div>
          </div>

          {/* Clickable office locations list */}
          <div className="text-center mb-20">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              {allOfficeNames.map((officeName, index) => (
                <button
                  key={officeName}
                  onClick={() => setSelectedOffice(index)}
                  className={`text-sm font-light uppercase tracking-[0.2em] transition-colors duration-300 ${
                    selectedOffice === index
                      ? "text-brand"
                      : "text-white/50 hover:text-brand"
                  }`}
                >
                  {officeName}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Office Details */}
          {offices[selectedOffice] && (
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 md:gap-12">
                {/* Left: Office Details */}
                <div className="flex-1">
                  <h3 className="text-2xl font-light text-brand uppercase tracking-[0.25em] mb-10">
                    {offices[selectedOffice].name}
                  </h3>

                  <div className="space-y-6">
                   

                    {/* Address */}
                    <div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-brand mt-1 flex-shrink-0" />
                        <p className="text-base text-white font-light leading-relaxed">
                          {offices[selectedOffice].address}
                        </p>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4 pt-4">
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-brand" />
                        <div className="space-y-1">
                          <a
                            href={`tel:${offices[selectedOffice].phone}`}
                            className="block text-base text-white hover:text-brand transition-colors font-light"
                          >
                            Tel: {offices[selectedOffice].phone}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-brand" />
                        <a
                          href={`mailto:${offices[selectedOffice].email}`}
                          className="block text-base text-white hover:text-brand transition-colors font-light break-all"
                        >
                          {offices[selectedOffice].email}
                        </a>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="w-4 h-4 text-brand mt-1 flex-shrink-0" />
                        <p className="text-base text-slate-300 font-light">
                          {offices[selectedOffice].hours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                
              </div>
            </div>
          )}

          
        </div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </section>
      <QuoteFormModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  )
}
