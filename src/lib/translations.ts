export type Language = "EN" | "ES" | "FR" | "DE" | "IT"

export const languages: { code: Language; name: string; flag: string }[] = [
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "ES", name: "Español", flag: "🇪🇸" },
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "IT", name: "Italiano", flag: "🇮🇹" },
]

export const translations: Record<Language, Record<string, string>> = {
  EN: {
    // Navigation
    "nav.services": "Services",
    "nav.charterFleet": "Charter Fleet",
    "nav.brokerageFleet": "Brokerage Fleet",
    "nav.offices": "Offices",
    "nav.contactUs": "Contact Us",
    "nav.requestQuote": "Request Quote",
    "nav.language": "Language",
    "nav.search": "Search",
    "nav.searchPlaceholder": "Search flights, destinations...",
    
    // About Section
    "about.subtitle": "About Us",
    "about.title": "A World-Class",
    "about.titleHighlight": "Experience",
    "about.description1": "Via Jet is a Dubai-headquartered private aviation company delivering bespoke jet charters and aircraft ownership solutions for UHNW clients. With offices in New York and London, we provide global access, absolute discretion, and seamless luxury-every flight, every time.",
    "about.description2": "From urgent business travel to long-range leisure missions, Via Jet is your personal aviation partner.",
    "about.tagline": "Supporting your investment in aviation for now and for",
    "about.taglineHighlight": "generations to come",
    "about.legacyTitle": "Our Legacy",
    "about.legacyText1": "Fly Via Jets is a world leader in private aviation. Founded 25 years ago, the Fly Via Jets family has helped countless generations take to the skies with an unrivaled commitment to excellence.",
    "about.legacyText2": "The company is still privately owned by its founders, who remain actively involved in the business. If you are thinking about chartering or owning your private aircraft, consider joining the Fly Via Jets family.",
    "about.quote": "We are more than service providers; we are partners in your aviation journey.",
    "about.requestQuote": "Request Your Quote",
    "about.available247": "Available 24/7 for your convenience",
    
    // Core Values
    "about.excellence": "Excellence",
    "about.excellenceValue": "25 Years",
    "about.trust": "Trust",
    "about.trustValue": "Family Owned",
    "about.partnership": "Partnership",
    "about.partnershipValue": "1000+ Clients",
    "about.global": "Global",
    "about.globalValue": "Worldwide",
    
    // Stats
    "about.yearsExcellence": "Years of Excellence",
    "about.satisfiedClients": "Satisfied Clients",
    "about.premiumAircraft": "Premium Aircraft",
    "about.conciergeService": "Concierge Service",
  },
  ES: {
    // Navigation
    "nav.services": "Servicios",
    "nav.charterFleet": "Flota Chárter",
    "nav.brokerageFleet": "Flota de Corretaje",
    "nav.offices": "Oficinas",
    "nav.contactUs": "Contáctenos",
    "nav.requestQuote": "Solicitar Cotización",
    "nav.language": "Idioma",
    "nav.search": "Buscar",
    "nav.searchPlaceholder": "Buscar vuelos, destinos...",
    
    // About Section
    "about.subtitle": "Sobre Nosotros",
    "about.title": "Una Experiencia",
    "about.titleHighlight": "De Clase Mundial",
    "about.description1": "Via Jet es una empresa de aviación privada con sede en Dubái que ofrece vuelos chárter a medida y soluciones de propiedad de aeronaves para clientes UHNW. Con oficinas en Nueva York y Londres, proporcionamos acceso global, absoluta discreción y lujo sin interrupciones, en cada vuelo, en todo momento.",
    "about.description2": "Desde viajes de negocios urgentes hasta misiones de ocio de largo alcance, Via Jet es su socio de aviación personal.",
    "about.tagline": "Apoyando su inversión en aviación ahora y para",
    "about.taglineHighlight": "generaciones futuras",
    "about.legacyTitle": "Nuestro Legado",
    "about.legacyText1": "Fly Via Jets es un líder mundial en aviación privada. Fundada hace 25 años, la familia Fly Via Jets ha ayudado a innumerables generaciones a volar con un compromiso incomparable con la excelencia.",
    "about.legacyText2": "La empresa sigue siendo propiedad privada de sus fundadores, quienes permanecen activamente involucrados en el negocio. Si está pensando en fletar o poseer su avión privado, considere unirse a la familia Fly Via Jets.",
    "about.quote": "Somos más que proveedores de servicios; somos socios en su viaje de aviación.",
    "about.requestQuote": "Solicite Su Cotización",
    "about.available247": "Disponible 24/7 para su conveniencia",
    
    // Core Values
    "about.excellence": "Excelencia",
    "about.excellenceValue": "25 Años",
    "about.trust": "Confianza",
    "about.trustValue": "Propiedad Familiar",
    "about.partnership": "Asociación",
    "about.partnershipValue": "1000+ Clientes",
    "about.global": "Global",
    "about.globalValue": "Mundial",
    
    // Stats
    "about.yearsExcellence": "Años de Excelencia",
    "about.satisfiedClients": "Clientes Satisfechos",
    "about.premiumAircraft": "Aviones Premium",
    "about.conciergeService": "Servicio de Conserjería",
  },
  FR: {
    // Navigation
    "nav.services": "Services",
    "nav.charterFleet": "Flotte Charter",
    "nav.brokerageFleet": "Flotte de Courtage",
    "nav.offices": "Bureaux",
    "nav.contactUs": "Contactez-nous",
    "nav.requestQuote": "Demander un Devis",
    "nav.language": "Langue",
    "nav.search": "Rechercher",
    "nav.searchPlaceholder": "Rechercher vols, destinations...",
    
    // About Section
    "about.subtitle": "À Propos",
    "about.title": "Une Expérience",
    "about.titleHighlight": "De Classe Mondiale",
    "about.description1": "Via Jet est une société d'aviation privée basée à Dubaï, offrant des vols charters sur mesure et des solutions de propriété d'aéronefs pour les clients UHNW. Avec des bureaux à New York et Londres, nous offrons un accès mondial, une discrétion absolue et un luxe sans faille, à chaque vol, à chaque fois.",
    "about.description2": "Des voyages d'affaires urgents aux missions de loisirs longue distance, Via Jet est votre partenaire aviation personnel.",
    "about.tagline": "Soutenir votre investissement dans l'aviation maintenant et pour",
    "about.taglineHighlight": "les générations à venir",
    "about.legacyTitle": "Notre Héritage",
    "about.legacyText1": "Fly Via Jets est un leader mondial de l'aviation privée. Fondée il y a 25 ans, la famille Fly Via Jets a aidé d'innombrables générations à prendre leur envol avec un engagement inégalé envers l'excellence.",
    "about.legacyText2": "L'entreprise est toujours détenue par ses fondateurs, qui restent activement impliqués dans l'activité. Si vous envisagez d'affréter ou de posséder votre avion privé, envisagez de rejoindre la famille Fly Via Jets.",
    "about.quote": "Nous sommes plus que des prestataires de services; nous sommes partenaires de votre voyage en aviation.",
    "about.requestQuote": "Demandez Votre Devis",
    "about.available247": "Disponible 24/7 pour votre commodité",
    
    // Core Values
    "about.excellence": "Excellence",
    "about.excellenceValue": "25 Ans",
    "about.trust": "Confiance",
    "about.trustValue": "Propriété Familiale",
    "about.partnership": "Partenariat",
    "about.partnershipValue": "1000+ Clients",
    "about.global": "Mondial",
    "about.globalValue": "International",
    
    // Stats
    "about.yearsExcellence": "Années d'Excellence",
    "about.satisfiedClients": "Clients Satisfaits",
    "about.premiumAircraft": "Avions Premium",
    "about.conciergeService": "Service Conciergerie",
  },
  DE: {
    // Navigation
    "nav.services": "Dienstleistungen",
    "nav.charterFleet": "Charter-Flotte",
    "nav.brokerageFleet": "Makler-Flotte",
    "nav.offices": "Büros",
    "nav.contactUs": "Kontakt",
    "nav.requestQuote": "Angebot Anfordern",
    "nav.language": "Sprache",
    "nav.search": "Suchen",
    "nav.searchPlaceholder": "Flüge, Ziele suchen...",
    
    // About Section
    "about.subtitle": "Über Uns",
    "about.title": "Ein Weltklasse",
    "about.titleHighlight": "Erlebnis",
    "about.description1": "Via Jet ist ein in Dubai ansässiges Privatluftfahrtunternehmen, das maßgeschneiderte Jet-Charter und Flugzeugeigentumslösungen für UHNW-Kunden anbietet. Mit Büros in New York und London bieten wir globalen Zugang, absolute Diskretion und nahtlosen Luxus – bei jedem Flug, jedes Mal.",
    "about.description2": "Von dringenden Geschäftsreisen bis zu Langstrecken-Freizeitmissionen ist Via Jet Ihr persönlicher Luftfahrtpartner.",
    "about.tagline": "Unterstützung Ihrer Investition in die Luftfahrt jetzt und für",
    "about.taglineHighlight": "kommende Generationen",
    "about.legacyTitle": "Unser Vermächtnis",
    "about.legacyText1": "Fly Via Jets ist ein weltweit führender Anbieter in der Privatluftfahrt. Vor 25 Jahren gegründet, hat die Fly Via Jets Familie unzähligen Generationen geholfen, mit einem unvergleichlichen Engagement für Exzellenz abzuheben.",
    "about.legacyText2": "Das Unternehmen befindet sich noch immer im Privatbesitz seiner Gründer, die aktiv am Geschäft beteiligt bleiben. Wenn Sie darüber nachdenken, ein Privatflugzeug zu chartern oder zu besitzen, sollten Sie der Fly Via Jets Familie beitreten.",
    "about.quote": "Wir sind mehr als Dienstleister; wir sind Partner auf Ihrer Luftfahrtreise.",
    "about.requestQuote": "Fordern Sie Ihr Angebot An",
    "about.available247": "24/7 für Sie verfügbar",
    
    // Core Values
    "about.excellence": "Exzellenz",
    "about.excellenceValue": "25 Jahre",
    "about.trust": "Vertrauen",
    "about.trustValue": "Familienbesitz",
    "about.partnership": "Partnerschaft",
    "about.partnershipValue": "1000+ Kunden",
    "about.global": "Global",
    "about.globalValue": "Weltweit",
    
    // Stats
    "about.yearsExcellence": "Jahre Exzellenz",
    "about.satisfiedClients": "Zufriedene Kunden",
    "about.premiumAircraft": "Premium-Flugzeuge",
    "about.conciergeService": "Concierge-Service",
  },
  IT: {
    // Navigation
    "nav.services": "Servizi",
    "nav.charterFleet": "Flotta Charter",
    "nav.brokerageFleet": "Flotta di Intermediazione",
    "nav.offices": "Uffici",
    "nav.contactUs": "Contattaci",
    "nav.requestQuote": "Richiedi Preventivo",
    "nav.language": "Lingua",
    "nav.search": "Cerca",
    "nav.searchPlaceholder": "Cerca voli, destinazioni...",
    
    // About Section
    "about.subtitle": "Chi Siamo",
    "about.title": "Un'Esperienza",
    "about.titleHighlight": "Di Classe Mondiale",
    "about.description1": "Via Jet è una società di aviazione privata con sede a Dubai che offre voli charter su misura e soluzioni di proprietà di aeromobili per clienti UHNW. Con uffici a New York e Londra, forniamo accesso globale, assoluta discrezione e lusso impeccabile, in ogni volo, ogni volta.",
    "about.description2": "Dai viaggi d'affari urgenti alle missioni di svago a lungo raggio, Via Jet è il tuo partner di aviazione personale.",
    "about.tagline": "Supportando il tuo investimento nell'aviazione ora e per",
    "about.taglineHighlight": "le generazioni future",
    "about.legacyTitle": "La Nostra Eredità",
    "about.legacyText1": "Fly Via Jets è un leader mondiale nell'aviazione privata. Fondata 25 anni fa, la famiglia Fly Via Jets ha aiutato innumerevoli generazioni a prendere il volo con un impegno senza pari verso l'eccellenza.",
    "about.legacyText2": "L'azienda è ancora di proprietà privata dei suoi fondatori, che rimangono attivamente coinvolti nel business. Se stai pensando di noleggiare o possedere il tuo aereo privato, considera di unirti alla famiglia Fly Via Jets.",
    "about.quote": "Siamo più che fornitori di servizi; siamo partner nel tuo viaggio nell'aviazione.",
    "about.requestQuote": "Richiedi Il Tuo Preventivo",
    "about.available247": "Disponibile 24/7 per la tua comodità",
    
    // Core Values
    "about.excellence": "Eccellenza",
    "about.excellenceValue": "25 Anni",
    "about.trust": "Fiducia",
    "about.trustValue": "Di Proprietà Familiare",
    "about.partnership": "Partnership",
    "about.partnershipValue": "1000+ Clienti",
    "about.global": "Globale",
    "about.globalValue": "Mondiale",
    
    // Stats
    "about.yearsExcellence": "Anni di Eccellenza",
    "about.satisfiedClients": "Clienti Soddisfatti",
    "about.premiumAircraft": "Aerei Premium",
    "about.conciergeService": "Servizio Concierge",
  },
}
