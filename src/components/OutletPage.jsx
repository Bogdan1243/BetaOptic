import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import doctorPlaceholder from '../assets/doctors/doctor-placeholder.webp';
import outletExterior from '../assets/outlet-exterior.webp';
import outletExterior640 from '../assets/outlet-exterior-640w.webp';
import outletExterior960 from '../assets/outlet-exterior-960w.webp';
import outletExterior1280 from '../assets/outlet-exterior-1280w.webp';
import outletInterior2 from '../assets/outlet-interior-2.webp';
import outletInterior2_640 from '../assets/outlet-interior-2-640w.webp';
import outletInterior2_960 from '../assets/outlet-interior-2-960w.webp';
import outletInterior2_1280 from '../assets/outlet-interior-2-1280w.webp';
import outletInterior3 from '../assets/outlet-interior-3.webp';
import outletInterior3_640 from '../assets/outlet-interior-3-640w.webp';
import outletInterior3_960 from '../assets/outlet-interior-3-960w.webp';
import outletInterior3_1280 from '../assets/outlet-interior-3-1280w.webp';
import outletInterior4 from '../assets/outlet-interior-4.webp';
import outletInterior4_640 from '../assets/outlet-interior-4-640w.webp';
import outletInterior4_960 from '../assets/outlet-interior-4-960w.webp';
import outletInterior4_1280 from '../assets/outlet-interior-4-1280w.webp';
import outletHero from '../assets/outlet-hero.webp';
import outletHero640 from '../assets/outlet-hero-640w.webp';
import outletHero960 from '../assets/outlet-hero-960w.webp';
import outletHero1280 from '../assets/outlet-hero-1280w.webp';
import ofertaLuniiImage from '../assets/oferta-lunii-nikon.webp';
import ofertaLuniiImage640 from '../assets/oferta-lunii-nikon-640w.webp';
import ofertaLuniiImage960 from '../assets/oferta-lunii-nikon-960w.webp';
import glassesLogo from '../assets/glasses-logo.webp';
import {
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  Gift,
  Clock,
  Calendar,
  Camera,
  Store,
  X,
  Image as ImageIcon,
  MapPin,
  Phone,
  Mail,
  Navigation,
  ExternalLink,
  Smile,
  Check,
  ChevronDown,
} from 'lucide-react';
import { OUTLET_DOCTORS_DATA } from '../data/doctorsData';
import { OUTLET_HERO_DATA } from '../data/opticData';
import CardCarousel, { MobileCarouselGrid } from './CardCarousel';

const OUTLET_OFFER_TABS = [
  {
    id: 'saptamana',
    label: 'Oferta săptămânii',
    subtitle: 'Consult Oftalmologic Gratuit',
    icon: Stethoscope,
    title: 'Consult Oftalmologic Gratuit',
    tagline: 'Evaluare Completă a Vederii în Cabinetul Outlet',
    description:
        'Săptămâna aceasta beneficiezi de consult oftalmologic gratuit realizat de medicii noștri specialiști oftalmologi în cadrul cabinetului Beta Optic Outlet (Strada Paris 2a).',
    highlights: [
      'Determinarea precisă a dioptriilor și evaluarea sănătății oculare cu aparatură modernă.',
      'Consiliere personalizată pentru alegerea lentilelor și a ramelor potrivite stilului tău de viață.',
    ],
    footnote: '*Programări telefonice la 0748 241 952 sau direct în showroom-ul de pe Strada Paris 2a, Timișoara (Luni - Vineri: 10:00 - 18:00).',
  },
  {
    id: 'luna',
    label: 'Oferta lunii',
    subtitle: 'Nikon 1+1 Cadou',
    icon: Gift,
    title: 'Nikon 1+1 Cadou',
    tagline: 'Vezi bine. Economisești inteligent.',
    description:
        'La achiziția unei perechi de lentile progresive Nikon Presio Z, primești CADOU încă o pereche de lentile progresive.*',
    image: ofertaLuniiImage,
    srcSet: `${ofertaLuniiImage640} 640w, ${ofertaLuniiImage960} 819w`,
    imageAlt: 'Oferta lunii Nikon - 1+1 Cadou lentile progresive Presio Z la Beta Optic Outlet',
    highlights: [
      'Oferta perfectă pentru o pereche de rezervă sau o a doua ramă!',
      'Tehnologia Z Suite Progressives — puterea contrastului și o nouă eră de lentile progresive.',
    ],
    footnote: '*Acordarea perechii gratuite este condiționată de achiziția unei rame noi din magazin.',
    validityNote: 'Promoție valabilă doar până la data de 19 decembrie',
  },
];

// Add new Outlet gallery photos to this array when ready
export const OUTLET_GALLERY_IMAGES = [
  {
    id: 'outlet-ext',
    src: outletExterior,
    srcSet: `${outletExterior640} 640w, ${outletExterior960} 960w, ${outletExterior1280} 1280w, ${outletExterior} 1920w`,
    sizes: '(max-width: 767px) 360px, (max-width: 1023px) 640px, 1920px',
    width: 1920,
    height: 1076,
    title: 'Fațada Beta Optic Outlet',
    caption: 'Exteriorul showroom-ului Beta Optic Outlet',
  },
  {
    id: 'outlet-int-2',
    src: outletInterior2,
    srcSet: `${outletInterior2_640} 640w, ${outletInterior2_960} 960w, ${outletInterior2_1280} 1280w, ${outletInterior2} 1440w`,
    sizes: '(max-width: 767px) 360px, (max-width: 1023px) 640px, 1440px',
    width: 1440,
    height: 1080,
    title: 'Showroom Beta Optic Outlet',
    caption: 'Zonă de primire și consiliere personalizată',
  },
  {
    id: 'outlet-int-3',
    src: outletInterior3,
    srcSet: `${outletInterior3_640} 640w, ${outletInterior3_960} 960w, ${outletInterior3_1280} 1280w, ${outletInterior3} 1440w`,
    sizes: '(max-width: 767px) 360px, (max-width: 1023px) 640px, 1440px',
    width: 1440,
    height: 1080,
    title: 'Colecții Rame Beta Optic Outlet',
    caption: 'Expoziție de rame de vedere și ochelari de soare',
  },
  {
    id: 'outlet-int-4',
    src: outletInterior4,
    srcSet: `${outletInterior4_640} 640w, ${outletInterior4_960} 960w, ${outletInterior4_1280} 1280w, ${outletInterior4} 1440w`,
    sizes: '(max-width: 767px) 360px, (max-width: 1023px) 640px, 1440px',
    width: 1440,
    height: 1080,
    title: 'Spațiu Expozițional Outlet',
    caption: 'Atmosferă luminoasă și selecție variată de branduri',
  },
];

// Eye chart (optotip) rows: from smallest & blurriest at the top to largest & sharpest at the bottom
const EYE_CHART_ROWS = [
  { text: 'BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC', size: 'text-xs sm:text-base md:text-xl', tracking: 'tracking-[0.06em] md:tracking-[0.1em]', blur: 2.9 },
  { text: 'BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC', size: 'text-sm sm:text-lg md:text-2xl', tracking: 'tracking-[0.08em] md:tracking-[0.12em]', blur: 2.7 },
  { text: 'BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC', size: 'text-base sm:text-xl md:text-3xl', tracking: 'tracking-[0.1em] md:tracking-[0.15em]', blur: 2.5 },
  { text: 'BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC \u00A0 BETA OPTIC', size: 'text-lg sm:text-2xl md:text-4xl', tracking: 'tracking-[0.12em] md:tracking-[0.18em]', blur: 2 },
  { text: 'BETA OPTIC \u00A0\u00A0 BETA OPTIC \u00A0\u00A0 BETA OPTIC', size: 'text-xl sm:text-3xl md:text-5xl', tracking: 'tracking-[0.14em] md:tracking-[0.2em]', blur: 1.2 },
  { text: 'BETA OPTIC \u00A0\u00A0 BETA OPTIC', size: 'text-2xl sm:text-4xl md:text-6xl', tracking: 'tracking-[0.16em] md:tracking-[0.25em]', blur: 0.6 },
  { text: 'BETA OPTIC', size: 'text-3xl sm:text-5xl md:text-8xl lg:text-7xl', tracking: 'tracking-[0.15em] md:tracking-[0.3em]', blur: 0 },
];

// Decorative eye chart background — hidden from screen readers and search engines
function EyeChartBackground() {
  return (
      <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.5]"
      >
        {/* "Light Box" backlight glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[85%] max-w-3xl h-[75%] bg-white/70 blur-[40px] md:blur-[80px] rounded-full" />
        </div>

        {/* Eye chart rows */}
        <div className="relative z-10 select-none text-center w-full h-full flex flex-col justify-between py-24 md:py-32">
          {EYE_CHART_ROWS.map((row, i) => (
              <div
                  key={i}
                  className={`font-[Arial,sans-serif] font-bold text-[#172554] ${row.tracking} leading-none whitespace-nowrap`}
                  style={{ filter: `blur(${row.blur}px)` }}
              >
                <span className={row.size}>{row.text}</span>
              </div>
          ))}
        </div>

        {/* Soft vignette for blending the edges */}
        <div
            className="absolute inset-0"
            style={{
              background:
                  'radial-gradient(ellipse at center, transparent 0%, rgba(250,248,245,0.4) 55%, #FAF8F5 100%)',
            }}
        />
      </div>
  );
}

export default function OutletPage({ onBack }) {
  const [selectedOfferTab, setSelectedOfferTab] = useState('luna');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [mapInteractive, setMapInteractive] = useState(false);
  const [isDecemberOfferOpen, setIsDecemberOfferOpen] = useState(false);
  const decemberOfferRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!isDecemberOfferOpen) return;
    const handleClickOutside = (e) => {
      if (decemberOfferRef.current && !decemberOfferRef.current.contains(e.target)) {
        setIsDecemberOfferOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDecemberOfferOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDecemberOfferOpen]);

  useEffect(() => {
    if (!lightboxImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxImage]);

  const activeOffer =
      OUTLET_OFFER_TABS.find((t) => t.id === selectedOfferTab) || OUTLET_OFFER_TABS[1];

  return (
      <div className="min-h-screen w-full bg-[#FAF8F5] text-[#172554] selection:bg-[#172554] selection:text-[#FAF8F5] font-sans antialiased overflow-x-hidden">
        <main>
        {/* Hero Section with Uploaded Outlet Pictures on the Background (same top bar layout as main page, non-sticky) */}
        <section className="relative min-h-[75svh] md:min-h-[80vh] w-full flex flex-col justify-between overflow-hidden bg-[#FAF8F5]">
          {/* Background Photo of Beta Optic Outlet */}
          <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
            <img
                src={outletHero}
                srcSet={`${outletHero640} 640w, ${outletHero960} 960w, ${outletHero1280} 1280w, ${outletHero} 1920w`}
                sizes="(max-width: 767px) 360px, (max-width: 1023px) 768px, 1920px"
                alt="Showroom-ul Beta Optic Outlet de pe Strada Paris 2a din Timișoara"
                width="1920"
                height="1440"
                fetchPriority="high"
                className="w-full h-full object-cover scale-100 filter brightness-80 contrast-[1.05]"
            />
            {/* Soft Luxury Overlay for Legibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/75 via-[#FAF8F5]/65 to-[#FAF8F5]" />
            <div className="absolute inset-0 bg-[#172554]/10 mix-blend-overlay" />
          </div>

          {/* Top Bar inside Hero (matches main page HeroSection, does not follow on scroll) */}
          <header className="relative z-30 w-full pt-5 sm:pt-10 px-4 sm:px-8 md:px-16 flex flex-col md:flex-row md:flex-nowrap items-start justify-between gap-3 sm:gap-4">
            <motion.a
                href="/"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    if (onBack) onBack();
                  }
                }}
                className="flex items-center gap-3 text-left cursor-pointer min-h-[44px] md:min-h-0"
            >
              <div className="w-12 h-12 rounded-full border border-[#172554]/30 flex items-center justify-center bg-[#FAF8F5]/75 backdrop-blur-md p-2 shrink-0 shadow-xs">
                <img
                  src={glassesLogo}
                  alt="Sigla Beta Optic Timișoara"
                  width="48"
                  height="34"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
              <span className="font-[Arial] text-2xl font-bold tracking-widest text-[#172554] uppercase">
                BETA OPTIC<sup className="text-xs font-bold align-super ml-0.5">®</sup>
              </span>
                <span className="block text-[12px] tracking-[0.25em] text-[#172554]/70 uppercase font-bold">
                Strada Paris Nr.2a <br/>
                  0748 241 952
              </span>
              </div>
            </motion.a>

            <nav aria-label="Navigare Outlet" className="relative flex flex-col items-start md:items-end gap-2 w-full md:w-auto md:shrink-0 md:ml-auto">
              <motion.a
                  href="/"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.1 }}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      if (onBack) onBack();
                    }
                  }}
                  className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 min-h-[44px] md:min-h-0 rounded-full bg-[#FAF8F5]/85 hover:bg-[#172554] border border-[#172554]/20 hover:border-[#172554] backdrop-blur-md text-[#172554] hover:text-[#FAF8F5] transition-all duration-300 shadow-sm cursor-pointer group whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 text-[#C5A059] group-hover:-translate-x-1 transition-transform shrink-0" />
                <span className="text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-semibold">
                Pagina Principală
              </span>
              </motion.a>

              {/* Oferta Lunii Decembrie Box — Positioned Below on the Right with Inverted Colors */}
              <div className="sm:relative md:self-end mt-6 sm:mt-14 md:mt-[72px]" ref={decemberOfferRef}>
                <motion.button
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  onClick={() => setIsDecemberOfferOpen((prev) => !prev)}
                  aria-expanded={isDecemberOfferOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 min-h-[40px] md:min-h-0 rounded-full border backdrop-blur-md transition-all duration-300 shadow-md cursor-pointer group whitespace-nowrap ${
                    isDecemberOfferOpen
                      ? 'bg-[#FAF8F5] border-[#172554] text-[#172554]'
                      : 'bg-[#172554] hover:bg-[#FAF8F5] border-[#FAF8F5]/30 hover:border-[#172554] text-[#FAF8F5] hover:text-[#172554]'
                  }`}
                >
                  <span className="relative flex items-center justify-center shrink-0">
                    <Gift className="w-3.5 h-3.5 text-[#C5A059] group-hover:scale-110 transition-transform" />
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
                  </span>
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold">
                    Oferta lunii decembrie
                  </span>
                  <ChevronDown
                    className={`w-3 h-3 opacity-80 transition-transform duration-300 shrink-0 ${
                      isDecemberOfferOpen ? 'rotate-180 opacity-100' : 'group-hover:opacity-100'
                    }`}
                  />
                </motion.button>

                <AnimatePresence>
                  {isDecemberOfferOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 right-0 sm:left-auto sm:right-0 mt-2.5 w-full max-w-[calc(100vw-2rem)] sm:w-80 rounded-2xl bg-[#172554]/95 backdrop-blur-xl border border-[#FAF8F5]/20 shadow-2xl p-4 z-40 text-left text-[#FAF8F5]"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-[#FAF8F5]/15 mb-2.5">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[#C5A059]">
                          Promoție de Sărbători • Outlet
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-bold bg-[#FAF8F5] text-[#172554]">
                          -20%
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-[#FAF8F5] leading-relaxed">
                        Beneficiați în luna Decembrie de reducere 20% la achiziționarea lentilelor.
                      </p>

                      <p className="mt-2.5 pt-2 border-t border-[#FAF8F5]/15 text-[11px] text-[#FAF8F5]/75 font-medium flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                        <span>Valabil în perioada 2 – 19 Decembrie</span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.25 }}
                className="md:self-end inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#660413] border border-[#FAF8F5]/25 backdrop-blur-md text-[#FAF8F5] shadow-md text-[10px] sm:text-[11px] font-semibold tracking-wide"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Program de sărbători Închis : 21 Decembrie - 9 Ianuarie</span>
              </motion.div>
            </nav>
          </header>

          {/* Hero Foreground Content */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-16 py-10 sm:py-16 md:py-24 text-center flex flex-col items-center justify-center my-auto w-full">
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full border border-[#172554]/20 bg-[#FAF8F5]/90 backdrop-blur-md text-[#172554] text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest mb-5 sm:mb-6 shadow-xs"
            >
              <Store className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>Showroom & Cabinet Oftalmologic • Beta Optic Outlet</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="serif-title text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-[#172554] leading-tight mb-4 sm:mb-6"
            >
              Beta Optic Outlet<span className="sr-only"> Timișoara — Optică Medicală, Rame Ochelari de Vedere, Ochelari de Soare și Consult Oftalmologic</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-[#172554]/85 text-sm sm:text-xl font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8"
            >
              Aceeași grijă pentru vederea ta, colecții de rame atent selecționate la prețuri speciale.
            </motion.p>

            {/* Key Value Badges */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-semibold text-[#172554]/90 mb-8 sm:mb-10"
            >
              <div className="px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md border border-[#172554]/15 flex items-center gap-2 shadow-xs">
                <Stethoscope className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Consult Oftalmologic</span>
              </div>
              <div className="px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md border border-[#172554]/15 flex items-center gap-2 shadow-xs">
                <Gift className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Colecții & Promoții Exclusive Outlet</span>
              </div>
              <div className="px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md border border-[#172554]/15 flex items-center gap-2 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Calitate Garantată Beta Optic</span>
              </div>
            </motion.div>

            <h2 className="sr-only">Întrebări despre Beta Optic Outlet Timișoara</h2>

            <CardCarousel
              cards={OUTLET_HERO_DATA.cards}
              label="Întrebări și răspunsuri despre Beta Optic Outlet Timișoara"
            />
          </div>
        </section>

        {/* Eye chart (optotip) background wrapper: spans "Medicii Noștri" + "Oferte Beta Optic Outlet" */}
        <div className="relative overflow-hidden">
          <EyeChartBackground />

          {/* SECTION 1: Medici în cadrul Outlet-ului (Calaver, Costache, Zinculescu) */}
          <section
              id="outlet-medici"
              className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 md:px-16 w-full max-w-7xl mx-auto"
          >
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-xs uppercase tracking-widest mb-4">
                <Stethoscope className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Cabinet Oftalmologic Outlet</span>
              </div>
              <h2 className="serif-title text-3xl sm:text-5xl font-bold text-[#172554] leading-tight mb-4">
                Medicii <span className="sr-only">Oftalmologi </span>Colaboratori<span className="sr-only"> — Beta Optic Outlet Timișoara</span>
              </h2>
              <p className="text-[#172554]/75 text-sm sm:text-base font-light">
                Un hub de medici tineri, specialiști oftalmologi care oferă consultații în cadrul locației Beta Optic Outlet.
              </p>
            </div>

            <MobileCarouselGrid
              desktopClassName="md:grid md:grid-cols-3 md:gap-6 max-w-5xl mx-auto"
              label="Medicii colaboratori Beta Optic Outlet"
            >
              {OUTLET_DOCTORS_DATA.map((doctor, index) => (
                  <motion.div
                      key={doctor.id}
                      id={doctor.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="rounded-3xl bg-[#F4EFE6] border border-[#E5DEC9] p-6 shadow-xs hover:shadow-md hover:border-[#172554]/30 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Doctor Avatar with Eye */}
                      <div className="w-full aspect-square rounded-2xl overflow-hidden bg-white border border-[#E5DEC9] flex items-center justify-center p-6 mb-5 shadow-2xs group-hover:border-[#172554]/20 transition-colors">
                        <img
                            src={doctorPlaceholder}
                            alt={doctor.name}
                            width="600"
                            height="600"
                            loading="lazy"
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <span className="text-[11px] uppercase tracking-widest font-semibold text-[#8A6928] lg:text-[#C5A059] block mb-1.5">
                    {doctor.title}
                  </span>

                      <h3 className="serif-title text-2xl font-bold text-[#172554] leading-snug">
                        {doctor.name}
                      </h3>
                    </div>
                  </motion.div>
              ))}
            </MobileCarouselGrid>
          </section>

          {/* SECTION 2: Oferte Outlet (Inline Section with Oferta zilei / săptămânii / lunii) */}
          {/* Background lightened (/80 → /40) so the eye chart shows through */}
          <section
              id="outlet-oferte"
              className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 md:px-16 w-full bg-[#F4EFE6]/40 border-y border-[#E5DEC9]"
          >
            <div className="max-w-5xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#172554]/15 bg-[#FAF8F5] text-[#172554] text-xs uppercase tracking-widest mb-4">
                  <Gift className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Promoții Dedicate Outlet</span>
                </div>
                <h2 className="serif-title text-3xl sm:text-5xl font-bold text-[#172554] leading-tight mb-4">
                  Oferte Beta Optic Outlet<span className="sr-only"> Timișoara — Promoții Rame de Vedere, Lentile și Consult Oftalmologic</span>
                </h2>
                <p className="text-[#172554]/75 text-sm sm:text-base font-light">
                  Selectează categoria dorită pentru a vedea promoțiile dedicate exclusiv showroom-ului nostru Outlet.
                </p>
              </div>

              {/* Inline Category Selector: Oferta săptămânii / Oferta lunii */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 p-2 rounded-3xl bg-[#172554] border border-[#172554] shadow-lg mb-6 sm:mb-8">
                {OUTLET_OFFER_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isSelected = selectedOfferTab === tab.id;
                  return (
                      <button
                          key={tab.id}
                          onClick={() => setSelectedOfferTab(tab.id)}
                          aria-pressed={isSelected}
                          className={`flex items-center gap-3 p-3.5 sm:p-4 min-h-[56px] rounded-2xl text-left transition-all duration-300 cursor-pointer ${
                              isSelected
                                  ? 'bg-[#FAF8F5] text-[#172554] shadow-md'
                                  : 'hover:bg-[#FAF8F5]/10 text-[#FAF8F5]'
                          }`}
                      >
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                                isSelected
                                    ? 'bg-[#F4EFE6] border-[#E5DEC9] text-[#C5A059]'
                                    : 'bg-[#FAF8F5]/10 border-[#FAF8F5]/20 text-[#C5A059]'
                            }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                      <span className="block text-sm font-bold tracking-wide">
                        {tab.label}
                      </span>
                          <span
                              className={`block text-xs sm:truncate ${
                                  isSelected ? 'text-[#172554]/60' : 'text-[#FAF8F5]/65'
                              }`}
                          >
                        {tab.subtitle}
                      </span>
                        </div>
                      </button>
                  );
                })}
              </div>

              {/* Active Outlet Offer Display Card */}
              <AnimatePresence mode="wait">
                <motion.div
                    key={activeOffer.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-3xl bg-[#172554] border border-[#172554] p-6 sm:p-10 shadow-2xl max-w-4xl mx-auto"
                >
                  <div className={`grid grid-cols-1 ${activeOffer.image ? 'md:grid-cols-12 gap-6 sm:gap-8 items-center text-left' : 'max-w-2xl mx-auto text-center space-y-5'}`}>
                    {activeOffer.image && (
                      <div className="md:col-span-6 rounded-2xl overflow-hidden bg-[#1B263B] border border-[#FAF8F5]/15 shadow-lg flex items-center justify-center">
                        <img
                          src={activeOffer.image}
                          srcSet={activeOffer.srcSet}
                          sizes="(max-width: 767px) 360px, 640px"
                          alt={activeOffer.imageAlt}
                          width="819"
                          height="1024"
                          loading="lazy"
                          className="w-full max-h-[55svh] md:max-h-[58vh] object-contain"
                        />
                      </div>
                    )}

                    <div className={activeOffer.image ? 'md:col-span-6 space-y-4 sm:space-y-5' : 'space-y-4 sm:space-y-5'}>
                      {!activeOffer.image && (
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FAF8F5]/10 border border-[#FAF8F5]/20 flex items-center justify-center mx-auto text-[#C5A059]">
                          <activeOffer.icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.5]" />
                        </div>
                      )}

                      <div className="flex flex-col items-start gap-2.5">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/30 text-[#FAF8F5] text-[11px] uppercase tracking-widest font-bold">
                          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                          {activeOffer.label} • Activă în Outlet
                        </span>

                        {activeOffer.validityNote && (
                          <p className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#660413] border border-[#FAF8F5]/25 text-[#FAF8F5] text-xs sm:text-sm font-bold shadow-xs">
                            {activeOffer.validityNote}
                          </p>
                        )}
                      </div>

                      <h3 className="serif-title text-2xl sm:text-4xl font-bold text-[#FAF8F5] leading-tight">
                        {activeOffer.title}
                      </h3>

                      {activeOffer.tagline && (
                        <p className="text-xs sm:text-sm font-semibold text-[#C5A059] uppercase tracking-wider">
                          {activeOffer.tagline}
                        </p>
                      )}

                      <p className="text-sm sm:text-base text-[#FAF8F5]/85 leading-relaxed">
                        {activeOffer.description}
                      </p>

                      {activeOffer.highlights && (
                        <div className="p-4 rounded-2xl bg-[#FAF8F5]/5 border border-[#FAF8F5]/15 space-y-2.5 text-xs sm:text-sm text-[#FAF8F5]/85 text-left">
                          {activeOffer.highlights.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2.5">
                              <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeOffer.footnote && (
                        <p className="pt-3 border-t border-[#FAF8F5]/15 text-[11px] text-[#FAF8F5]/60 leading-relaxed">
                          {activeOffer.footnote}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </div>

        {/* SECTION 3: Galerie Outlet */}
        <section
            id="outlet-galerie"
            className="py-14 sm:py-20 px-4 sm:px-6 md:px-16 w-full max-w-7xl mx-auto"
        >
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-xs uppercase tracking-widest mb-4">
              <Camera className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Imagini Showroom</span>
            </div>
            <h2 className="serif-title text-3xl sm:text-5xl font-bold text-[#172554] leading-tight mb-4">
              Galeria Beta Optic Outlet<span className="sr-only"> Timișoara — Showroom Optică Medicală Strada Paris 2a</span>
            </h2>
            <p className="text-[#172554]/75 text-sm sm:text-base font-light">
              Explorează atmosfera și colecțiile expuse în cadrul locației noastre Outlet.
            </p>
          </div>

          <MobileCarouselGrid
            desktopClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
            label="Galeria foto Beta Optic Outlet"
          >
            {OUTLET_GALLERY_IMAGES.map((img, idx) => (
                <motion.div
                    key={img.id || idx}
                    role="button"
                    tabIndex={0}
                    aria-label={`Deschide imaginea: ${img.title}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    onClick={() => setLightboxImage(img)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxImage(img);
                      }
                    }}
                    className="group relative rounded-3xl overflow-hidden bg-[#172554] border border-[#E5DEC9] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/3]"
                >
                  <img
                      src={img.src}
                      srcSet={img.srcSet}
                      sizes={img.sizes}
                      alt={img.title}
                      width={img.width || 1200}
                      height={img.height || 900}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
            ))}

            {/* Placeholder Card for upcoming Outlet gallery uploads */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.16 }}
                className="rounded-3xl bg-[#F4EFE6] border-2 border-dashed border-[#E5DEC9] p-6 sm:p-8 flex flex-col items-center justify-center text-center aspect-[4/3]"
            >
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E5DEC9] flex items-center justify-center text-[#C5A059] mb-4">
                <ImageIcon className="w-5 h-5" />
              </div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#8A6928] lg:text-[#C5A059] mb-1">
              Galerie în curs de actualizare
            </span>
              <h3 className="serif-title text-2xl font-bold text-[#172554] mb-2">
                Mai multe imagini în curând
              </h3>
              <p className="text-sm md:text-xs text-[#172554]/65 max-w-xs leading-relaxed">
                Vom adăuga curând fotografii noi cu ramele și colecțiile din Beta Optic Outlet.
              </p>
            </motion.div>
          </MobileCarouselGrid>
        </section>
        </main>

        {/* SECTION 4: Locație Outlet (same style as LocationSection on main page) */}
        <section
            id="locatie-outlet"
            className="py-16 sm:py-20 md:py-28 max-sm:pb-[max(4rem,calc(2.5rem+env(safe-area-inset-bottom)))] px-4 sm:px-6 md:px-16 w-full bg-[#172554] text-[#FAF8F5] relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
              <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 text-xs uppercase tracking-widest text-[#C5A059] mb-4"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Locație Beta Optic Outlet</span>
              </motion.div>

              <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="serif-title text-3xl sm:text-6xl font-semibold text-[#FAF8F5] leading-tight mb-4"
              >
                Te Așteptăm la Beta Optic Outlet<span className="sr-only"> Timișoara (Strada Paris 2a)</span>
              </motion.h2>

              <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-[#FAF8F5]/70 text-sm sm:text-base md:text-lg font-light"
              >
                O atmosferă primitoare, cu atenție la detalii și servicii dedicate vederii tale.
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
                    <h3 className="serif-title text-2xl sm:text-3xl font-bold text-[#FAF8F5] mb-2">
                      Beta Optic Outlet Timișoara
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-[#C5A059]">
                      Oftalmologie-Optometrie-Optică medicală-Outlet
                    </p>
                  </div>

                  <address className="not-italic space-y-5 sm:space-y-6 text-sm text-[#FAF8F5]/90">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <strong className="block text-xs uppercase tracking-wider text-[#FAF8F5]/50 mb-1">
                          Adresă Outlet
                        </strong>
                        <span>Strada Paris 2a, 300003 Timișoara</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <strong className="block text-xs uppercase tracking-wider text-[#FAF8F5]/50 mb-1">
                          Program Programări & Consult
                        </strong>
                        <span>Luni - Vineri: 10:00 - 18:00</span>
                        <br />
                        <span>Sâmbătă - Duminică: Închis</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <strong className="block text-xs uppercase tracking-wider text-[#FAF8F5]/50 mb-1">
                          Telefon & WhatsApp
                        </strong>
                        <a
                            href="tel:+40748241952"
                            className="inline-flex items-center min-h-[44px] md:inline md:min-h-0 -my-2 md:my-0 py-2 md:py-0 hover:text-[#C5A059] transition-colors"
                        >
                          0748 241 952
                        </a>
                      </div>
                    </div>

                    
                  </address>
                </div>

                <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#FAF8F5]/15">
                  <a
                      href="https://www.google.com/maps/search/?api=1&query=Strada+Paris+2a,+300003+Timi%C8%99oara"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 min-h-[44px] rounded-full bg-[#FAF8F5] text-[#172554] font-semibold text-xs uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#172554] transition-all shadow-md group"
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
                <iframe
                    title="Locație Beta Optic Outlet Google Maps"
                    src="https://www.google.com/maps?q=Strada+Paris+2a,+300003+Timisoara&output=embed"
                    className={`w-full h-[260px] sm:h-[320px] md:h-full md:min-h-[420px] border-0 filter contrast-125 saturate-75 opacity-90 ${
                      mapInteractive ? 'pointer-events-auto' : 'pointer-events-none md:pointer-events-auto'
                    }`}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
              </motion.div>
            </div>

            {/* Footer Copyright */}
            <footer className="mt-14 sm:mt-20 pt-8 border-t border-[#FAF8F5]/10 text-center text-xs text-[#FAF8F5]/50 space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-wider text-[#FAF8F5]/60">
                <a href="/politica-de-confidentialitate" className="hover:text-[#C5A059] transition-colors">
                  Politică de Confidențialitate (GDPR)
                </a>
                <span aria-hidden="true" className="text-[#C5A059]/60">•</span>
                <a href="/dezabonare" className="hover:text-[#C5A059] transition-colors">
                  Dezabonare
                </a>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <span>© {new Date().getFullYear()} Beta Optic. Toate drepturile rezervate.</span>
                <span className="serif-title text-base font-semibold tracking-widest text-[#FAF8F5]/80 uppercase">
                  „Vizibilitatea ta, viziunea noastră”
                </span>
              </div>
            </footer>
          </div>
        </section>

        {/* Lightbox Modal for Gallery Images */}
        <AnimatePresence>
          {lightboxImage && (
              <div
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#172554]/85 backdrop-blur-md"
                  onClick={() => setLightboxImage(null)}
              >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-4xl w-full bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-2xl"
                >
                  <button
                      onClick={() => setLightboxImage(null)}
                      aria-label="Închide imaginea"
                      className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-11 h-11 md:w-10 md:h-10 rounded-full bg-[#172554]/85 text-[#FAF8F5] flex items-center justify-center hover:bg-[#C5A059] hover:text-[#172554] transition-colors cursor-pointer shadow-md"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="bg-[#172554] flex items-center justify-center max-h-[70dvh] md:max-h-[75vh] overflow-hidden">
                    <img
                        src={lightboxImage.src}
                        alt={lightboxImage.title}
                        className="w-full max-h-[70dvh] md:max-h-[75vh] object-contain"
                    />
                  </div>
                  <div className="px-5 sm:px-6 py-4 bg-[#FAF8F5] flex items-center justify-between">
                    <div>
                      <h4 className="serif-title text-lg sm:text-xl font-bold text-[#172554]">
                        {lightboxImage.title}
                      </h4>
                      {lightboxImage.caption && (
                          <p className="text-xs text-[#172554]/70">{lightboxImage.caption}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
          )}
        </AnimatePresence>
      </div>
  );
}