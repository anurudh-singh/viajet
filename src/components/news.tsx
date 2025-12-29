"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function News() {
  const articles = [
    {
      date: "21 NOVEMBER 2025",
      title: "EXECUTIVE CONTROLLER",
      category: "",
      image: "/magazine-cover.png",
    },
    {
      date: "15 NOVEMBER 2025",
      title: "",
      category: "HIGHCLASS MAGAZINE",
      image: "/aviation-magazine.jpg",
    },
    {
      date: "1 NOVEMBER 2025",
      title: "AVBUYER",
      category: "",
      image: "/highclass-magazine.jpg",
    },
    {
      date: "1 OCTOBER 2025",
      title: "",
      category: "HIGHCLASS MAGAZINE",
      image: "/magazine-cover.png",
    },
  ]

  return (
    <section className="py-20 lg:py-32 bg-background text-white relative overflow-hidden">
      {/* Atmospheric cloud background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background opacity-60"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(100,100,120,0.15),transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <div className="flex-1 flex justify-center">
            <div className="text-center">
              <h2 className="text-5xl md:text-6xl font-light text-white tracking-[0.35em] mb-6 font-trajan">
                NEWS
              </h2>
              <div className="flex justify-center">
                <div className="w-32 h-px bg-white/30"></div>
              </div>
            </div>
          </div>
          
          {/* All News Button - Positioned absolutely */}
          <button className="absolute right-4 lg:right-8 top-0 group flex items-center gap-1.5 lg:gap-3 px-2 lg:px-5 py-1.5 lg:py-2.5 rounded-full border border-white/20 hover:border-white/40 transition-all duration-300">
            <span className="text-[9px] lg:text-[11px] uppercase tracking-[0.1em] lg:tracking-[0.2em] text-white font-light">
              ALL NEWS
            </span>
            <div className="w-5 h-5 lg:w-8 lg:h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white/50 transition-all">
              <ArrowRight className="w-2.5 h-2.5 lg:w-3.5 lg:h-3.5 text-white/70 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </div>
          </button>
        </div>

        {/* Magazine Grid - All 4 visible at once */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {articles.map((article, index) => (
              <div
                key={index}
                className="group relative flex flex-col"
              >
                {/* Magazine Cover */}
                <div className="relative overflow-hidden shadow-2xl mb-6 transform hover:scale-105 transition-all duration-500 cursor-pointer">
                  <Image 
                    src={article.image || "/placeholder.svg"} 
                    alt={article.title || article.category}
                    width={400}
                    height={380}
                    className="w-full h-[380px] object-cover"
                  />
                  
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Magazine Info - Below the image */}
                <div className="space-y-2">
                  <p className="text-[10px] text-brand font-light uppercase tracking-[0.2em]">
                    {article.date}
                  </p>
                  {article.title && (
                    <h3 className="text-sm font-light text-white uppercase tracking-[0.15em] leading-tight">
                      {article.title}
                    </h3>
                  )}
                  {article.category && (
                    <p className="text-xs text-white font-light uppercase tracking-[0.15em]">
                      {article.category}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right navigation arrow overlay */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block">
            <button className="w-14 h-14 rounded-full border-2 border-white/20 hover:border-white/40 flex items-center justify-center transition-all duration-300 bg-slate-900/50 backdrop-blur-sm hover:bg-slate-900/70">
              <ArrowRight className="w-5 h-5 text-white/70 hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

