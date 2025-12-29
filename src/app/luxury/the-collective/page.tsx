import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ScrollIndicator } from "@/components/scroll-indicator"
import Link from "next/link"

const items = [
  { label: "JEWELLERY", href: "/luxury/jewellery" },
  { label: "COSMETICS", href: "/luxury/makeup" },
  { label: "EYEWEAR", href: "/luxury/eyewear" },
  { label: "BAGS", href: "/luxury/bags" },
  { label: "SHOES", href: "/luxury/shoes" },
  { label: "WATCHES", href: "/luxury/watches" },
]

export default function Page() {
  return (
    <>
      <Navigation />
      <section className="relative h-[70vh] min-h-[540px] bg-black overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover opacity-80" src="/collective.mp4" autoPlay muted loop playsInline />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-background" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-white/10" />
          <div className="absolute left-[20%] top-[25%] w-40 h-40 border border-white/10" />
          <div className="absolute right-[18%] bottom-[22%] w-48 h-32 border border-white/10" />
        </div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-end pb-12">
          <div>
            <div className="h-px w-24 bg-brand-soft mb-6" />
            <h1 className="text-4xl md:text-5xl font-light text-white tracking-[0.3em] font-trajan">THE COLLECTIVE</h1>
            <p className="text-white/70 text-lg font-light leading-relaxed mt-4 max-w-xl">A refined curation of personal luxury essentials.</p>
          </div>
        </div>
      </section>
      <main className="bg-background">
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-10 bg-brand-soft" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-muted font-light">Curated Selection</span>
              <div className="h-px w-10 bg-brand-soft" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-white tracking-wide font-trajan mt-5">Signature Pieces</h2>
            <p className="text-white/60 text-lg font-light leading-relaxed mt-4 max-w-2xl mx-auto">Discover categories tailored to impeccable taste.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <Link key={item.label} href={item.href} className="group relative rounded-2xl border border-white/10 bg-elevated overflow-hidden">
                <div className="relative h-20">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5" />
                  <div className="absolute top-3 left-3 w-2 h-2 bg-brand/80 rotate-45 group-hover:bg-brand group-hover:shadow-[0_0_8px_rgba(218,165,32,0.6)] transition-all duration-300" />
                </div>
                <div className="relative p-6">
                  <h3 className="text-white/95 text-lg font-light uppercase tracking-[0.25em] font-trajan">{item.label}</h3>
                </div>
              </Link>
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
