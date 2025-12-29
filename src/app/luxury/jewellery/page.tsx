import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ScrollIndicator } from "@/components/scroll-indicator"
import Link from "next/link"

export default function Page() {
  return (
    <>
      <Navigation />
      <section className="relative h-[70vh] min-h-[540px] bg-black overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover opacity-80" src="/collective.mp4" autoPlay muted loop playsInline />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-background" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[420px] h-[420px] rotate-45 border border-white/10 rounded-[2rem] blur-[0.5px]" />
          <div className="absolute w-[520px] h-[520px] rotate-45 border border-brand-soft/40 rounded-[2.2rem] opacity-40" />
        </div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-end pb-12">
          <div>
            <div className="h-px w-24 bg-brand-soft mb-6" />
            <h1 className="text-4xl md:text-5xl font-light text-white tracking-[0.3em] font-trajan">JEWELLERY</h1>
            <p className="text-white/70 text-lg font-light leading-relaxed mt-4 max-w-xl">Exceptional pieces from heritage houses and contemporary artists.</p>
          </div>
        </div>
      </section>
      <main className="bg-background">
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-10 bg-brand-soft" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-muted font-light">High Jewellery</span>
              <div className="h-px w-10 bg-brand-soft" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-white tracking-wide font-trajan mt-5">Crafted to Captivate</h2>
            <p className="text-white/60 text-lg font-light leading-relaxed mt-4 max-w-2xl mx-auto">One-of-a-kind creations and signature collections, set with rare stones and elevated design.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["High Jewellery", "Signature Collections", "Bespoke Atelier", "Rare Stones", "Modern Sculptural", "Heritage Icons"].map((title) => (
              <div key={title} className="group relative rounded-2xl border border-white/10 bg-elevated overflow-hidden">
                <div className="relative h-20">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5" />
                  <div className="absolute top-3 left-3 w-2 h-2 bg-brand/80 rotate-45 group-hover:bg-brand group-hover:shadow-[0_0_8px_rgba(218,165,32,0.6)] transition-all duration-300" />
                </div>
                <div className="relative p-6">
                  <h3 className="text-white/95 text-lg font-light uppercase tracking-[0.25em] font-trajan">{title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/#contact" className="inline-flex items-center gap-3 px-6 py-3 rounded-lg gradient-brand text-white text-[11px] uppercase tracking-[0.3em] font-light shadow-xl hover:scale-[1.02] transition">Contact Us</Link>
          </div>
        </section>
      </main>
      <ScrollIndicator />
      <Footer />
    </>
  )
}
