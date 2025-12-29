"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ArrowRight, Globe, ChevronDown, Instagram, Check } from "lucide-react"
import { QuoteFormModal } from "@/components/quote-form-modal"
import { useLanguage } from "@/context/language-context"
import { languages } from "@/lib/translations"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
  DrawerTitle,
} from "@/components/ui/drawer"
 

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)
  // const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  // const [searchQuery, setSearchQuery] = useState("")
  // const [activeSearchIndex, setActiveSearchIndex] = useState(0)
  
  const { language, setLanguage } = useLanguage()
  
  
  // const searchRef = useRef<HTMLDivElement>(null)
  const languageRef = useRef<HTMLDivElement>(null)
  // const searchInputRef = useRef<HTMLInputElement>(null)

  

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
      //   setIsSearchOpen(false)
      // }
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      "section h1, section h2, section h3, section p, [data-reveal]"
    ))
    targets.forEach(el => {
      el.classList.add("reveal")
    })
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            el.classList.add("reveal-visible")
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    )
    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [isDrawerOpen])

  

  return (
    <>
      <nav className="fixed w-full bg-background/80 backdrop-blur z-50 border-b border-white/10">
        <div className="max-w-8xl mx-auto px-6 lg:px-8">
          <div className="flex lg:grid lg:grid-cols-3 justify-between items-center h-20">
            {/* Left side navigation */}
            <div className="flex items-center gap-8 lg:justify-start">
              <Link href="/#hero" className="text-lg font-light text-white tracking-widest lg:hidden hover:text-brand transition font-trajan">
                VIA JET
              </Link>

              <div className="hidden lg:flex gap-6 items-center">

                {/* Language selector - Improved */}
                <div className="relative" ref={languageRef}>
                  <button
                    onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300 uppercase tracking-widest font-light border border-transparent hover:border-white/10"
                  >
                    <Globe className="w-4 h-4 text-brand opacity-70" />
                    <span>{language}</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isLanguageOpen ? "rotate-180" : ""}`} />
                  </button>
                  
                  {/* Language dropdown - Fixed visibility */}
                  {isLanguageOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-elevated backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/50 z-[100] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="p-2">
                        <p className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-brand-muted font-light">
                          Language
                        </p>
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setLanguage(lang.code)
                              setIsLanguageOpen(false)
                            }}
                            className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-sm font-light transition-all duration-200 ${
                              language === lang.code
                                ? "text-brand bg-brand-soft"
                                : "text-white/70 hover:text-white hover:bg-white/5"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-lg">{lang.flag}</span>
                              <div className="flex flex-col">
                                <span className="tracking-wide">{lang.name}</span>
                                <span className="text-[10px] text-white/40 uppercase tracking-widest">{lang.code}</span>
                              </div>
                            </div>
                            {language === lang.code && (
                              <Check className="w-4 h-4 text-brand" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/*
                <div className="relative" ref={searchRef}>
                  <button
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      isSearchOpen
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    }`}
                    aria-label="Search"
                  >
                    <Search className="w-4 h-4" />
                  </button>

                  {isSearchOpen && (
                    <div className="fixed left-1/2 -translate-x-1/2 top-[84px] w-full max-w-[600px] bg-elevated backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/50 z-[100] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="p-4 border-b border-white/5">
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                          <input
                            ref={searchInputRef}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); setActiveSearchIndex(0) }}
                            onKeyDown={(e) => {
                              const q = searchQuery.trim().toLowerCase()
                              const results = q ? allSearchItems.filter(i => i.label.toLowerCase().includes(q)) : []
                              if (e.key === 'ArrowDown') {
                                e.preventDefault()
                                setActiveSearchIndex((prev) => Math.min(prev + 1, Math.max(results.length - 1, 0)))
                              }
                              if (e.key === 'ArrowUp') {
                                e.preventDefault()
                                setActiveSearchIndex((prev) => Math.max(prev - 1, 0))
                              }
                              if (e.key === 'Enter') {
                                const item = results[activeSearchIndex]
                                if (item && item.href) {
                                  router.push(item.href)
                                  setIsSearchOpen(false)
                                }
                              }
                            }}
                            placeholder="Search destinations, services..."
                            className="w-full pl-12 pr-10 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-brand-soft focus:ring-1 focus:ring-brand transition-all text-sm font-light"
                          />
                          {searchQuery && (
                            <button
                              onClick={() => setSearchQuery("")}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="p-4">
                        {searchQuery.trim() ? (
                          (() => {
                            const q = searchQuery.trim().toLowerCase()
                            const results = allSearchItems.filter(i => i.label.toLowerCase().includes(q))
                            if (results.length === 0) {
                              return (
                                <p className="text-white/40 text-sm font-light">No results</p>
                              )
                            }
                            return (
                              <div className="space-y-1">
                                {results.map((item, idx) => (
                                  <Link
                                    key={item.label + idx}
                                    href={item.href}
                                    onClick={() => setIsSearchOpen(false)}
                                    className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-sm font-light transition-all ${idx === activeSearchIndex ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/5'}`}
                                  >
                                    <span className="tracking-wide">{item.label}</span>
                                    <ArrowRight className={`w-4 h-4 ${idx === activeSearchIndex ? 'text-brand' : 'text-white/40 group-hover:text-brand'}`} />
                                  </Link>
                                ))}
                              </div>
                            )
                          })()
                        ) : (
                          <>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-brand-muted font-light mb-3">Popular Searches</p>
                            <div className="space-y-1">
                              {popularSearches.map((item, index) => (
                                item.href ? (
                                  <Link
                                    key={item.label + index}
                                    href={item.href}
                                    onClick={() => setIsSearchOpen(false)}
                                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-left text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all font-light"
                                  >
                                    <span>{item.icon}</span>
                                    {item.label}
                                  </Link>
                                ) : (
                                  <button
                                    key={item.label + index}
                                    onClick={() => setSearchQuery(item.label)}
                                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-left text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all font-light"
                                  >
                                    <span>{item.icon}</span>
                                    {item.label}
                                  </button>
                                )
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      <div className="px-4 py-3 border-t border-white/5 bg-white/[0.02]">
                        <p className="text-[10px] text-white/30 font-light flex items-center gap-2">
                          <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/50">ESC</kbd>
                          to close
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                */}

                
              </div>
            </div>

            {/* Center logo */}
            <div className="hidden lg:flex justify-center">
              <Link href="/#hero" className="text-4xl font-light text-white tracking-[0.3em] hover:text-brand transition cursor-pointer font-trajan">
                VIA JET
              </Link>
            </div>

            {/* Right side navigation */}
            <div className="hidden lg:flex items-center gap-8 lg:justify-end">
              <div className="flex gap-8 items-center">
                
                <Link
                  href="/#locations"
                  className="text-xs text-gray-400 hover:text-white transition uppercase tracking-widest font-light"
                >
                  Offices
                </Link>
                <Link
                  href="/#contact"
                  className="text-xs text-gray-400 hover:text-white transition uppercase tracking-widest font-light"
                >
                  Contact Us
                </Link>

                {/* Drawer Menu Trigger */}
                <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen} direction="top">
                  <DrawerTrigger asChild>
                    <button
                      className="text-white hover:text-brand transition p-1 group"
                      aria-label="Open Menu"
                    >
                      <div className="flex flex-col gap-2">
                        <span className="w-6 h-[1px] bg-white group-hover:bg-brand transition" />
                        <span className="w-6 h-[1px] bg-white group-hover:bg-brand transition" />
                      </div>
                    </button>
                  </DrawerTrigger>
                  <DrawerContent className="bg-background border-none h-screen max-h-screen">
                    {/* Hidden title for accessibility */}
                    <DrawerTitle className="sr-only">Navigation Menu</DrawerTitle>
                    
                    {/* Background Image */}
                    <div className="absolute inset-0 opacity-[0.08]">
                      <Image 
                        src="/img3.avif" 
                        alt="" 
                        fill 
                        className="object-cover"
                        priority
                      />
                    </div>

                    {/* Sophisticated overlay with vignette */}
                    <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
                    <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/60" />
                    <div className="absolute top-20 left-10 w-96 h-96 bg-brand-soft rounded-full blur-3xl opacity-50" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-soft rounded-full blur-3xl opacity-50" />

                    {/* Close button - refined */}
                    <DrawerClose className="absolute right-12 top-12 text-white/70 hover:text-brand transition-all duration-500 z-10 group">
                      <X className="h-6 w-6 stroke-[0.5] group-hover:rotate-90 transition-transform duration-500" />
                    </DrawerClose>

                    {/* Content - Full page luxury layout */}
                    <div className="relative h-full flex flex-col overflow-hidden">
                      <div className="flex-1 flex items-center min-h-0">
                        <div className="max-w-[1600px] mx-auto px-16 xl:px-24 w-full py-12">
                          {/* Top Brand Section */}
                          <div className="mb-16">
                            <h1 className="text-5xl xl:text-6xl font-light text-white tracking-[0.35em] mb-4 opacity-90 font-trajan">
                              VIA JET
                            </h1>
                            <div className="w-24 h-[0.5px] gradient-brand" />
                          </div>

                          {/* Main Navigation Grid */}
                          <div className="grid grid-cols-1 gap-16 xl:gap-20">

                            {/* Company & Contact */}
                            <div className="space-y-12">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {/* Company */}
                                <div>
                                  <div className="mb-8">
                                    <h2 className="text-brand text-sm uppercase tracking-[0.4em] font-light mb-3">
                                      The Company
                                    </h2>
                                    <div className="w-16 h-[0.5px] bg-brand-soft" />
                                  </div>

                                  <nav className="grid grid-cols-1 gap-3">
                                    <Link
                                      href="/#locations"
                                      onClick={() => setIsDrawerOpen(false)}
                                      className="group block rounded-lg border border-white/10 bg-elevated px-4 py-3 hover:border-brand-soft transition"
                                    >
                                      <div className="flex items-center justify-between">
                                        <span className="text-white/85 text-sm uppercase tracking-[0.25em] font-light">Global Offices</span>
                                        <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-brand transition group-hover:translate-x-1" />
                                      </div>
                                    </Link>
                                    <Link
                                      href="/#luxury-links"
                                      onClick={() => setIsDrawerOpen(false)}
                                      className="group block rounded-lg border border-white/10 bg-elevated px-4 py-3 hover:border-brand-soft transition"
                                    >
                                      <div className="flex items-center justify-between">
                                        <span className="text-white/85 text-sm uppercase tracking-[0.25em] font-light">Partnerships</span>
                                        <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-brand transition group-hover:translate-x-1" />
                                      </div>
                                    </Link>
                                  </nav>
                                </div>

                                {/* Contact CTA */}
                                <div>
                                  <div className="mb-8">
                                    <h2 className="text-brand text-sm uppercase tracking-[0.4em] font-light mb-3">
                                      Get In Touch
                                    </h2>
                                    <div className="w-16 h-[0.5px] bg-brand-soft" />
                                  </div>

                                  <div className="space-y-6">
                                    <div className="flex flex-wrap gap-3">
                                      <button
                                        onClick={() => {
                                          setIsDrawerOpen(false)
                                          setIsQuoteModalOpen(true)
                                        }}
                                        className="gradient-brand text-white text-[11px] uppercase tracking-[0.3em] font-light px-6 py-3 rounded-lg shadow-xl hover:scale-[1.02] transition"
                                      >
                                        Request Quote
                                      </button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                      <div className="rounded-lg border border-white/5 bg-white/[0.02] p-4">
                                        <p className="text-[10px] uppercase tracking-[0.3em] text-brand-muted font-light mb-1">Contact Us</p>
                                        <a href="tel:+97143132083" className="text-white/85 text-sm font-light hover:text-brand transition">+971 4 313 2083</a>
                                      </div>
                                      <div className="rounded-lg border border-white/5 bg-white/[0.02] p-4">
                                        <p className="text-[10px] uppercase tracking-[0.3em] text-brand-muted font-light mb-1">Email</p>
                                        <a href="mailto:info@fvj.ae" className="text-white/85 text-sm font-light hover:text-brand transition">info@fvj.ae</a>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                            {/* Bottom Section - Social */}
                            <div className="relative flex-shrink-0 border-t border-white/5 bg-background/50 backdrop-blur-sm">
                              <div className="max-w-[1600px] mx-auto px-8 md:px-12 xl:px-24 py-5">
                                <div className="flex items-center justify-center">
                                  {/* Social Media - Instagram only */}
                                  <a href="https://www.instagram.com/flyviajet" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand hover:text-brand/80 transition-colors">
                                    <Instagram className="w-5 h-5" />
                                    <span className="text-sm uppercase tracking-[0.25em] font-light">Follow Us</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                    </div>
                  </DrawerContent>
                </Drawer>
              </div>
            </div>

            {/* Mobile menu button */}
            <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile menu */}
          {isOpen && (
            <div className="lg:hidden pb-6 space-y-4 border-t border-white/10 pt-6">
              {/*
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-muted" />
                <input
                  type="text"
                  placeholder="Search destinations, services..."
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-brand-soft text-sm font-light"
                  />
              </div>
              {searchQuery.trim() && (
                <div className="space-y-1">
                  {allSearchItems.filter(i => i.label.toLowerCase().includes(searchQuery.trim().toLowerCase())).map((item, idx) => (
                    <Link
                      key={item.label + idx}
                      href={item.href}
                      onClick={() => { setIsOpen(false) }}
                      className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all font-light"
                    >
                      <span className="tracking-wide">{item.label}</span>
                      <ArrowRight className="w-4 h-4 text-white/40" />
                    </Link>
                  ))}
                </div>
              )}
              */}

              {/* Mobile language selector */}
              <div className="space-y-2">
                <span className="text-[10px] text-brand-muted uppercase tracking-[0.2em] font-light">Language</span>
                <div className="grid grid-cols-5 gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`flex flex-col items-center gap-1 py-2 px-2 rounded-lg transition-all ${
                        language === lang.code
                          ? "bg-brand-soft border border-brand-soft"
                          : "bg-white/5 border border-white/5 hover:bg-white/10"
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span className={`text-[10px] uppercase tracking-wider ${
                        language === lang.code ? "text-brand" : "text-white/50"
                      }`}>{lang.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              
              <Link
                href="/#locations"
                onClick={() => setIsOpen(false)}
                className="block text-xs text-gray-400 hover:text-white transition uppercase tracking-widest font-light"
              >
                Offices
              </Link>
              <Link
                href="/#contact"
                onClick={() => setIsOpen(false)}
                className="block text-xs text-gray-400 hover:text-white transition uppercase tracking-widest font-light"
              >
                Contact Us
              </Link>
              <button
                onClick={() => {
                  setIsQuoteModalOpen(true)
                  setIsOpen(false)
                }}
                className="w-full px-4 py-3 gradient-brand text-white text-xs uppercase tracking-widest font-light rounded-lg transition-all"
              >
                Request Quote
              </button>
            </div>
          )}
        </div>
      </nav>

      <QuoteFormModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </>
  )
}
