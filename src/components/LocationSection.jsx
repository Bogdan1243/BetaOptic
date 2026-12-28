import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Smile } from 'lucide-react';

const FOOTER_LINKS = [
  { href: '/lentile-ochelari-timisoara', label: 'Lentile Ochelari' },
  { href: '/rame-ochelari-timisoara', label: 'Rame & Ochelari de Soare' },
  { href: '/atelier-montaj-ochelari', label: 'Atelier Montaj' },
  { href: '/medici', label: 'Medici Colaboratori' },
  { href: '/outlet', label: 'Outlet' },
  // Ascuns temporar din footer (pagina /politica-de-confidentialitate rămâne activă)
  // { href: '/politica-de-confidentialitate', label: 'Politică de Confidențialitate (GDPR)' },
];

export default function LocationSection() {
  const [mapInteractive, setMapInteractive] = useState(false);

  const handleInternalLinkClick = (e, href) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      if (window.location.pathname !== href) {
        window.history.pushState({}, '', href);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="locatie" className="py-16 sm:py-20 md:py-28 max-sm:pb-[max(4rem,calc(2.5rem+env(safe-area-inset-bottom)))] px-4 sm:px-6 md:px-16 w-full bg-[#172554] text-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-4"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Sediul Central Beta Optic</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="serif-title text-3xl sm:text-6xl font-bold text-[#FAF8F5] leading-tight mb-4"
          >
            Te Așteptăm în Atelierul Nostru
          </motion.h2>

          <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[#FAF8F5]/70 text-sm sm:text-base md:text-lg font-light"
          >
            O atmosferă primitoare, cu atenție la detalii tehnice și servicii dedicate optimizării vederii tale.
            <Smile
                strokeWidth={1.25}
                className="inline-block w-5 h-5 md:w-6 md:h-6 ml-2 -mt-1 text-[#C5A059] align-middle"
            />
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-stretch">
          
          {/* Left Box: Contact & Address Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 p-6 sm:p-10 rounded-3xl bg-[#FAF8F5]/5 border border-[#FAF8F5]/15 backdrop-blur-md flex flex-col justify-between"
          >
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h3 className="serif-title text-2xl sm:text-3xl font-bold text-[#FAF8F5] mb-2">Beta Optic Timișoara</h3>
                <p className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">Oftalmologie - Optometrie - Optică medicală - Atelier</p>
              </div>

              <address className="not-italic space-y-5 sm:space-y-6 text-sm text-[#FAF8F5]/90">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-xs font-bold uppercase tracking-wider text-[#FAF8F5]/60 mb-1">Adresă Sediu Principal</strong>
                    <span className="font-bold">Strada Lucian Blaga 7, Timișoara</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-xs font-bold uppercase tracking-wider text-[#FAF8F5]/60 mb-1">Program Optică Medicală</strong>
                    <div className="grid grid-cols-[auto_auto_1fr] gap-x-1.5 gap-y-0.5 tabular-nums font-bold">
                      <span className="whitespace-nowrap">Luni - Vineri</span>
                      <span aria-hidden="true">:</span>
                      <span>09:00 - 18:00</span>
                      <span className="whitespace-nowrap">Sâmbătă</span>
                      <span aria-hidden="true">:</span>
                      <span>09:00 - 13:00 (Duminică închis)</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-xs font-bold uppercase tracking-wider text-[#FAF8F5]/60 mb-1">Telefon & WhatsApp</strong>
                    <a
                      href="tel:+40721316224"
                      className="inline-flex items-center min-h-[44px] md:inline md:min-h-0 -my-2 md:my-0 py-2 md:py-0 font-bold hover:text-[#C5A059] transition-colors"
                    >
                      +40 (721) 316 224
                    </a>
                  </div>
                </div>


              </address>
            </div>

            <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#FAF8F5]/15">
              <a
                href="https://www.google.com/maps/place/Beta+Optic/@45.7540572,21.2251246,17z/data=!3m1!4b1!4m6!3m5!1s0x47455d7ff8235135:0xa3750d3f6ff5eecc!8m2!3d45.7540535!4d21.2277049!16s%2Fg%2F11c1n9nsmq"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 min-h-[44px] rounded-full bg-[#FAF8F5] text-[#172554] font-bold text-xs uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#172554] transition-all shadow-md group"
              >
                <Navigation className="w-4 h-4 text-[#172554] group-hover:scale-110 transition-transform max-sm:shrink-0" />
                <span>Deschide Navigația Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60 max-sm:shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Right Box: Google Maps Visual Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={() => setMapInteractive(true)}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#FAF8F5]/15 shadow-2xl relative min-h-[260px] sm:min-h-[320px] md:min-h-[400px] bg-[#1E293B]"
          >
            {/* Google Maps Embed iframe */}
            <iframe
                title="Locație Beta Optic Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d700!2d21.2277049!3d45.7540535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47455d7ff8235135%3A0xa3750d3f6ff5eecc!2sBeta%20Optic!5e0!3m2!1sro!2sro!4v1710000000000!5m2!1sro!2sro"
                className={`w-full h-[260px] sm:h-[320px] md:h-full md:min-h-[420px] border-0 filter contrast-125 saturate-75 opacity-90 ${
                  mapInteractive ? 'pointer-events-auto' : 'pointer-events-none md:pointer-events-auto'
                }`}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Soft Pin Card Badge */}

          </motion.div>

        </div>

        {/* Footer Copyright & Discreet SEO Links */}
        <footer className="mt-14 sm:mt-20 pt-8 border-t border-[#FAF8F5]/10 text-center text-xs text-[#FAF8F5]/50 space-y-5">
          <nav
            aria-label="Pagini și servicii Beta Optic Timișoara"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] font-bold uppercase tracking-wider text-[#FAF8F5]/70"
          >
            {FOOTER_LINKS.map((link, idx) => (
              <React.Fragment key={link.href}>
                {idx > 0 && <span aria-hidden="true" className="text-[#C5A059]/60">•</span>}
                <a
                  href={link.href}
                  onClick={(e) => handleInternalLinkClick(e, link.href)}
                  className="hover:text-[#C5A059] transition-colors py-1"
                >
                  {link.label}
                </a>
              </React.Fragment>
            ))}
          </nav>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} BETA OPTIC S.R.L. Toate drepturile rezervate.</span>
            <span className="slogan-serif text-base font-bold tracking-widest text-[#FAF8F5]/85 uppercase">
              „Vizibilitatea ta, viziunea noastră”
            </span>
          </div>

          <p className="pt-4 border-t border-[#FAF8F5]/10 text-[11px] leading-relaxed text-[#FAF8F5]/55">
            BETA OPTIC S.R.L. • CUI: RO16756834 • Reg. Com.: J2004002591355 • Sediu social: Jud. Timiș, Mun. Timișoara, Str. Lucian Blaga, nr. 7, SAD1, Parter • E-mail:{' '}
            <a
              href="mailto:betaoptic@yahoo.com"
              className="hover:text-[#C5A059] transition-colors underline-offset-2 hover:underline"
            >
              betaoptic@yahoo.com
            </a>
          </p>
        </footer>

      </div>
    </section>
  );
}
