import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Navigation />
      <main className="bg-background pt-20">
        <section className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="text-2xl md:text-3xl font-light text-white/95 font-trajan tracking-wide mb-6">Legal Notice</h1>
          <div className="space-y-5 text-white/70 text-sm font-light leading-relaxed">
            <p>This Platform is the digital gateway to VIA JET&apos;s private aviation ecosystem. Accessing it is deemed an acknowledgment that you operate within a regulated, IP-protected environment created specifically for high-value aviation communications.</p>
            <p className="text-white/90 font-medium">If you do not accept these Terms without modification, do not use this Platform.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">1. Nature of the Platform</h2>
            <p>This website and its associated interfaces (&ldquo;Platform&rdquo;) are proprietary environments designed exclusively for:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Private jet charter inquiries</li>
              <li>Aircraft acquisition consulting</li>
              <li>Fleet showcase and experiential content</li>
              <li>Aviation-grade engagement with verified users</li>
            </ul>
            <p>The Platform is not a marketplace, brokerage hub, public directory, or open-source aviation resource.</p>
            <p className="text-white/90">Access is a privilege, not a right.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">2. Grant of Access</h2>
            <p>VIA JET grants a non-exclusive, revocable viewing permission, strictly for personal, informational purposes.</p>
            <p>You are not permitted to:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Download or store aircraft imagery, cabin layouts, technical specifications, or performance data;</li>
              <li>Replicate, scrape, mirror, resell, or commercially exploit any content;</li>
              <li>Use bots, automation software, crawlers, scrapers, or AI-extraction tools;</li>
              <li>Embed, frame, deep-link, or re-publish VIA JET materials on external sites;</li>
              <li>Use VIA JET content for aviation brokerage, charter pricing comparisons, competitor research, or market tracking.</li>
            </ul>
            <p>Any attempt to circumvent these restrictions constitutes unauthorised use and will trigger immediate access revocation and legal escalation.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">3. Ownership & Intellectual Property</h2>
            <p>Every component of the Platform, including but not limited to:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>All aircraft photography & videography</li>
              <li>Cabin ambience visuals, flight-experience films</li>
              <li>Luxe lifestyle imagery</li>
              <li>Charter pricing frameworks</li>
              <li>Aircraft availability intelligence</li>
              <li>VIA JET branding, trademarks, colourways, design language</li>
              <li>Interface architecture, UI/UX composition</li>
            </ul>
            <p>are the exclusive intellectual property of VIA JET or its authorised partners (OEMs, operators, designers, content houses, and luxury brands).</p>
            <p>You acquire zero IP rights by accessing the Platform.</p>
            <p>Any reproduction, modification, circulation, publication, or commercial usage requires written permission from: <a href="mailto:info@fvj.ae" className="text-brand hover:underline">info@fvj.ae</a></p>
            <p>Unauthorised use will be pursued civilly and criminally under global IP statutes, aviation brand protection laws, and cross-border enforcement treaties.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">4. Prohibited Use - Zero-Tolerance Policy</h2>
            <p>You must not, under any circumstance:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Publish VIA JET aircraft images or videos on aviation forums, portals, LinkedIn, Instagram, X, or any public-facing platform</li>
              <li>Use VIA JET pricing to solicit clients, compare markets, or present charter quotations</li>
              <li>Store, reverse-engineer, or recreate VIA JET&apos;s premium cabin experience content</li>
              <li>Act as an intermediary, aggregator, or broker using information extracted from the Platform</li>
              <li>Share fleet data with competing charter providers or online marketplaces</li>
            </ul>
            <p>Any misuse will result in:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Immediate access termination</li>
              <li>IP enforcement action</li>
              <li>Claims for damages, legal fees, and injunctive relief</li>
            </ul>
            <p className="text-white/90 font-medium">VIA JET enforces every violation, no exceptions.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">5. Content Accuracy & Aviation Variables</h2>
            <p>Private aviation is operationally dynamic. Accordingly:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Aircraft availability may vary by routing, crew legality, maintenance schedules, and regulatory permissions</li>
              <li>Cabin layouts and imagery may represent specific aircraft tail numbers</li>
              <li>Prices are indicative, not binding</li>
              <li>All flight details remain subject to operator confirmation</li>
              <li>Charter terms are final only after execution of a formal Air Charter Agreement</li>
            </ul>
            <p>All Platform content is provided &ldquo;as is&rdquo; and may be updated without prior notice.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">6. Third-Party Interactions</h2>
            <p>Links to aircraft manufacturers, operators, hospitality brands, and luxury partners are provided solely to enrich the VIA JET experience.</p>
            <p>Such links do not imply control, endorsement, or liability.</p>
            <p>VIA JET is not responsible for:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Third-party website content</li>
              <li>Their data practices</li>
              <li>Viruses, malware, or harmful components</li>
              <li>Misstatements or omissions on external platforms</li>
            </ul>
            <p>Access to external sites is entirely at your discretion and risk.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">7. Limitation of Liability</h2>
            <p>To the fullest extent permitted by global civil, commercial, aviation, and consumer laws:</p>
            <p>VIA JET, its affiliates, its aviation partners, its directors, employees, and appointed operators shall not be liable for:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Loss of profit, business, reputation, or data</li>
              <li>Booking errors derived from external or outdated content</li>
              <li>Reliance placed on indicative pricing</li>
              <li>Delays, cancellations, or disruptions caused by regulatory or operational factors</li>
              <li>Any damages resulting from your access, use, or inability to use the Platform</li>
            </ul>
            <p className="text-white/90">Your sole remedy is discontinuation of use.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">8. Indemnity</h2>
            <p>You agree to indemnify VIA JET, its partners, its operators, and its legal representatives against any claims, liabilities, damages, legal fees, or disputes arising from your misuse of the Platform.</p>
            <p>This includes misuse by digital agencies, consultants, intermediaries, or individuals acting on your behalf.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">9. Governing Law</h2>
            <p>These Terms and all related obligations shall be governed by:</p>
            <p className="text-white/90">The laws of the Dubai International Financial Centre (DIFC).</p>
            <p>Exclusive jurisdiction:</p>
            <p className="text-white/90">The Dubai Courts at Dubai, UAE.</p>
            
            <h2 className="text-white/90 text-base font-light mt-6">10. Modifications & Enforcement</h2>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>VIA JET may modify, suspend, or revise these Terms at any time</li>
              <li>No verbal permissions, reinterpretations, or exceptions are valid</li>
              <li>Only written permissions issued by the VIA JET Legal Office are enforceable</li>
              <li>Continued use indicates acceptance of updated Terms.</li>
            </ul>
            
            <h2 className="text-white/90 text-base font-light mt-6">11. Contact</h2>
            <p><a href="mailto:info@fvj.ae" className="text-brand hover:underline">info@fvj.ae</a> for permissions, violations, legal escalations, or IP requests.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

