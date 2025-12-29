"use client"

import Link from "next/link"
import { ButtonAnimatedCircles } from "@/components/button-animated-circles"
import { Instagram } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-background text-gray-400 overflow-hidden">
      {/* Sophisticated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklch,var(--brand),transparent_97%),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-brand-soft" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Main Content */}
        <div className="py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-16 mb-20">
            {/* Left section - CTA */}
            <div className="lg:col-span-5">
              <div className="mb-12">
                <h3 className="text-3xl md:text-4xl font-extralight text-white mb-6 leading-tight tracking-tight">
                  We will be delighted to assist
                  <br />
                  <span className="gradient-brand bg-clip-text text-transparent font-light">you with any charter flight requests</span>
                </h3>
                
              </div>

              {/* Animated Button */}
              <div className="mb-12">
                <button 
                  onClick={scrollToTop}
                  className="relative flex flex-col items-center justify-center w-36 h-36 transition group cursor-pointer"
                >
                  <ButtonAnimatedCircles />
                  <span className="relative z-10 text-[11px] font-light text-white/90 group-hover:text-white group-hover:scale-110 uppercase tracking-[0.25em] text-center leading-tight transition-all duration-300">
                    Back
                    <br />
                    To
                    <br />
                    Top
                  </span>
                </button>
              </div>

              {/* Social Media - Instagram */}
              <a
                href="https://www.instagram.com/flyviajet"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-white/50 hover:text-brand transition-all duration-500"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-brand/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Instagram className="relative w-5 h-5" />
                </div>
                <span className="text-[11px] font-light uppercase tracking-[0.3em]">@flyviajet</span>
              </a>
            </div>

            {/* Right section - Navigation */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
              {/* Luxury Links */}
              <div>
                <div className="mb-6">
                  <h4 className="text-xs font-medium text-brand uppercase tracking-[0.25em] mb-3">PARTNERSHIPS</h4>
                  <div className="h-px w-12 bg-brand-soft"></div>
                </div>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="/#luxury-links" className="text-slate-400 hover:text-brand transition-colors font-light uppercase tracking-[0.2em]">
                      EXPLORE PARTNERSHIPS
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <div className="mb-6">
                  <h4 className="text-xs font-medium text-brand uppercase tracking-[0.25em] mb-3">COMPANY</h4>
                  <div className="h-px w-12 bg-brand-soft"></div>
                </div>
                <ul className="space-y-3 text-sm">
                  {[
                    "About Us",
                    "Offices",
                    "Contact Us",
                  ].map((item, index) => (
                    <li key={index}>
                      <Link
                        href={
                          item === "About Us"
                            ? "/#about"
                            : item === "Offices"
                            ? "/#locations"
                            : "/#contact"
                        }
                        className="text-slate-400 hover:text-brand transition-colors font-light uppercase tracking-[0.2em]"
                      >
                        {item.toUpperCase()}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="border-t border-white/5 pt-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500 font-light">
              <p className="text-center md:text-left">
                ©. ViaJet. All Rights Reserved. (LIC. 980399)
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                {[
                  { label: "Terms of Use", href: "/legal/terms" },
                  { label: "Legal Notice", href: "/legal/notice" },
                ].map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="hover:text-brand transition-colors relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand group-hover:w-full transition-all duration-300"></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
