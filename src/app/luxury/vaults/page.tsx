import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ScrollIndicator } from "@/components/scroll-indicator"
import Link from "next/link"

export default function Page() {
  return (
    <>
      <Navigation />
      <section className="relative h-[70vh] min-h-[540px] bg-black overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover opacity-80" src="/vaults.mp4" autoPlay muted loop playsInline />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-background" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:80px_80px]" />
        </div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-end pb-12">
          <div>
            <div className="h-1 w-32 bg-brand-soft mb-6" />
            <h1 className="text-4xl md:text-5xl font-light text-white tracking-[0.3em] font-trajan">VAULTS</h1>
            <p className="text-white/70 text-lg font-light leading-relaxed mt-4 max-w-xl">Secure storage and private collections.</p>
          </div>
        </div>
      </section>
      <main className="bg-background">
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-10 bg-brand-soft" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-muted font-light">Secure Custody</span>
              <div className="h-px w-10 bg-brand-soft" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-white tracking-wide font-trajan mt-5">Preservation & Provenance</h2>
            <p className="text-white/60 text-lg font-light leading-relaxed mt-4 max-w-2xl mx-auto">Private vaulting for watches, jewellery, art, and rare objets d’art.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Watch Vaults", "Jewellery Vaults", "Art Storage", "Wine Cellars", "Document Custody", "Global Logistics"].map((title) => (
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
