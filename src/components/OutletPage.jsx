import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import doctorPlaceholder from '../assets/doctors/doctor-placeholder.webp';
import outletExterior from '../assets/outlet-exterior.webp';
import outletExterior640 from '../assets/outlet-exterior-640w.webp';
import outletExterior960 from '../assets/outlet-exterior-960w.webp';
import outletExterior1280 from '../assets/outlet-exterior-1280w.webp';
import outletExterior2 from '../assets/outlet-exterior-2.webp';
import outletExterior2_640 from '../assets/outlet-exterior-2-640w.webp';
import outletExterior2_960 from '../assets/outlet-exterior-2-960w.webp';
import outletExterior2_1280 from '../assets/outlet-exterior-2-1280w.webp';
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
import outletFatadaVideo from '../assets/Video_Outlet_Fatada.mp4';
import outletFatadaVideoMobile from '../assets/Video_Outlet_Fatada-mobile.mp4';
import outletFatadaPoster from '../assets/Video_Outlet_Fatada-poster.webp';
import glassesLogo from '../assets/glasses-logo.webp';
import optotipOutlet from '../assets/optotip/optotip-outlet.webp';
import {
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  Gift,
  ChevronDown,
  Clock,
  Calendar,
  Camera,
  Store,
  X,
  MapPin,
  Phone,
  Navigation,
  ExternalLink,
  Smile,
} from 'lucide-react';
import { OUTLET_DOCTORS_DATA } from '../data/doctorsData';
import { OUTLET_HERO_DATA } from '../data/opticData';
import CardCarousel, { MobileCarouselGrid } from './CardCarousel';

const OUTLET_MONTHLY_OFFER = {
  badge: 'Oferta Lunii • Ianuarie 2027',
  period: 'Luna ianuarie 2027',
  title: 'Consultații gratuite pe bază de programare',
  description:
    'În luna ianuarie 2027, beneficiezi de consultații oftalmologice gratuite pe bază de programare în cabinetul Beta Optic Outlet (Strada Paris nr. 2a, Timișoara).',
  phoneDisplay: '0748 241 952',
  phoneHref: 'tel:+40748241952',
};

const OUTLET_WEEKLY_OFFER_FALLBACK = {
  title: 'Aici veți găsi oferta săptămânii',
  description:
    'În acest moment nu există o ofertă a săptămânii activă. Secțiunea va fi actualizată pe măsură ce vor fi disponibile noi oferte.',
};

const OUTLET_OFFER_MENU_ITEMS = [
  // Ascuns temporar până la adăugarea unei oferte a săptămânii:
  // { id: 'saptamana', label: 'Oferta săptămânii', icon: Calendar },
  { id: 'luna', label: 'Oferta lunii', badge: 'Ianuarie 2027', icon: Gift },
];

// 3 exterior items (Row 1) + 3 interior items (Row 2)
export const OUTLET_GALLERY_IMAGES = [
  // Rândul 1: Exterior (3)
  {
    id: 'outlet-video-fatada',
    type: 'video',
    src: outletFatadaVideo,
    mobileVideo: outletFatadaVideoMobile,
    poster: outletFatadaPoster,
    width: 608,
    height: 1080,
    title: 'Video Fațadă Beta Optic Outlet',
    caption: 'Prezentare video a magazinului Beta Optic Outlet (Strada Paris 2a)',
  },
  {
    id: 'outlet-ext-2',
    src: outletExterior2,
    srcSet: `${outletExterior2_640} 640w, ${outletExterior2_960} 960w, ${outletExterior2_1280} 1280w, ${outletExterior2} 1440w`,
    sizes: '(max-width: 767px) 360px, (max-width: 1023px) 640px, 1440px',
    width: 1440,
    height: 1080,
    title: 'Vitrina și Firma Luminoasă Beta Optic Outlet',
    caption: 'Fațada iluminată și vitrina Beta Optic Outlet (Strada Paris 2a)',
  },
  {
    id: 'outlet-ext',
    src: outletExterior,
    srcSet: `${outletExterior640} 640w, ${outletExterior960} 960w, ${outletExterior1280} 1280w, ${outletExterior} 1920w`,
    sizes: '(max-width: 767px) 360px, (max-width: 1023px) 640px, 1920px',
    width: 1920,
    height: 1076,
    title: 'Fațada Beta Optic Outlet',
    caption: 'Exteriorul magazinului Beta Optic Outlet',
  },
  // Rândul 2: Interior (3)
  {
    id: 'outlet-int-2',
    src: outletInterior2,
    srcSet: `${outletInterior2_640} 640w, ${outletInterior2_960} 960w, ${outletInterior2_1280} 1280w, ${outletInterior2} 1440w`,
    sizes: '(max-width: 767px) 360px, (max-width: 1023px) 640px, 1440px',
    width: 1440,
    height: 1080,
    title: 'Magazin Beta Optic Outlet',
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

// Decorative eye chart background — pure WebP graphic, zero text repetition in DOM
function EyeChartBackground() {
  return (
      <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center"
      >
        <img
          src={optotipOutlet}
          alt=""
          width="1440"
          height="1200"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center select-none"
        />
      </div>
  );
}

export default function OutletPage({ onBack }) {
  const [lightboxImage, setLightboxImage] = useState(null);
  const [mapInteractive, setMapInteractive] = useState(false);
  const [isOffersMenuOpen, setIsOffersMenuOpen] = useState(false);
  const [activeOfferTab, setActiveOfferTab] = useState(null);
  const offersMenuRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!isOffersMenuOpen) return;
    const handleClickOutside = (e) => {
      if (offersMenuRef.current && !offersMenuRef.current.contains(e.target)) {
        setIsOffersMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOffersMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOffersMenuOpen]);

  useEffect(() => {
    if (!activeOfferTab) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveOfferTab(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeOfferTab]);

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
                alt="Magazinul Beta Optic Outlet de pe Strada Paris 2a din Timișoara"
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
          <header className="relative z-30 w-full pt-5 sm:pt-10 px-4 sm:px-8 lg:px-16 flex flex-col lg:flex-row lg:flex-nowrap items-start justify-between gap-3 sm:gap-4">
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="flex items-center gap-3 text-left min-h-[44px] md:min-h-0"
            >
              <a
                href="/"
                aria-label="Beta Optic Timișoara — Pagina Principală"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    if (onBack) onBack();
                  }
                }}
                className="w-12 h-12 rounded-full border border-[#172554]/30 flex items-center justify-center bg-[#FAF8F5]/75 backdrop-blur-md p-2 shrink-0 shadow-xs hover:border-[#C5A059] transition-colors cursor-pointer"
              >
                <img
                  src={glassesLogo}
                  alt="Sigla Beta Optic Timișoara"
                  width="48"
                  height="34"
                  className="w-full h-full object-contain"
                />
              </a>
              <div>
                <a
                  href="/"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      if (onBack) onBack();
                    }
                  }}
                  className="font-[Arial] text-3xl sm:text-4xl font-black tracking-widest text-[#172554] uppercase block leading-tight whitespace-nowrap hover:text-[#C5A059] transition-colors cursor-pointer"
                >
                  BETA OPTIC<sup className="text-base sm:text-lg font-bold align-super ml-0.5">®</sup>
                </a>
                <span className="block text-sm sm:text-base tracking-[0.18em] text-[#172554] uppercase font-extrabold mt-0.5 leading-snug">
                  Strada Paris nr. 2a, Timișoara <br/>
                  <a
                    href="tel:+40748241952"
                    aria-label="Sună la Beta Optic Outlet: 0748 241 952"
                    className="inline-block text-[#172554] hover:text-[#C5A059] underline-offset-4 hover:underline transition-colors"
                  >
                    0748 241 952
                  </a>
                </span>
              </div>
            </motion.div>

            <nav aria-label="Navigare Outlet" className="relative flex flex-col items-start lg:items-end gap-2 w-full lg:w-auto lg:shrink-0 lg:ml-auto">
              <div className="flex flex-wrap lg:flex-nowrap items-center lg:justify-end gap-1.5 sm:gap-2">
                {/* Oferte Button with Dropdown (matches HeroSection) */}
                <div className="sm:relative" ref={offersMenuRef}>
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.08 }}
                    onClick={() => {
                      if (OUTLET_OFFER_MENU_ITEMS.length === 1) {
                        setActiveOfferTab(OUTLET_OFFER_MENU_ITEMS[0].id);
                      } else {
                        setIsOffersMenuOpen((prev) => !prev);
                      }
                    }}
                    aria-expanded={OUTLET_OFFER_MENU_ITEMS.length > 1 ? isOffersMenuOpen : undefined}
                    aria-haspopup={OUTLET_OFFER_MENU_ITEMS.length > 1 ? 'true' : 'dialog'}
                    className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 min-h-[44px] md:min-h-0 rounded-full border backdrop-blur-md transition-all duration-300 shadow-sm cursor-pointer group whitespace-nowrap ${
                      isOffersMenuOpen
                        ? 'bg-[#172554] border-[#172554] text-[#FAF8F5]'
                        : 'bg-[#FAF8F5]/85 hover:bg-[#172554] border-[#172554]/20 hover:border-[#172554] text-[#172554] hover:text-[#FAF8F5]'
                    }`}
                  >
                    <Gift className="w-3.5 h-3.5 text-[#C5A059] group-hover:scale-110 transition-transform shrink-0" />
                    <span className="text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-bold">
                      Oferta Lunii
                    </span>
                    {OUTLET_OFFER_MENU_ITEMS.length > 1 && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform duration-300 shrink-0 ${
                          isOffersMenuOpen ? 'rotate-180 opacity-100' : 'group-hover:opacity-100'
                        }`}
                      />
                    )}
                  </motion.button>

                  <AnimatePresence>
                    {isOffersMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 right-0 sm:left-auto sm:right-0 mt-2.5 w-full max-w-[calc(100vw-2rem)] sm:w-64 rounded-2xl bg-[#FAF8F5]/95 backdrop-blur-xl border border-[#E5DEC9] shadow-xl p-2 z-40"
                      >
                        <div className="px-3 py-1.5 border-b border-[#172554]/10 mb-1">
                          <span className="text-[10px] uppercase tracking-widest font-bold text-[#C5A059]">
                            Alege categoria
                          </span>
                        </div>
                        <div className="space-y-1">
                          {OUTLET_OFFER_MENU_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                  setIsOffersMenuOpen(false);
                                  setActiveOfferTab(item.id);
                                }}
                                className="w-full min-h-[44px] md:min-h-0 flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left hover:bg-[#172554] text-[#172554] hover:text-[#FAF8F5] transition-all duration-200 group cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-8 h-8 rounded-full bg-[#F4EFE6] group-hover:bg-[#FAF8F5]/15 border border-[#E5DEC9] group-hover:border-transparent flex items-center justify-center shrink-0 transition-colors">
                                    <Icon className="w-4 h-4 text-[#C5A059]" />
                                  </div>
                                  <div className="truncate">
                                    <span className="block text-xs font-bold tracking-wide">
                                      {item.label}
                                    </span>
                                    {item.badge && (
                                      <span className="block text-[10px] font-bold text-[#8A6928] group-hover:text-[#C5A059] transition-colors">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.a
                    href="/"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.14 }}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        if (onBack) onBack();
                      }
                    }}
                    className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 min-h-[44px] md:min-h-0 rounded-full bg-[#FAF8F5]/85 hover:bg-[#172554] border border-[#172554]/20 hover:border-[#172554] backdrop-blur-md text-[#172554] hover:text-[#FAF8F5] transition-all duration-300 shadow-sm cursor-pointer group whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4 text-[#C5A059] group-hover:-translate-x-1 transition-transform shrink-0" />
                  <span className="text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-bold">
                  Pagina Principală
                </span>
                </motion.a>
              </div>

              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.25 }}
                className="lg:self-end mt-2 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#660413] border border-[#FAF8F5]/25 backdrop-blur-md text-[#FAF8F5] shadow-md text-[10px] sm:text-[11px] font-bold tracking-wide"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Program de sărbători - Închis : 21 Decembrie 2026 - 9 Ianuarie 2027</span>
              </motion.div>
            </nav>
          </header>

          {/* Hero Foreground Content */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-16 py-10 sm:py-16 md:py-24 text-center flex flex-col items-center justify-center my-auto w-full">
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full border border-[#172554]/20 bg-[#FAF8F5]/90 backdrop-blur-md text-[#172554] text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest mb-5 sm:mb-6 shadow-xs"
            >
              <Store className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>Optică Medicală - Consult Oftalmologic</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="serif-title text-3xl sm:text-5xl md:text-6xl font-bold text-[#172554] leading-tight mb-4 sm:mb-6"
            >
              Beta Optic Outlet
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-[#172554]/85 text-sm sm:text-base md:text-lg font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8"
            >
              Aceeași grijă pentru vederea ta, colecții de rame atent selecționate.
            </motion.p>

            {/* Key Value Badges */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-bold text-[#172554]/90 mb-8 sm:mb-10"
            >
              <div className="px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md border border-[#172554]/15 flex items-center gap-2 shadow-xs">
                <Stethoscope className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Consult Oftalmologic</span>
              </div>
              <div className="px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md border border-[#172554]/15 flex items-center gap-2 shadow-xs">
                <Gift className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Colecții Selecționate Outlet</span>
              </div>
              <div className="px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md border border-[#172554]/15 flex items-center gap-2 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Calitate Garantată Beta Optic</span>
              </div>
            </motion.div>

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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-xs font-bold uppercase tracking-widest mb-4">
                <Stethoscope className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Cabinet Oftalmologic Outlet</span>
              </div>
              <h2 className="serif-title text-3xl sm:text-5xl md:text-6xl font-bold text-[#172554] leading-tight mb-4">
                Medici Colaboratori Beta Optic
              </h2>
              <p className="text-[#172554]/75 text-sm sm:text-base md:text-lg font-normal">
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
                      {/* Doctor Card Visual (Ophthalmic Phoropter) */}
                      <div className="w-full aspect-square rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E5DEC9] mb-5 shadow-2xs group-hover:border-[#172554]/20 transition-colors">
                        <img
                            src={doctorPlaceholder}
                            alt={`Aparatură oftalmologică — ${doctor.name}, ${doctor.title} la Beta Optic Outlet Timișoara`}
                            width="800"
                            height="800"
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <span className="text-[11px] uppercase tracking-widest font-bold text-[#8A6928] lg:text-[#C5A059] block mb-1.5">
                    {doctor.title}
                  </span>

                      <h3 className="serif-title text-2xl font-bold text-[#172554] leading-snug">
                        {doctor.name}
                      </h3>
                    </div>

                    {/* Program consultații (editabil din src/data/doctorsData.js) */}
                    {doctor.schedule && (
                      <div className="pt-4 mt-4 border-t border-[#172554]/10 flex items-start gap-2.5 text-xs sm:text-sm text-[#172554]/80">
                        <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1 min-w-0">
                          <span className="block text-[10px] uppercase tracking-widest font-bold text-[#172554]/60">
                            Program consultații
                          </span>
                          <div className="grid grid-cols-[auto_auto_1fr] gap-x-1.5 gap-y-1 tabular-nums">
                            {(Array.isArray(doctor.schedule) ? doctor.schedule : [doctor.schedule]).map((line, i) => {
                              const colonIdx = typeof line === 'string' ? line.indexOf(':') : -1;
                              if (colonIdx !== -1) {
                                return (
                                  <React.Fragment key={i}>
                                    <span className="font-bold text-[#172554] whitespace-nowrap">
                                      {line.slice(0, colonIdx).trim()}
                                    </span>
                                    <span className="font-bold text-[#172554]" aria-hidden="true">:</span>
                                    <span className="font-bold text-[#172554]">
                                      {line.slice(colonIdx + 1).trim()}
                                    </span>
                                  </React.Fragment>
                                );
                              }
                              return (
                                <span key={i} className="col-span-3 font-bold text-[#172554]">
                                  {line}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
              ))}
            </MobileCarouselGrid>

            <div className="mt-7 sm:mt-10 flex justify-center">
              <a
                href="tel:+40748241952"
                aria-label="Sună pentru programări la Beta Optic Outlet: 0748 241 952"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 min-h-[44px] rounded-full bg-[#172554] text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#172554] text-xs sm:text-sm font-bold tracking-wider shadow-md transition-all duration-300 group"
              >
                <Phone className="w-4 h-4 text-[#C5A059] group-hover:text-[#172554] transition-colors shrink-0" aria-hidden="true" />
                <span>Programări : 0748 241 952</span>
              </a>
            </div>
          </section>

          {/* SECTION 2: Oferta Lunii Outlet */}
          <section
              id="outlet-oferte"
              className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 md:px-16 w-full bg-[#F4EFE6]/40 border-y border-[#E5DEC9]"
          >
            <div className="max-w-4xl mx-auto">
              <div className="rounded-3xl bg-[#172554] border border-[#172554] p-8 sm:p-12 shadow-2xl text-center space-y-5">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 text-[#FAF8F5] text-xs font-bold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{OUTLET_MONTHLY_OFFER.badge}</span>
                </div>

                <h2 className="serif-title text-3xl sm:text-5xl font-bold text-[#FAF8F5] leading-tight">
                  {OUTLET_MONTHLY_OFFER.title}
                </h2>

                <p className="text-sm sm:text-base md:text-lg text-[#FAF8F5]/85 max-w-2xl mx-auto leading-relaxed">
                  {OUTLET_MONTHLY_OFFER.description}
                </p>

                <div className="pt-2">
                  <a
                    href={OUTLET_MONTHLY_OFFER.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 min-h-[48px] md:min-h-0 rounded-full bg-[#FAF8F5] text-[#172554] hover:bg-[#C5A059] hover:text-[#172554] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-lg"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Programează-te: {OUTLET_MONTHLY_OFFER.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SECTION 3: Galerie Outlet */}
        <section
            id="outlet-galerie"
            className="py-14 sm:py-20 px-4 sm:px-6 md:px-16 w-full max-w-7xl mx-auto"
        >
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-xs font-bold uppercase tracking-widest mb-4">
              <Camera className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Imagini Magazin</span>
            </div>
            <h2 className="serif-title text-3xl sm:text-5xl md:text-6xl font-bold text-[#172554] leading-tight mb-4">
              Galeria Beta Optic Outlet
            </h2>
            <p className="text-[#172554]/75 text-sm sm:text-base md:text-lg font-normal">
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
                    aria-label={img.type === 'video' ? `Deschide videoclipul: ${img.title}` : `Deschide imaginea: ${img.title}`}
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
                  {img.type === 'video' ? (
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      poster={img.poster}
                      aria-label={img.title}
                      className="w-full h-full object-cover object-[50%_40%] group-hover:scale-105 transition-transform duration-500"
                    >
                      {img.mobileVideo && (
                        <source src={img.mobileVideo} type="video/mp4" media="(max-width: 767px)" />
                      )}
                      <source src={img.src} type="video/mp4" />
                    </video>
                  ) : (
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
                  )}
                </motion.div>
            ))}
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
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-4"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Locație Beta Optic Outlet</span>
              </motion.div>

              <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="serif-title text-3xl sm:text-6xl font-bold text-[#FAF8F5] leading-tight mb-4"
              >
                Te Așteptăm la Beta Optic Outlet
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
                    <p className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                      Oftalmologie - Optometrie - Optică medicală - Outlet
                    </p>
                  </div>

                  <address className="not-italic space-y-5 sm:space-y-6 text-sm text-[#FAF8F5]/90">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold uppercase tracking-wider text-[#FAF8F5]/60 mb-1">
                          Adresă Outlet
                        </strong>
                        <span className="font-bold">Strada Paris 2a, 300003 Timișoara</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold uppercase tracking-wider text-[#FAF8F5]/60 mb-1">
                          Program Programări & Consult
                        </strong>
                        <div className="grid grid-cols-[auto_auto_1fr] gap-x-1.5 gap-y-0.5 tabular-nums font-bold">
                          <span className="whitespace-nowrap">Luni - Vineri</span>
                          <span aria-hidden="true">:</span>
                          <span>10:00 - 18:00</span>
                          <span className="whitespace-nowrap">Sâmbătă - Duminică</span>
                          <span aria-hidden="true">:</span>
                          <span>Închis</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F5]/10 flex items-center justify-center text-[#C5A059] flex-none">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold uppercase tracking-wider text-[#FAF8F5]/60 mb-1">
                          Telefon & WhatsApp
                        </strong>
                        <a
                            href="tel:+40748241952"
                            className="inline-flex items-center min-h-[44px] md:inline md:min-h-0 -my-2 md:my-0 py-2 md:py-0 font-bold hover:text-[#C5A059] transition-colors"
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
              {/* Ascuns temporar din footer (pagina /politica-de-confidentialitate rămâne activă) */}
              {/*
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-wider text-[#FAF8F5]/60">
                <a href="/politica-de-confidentialitate" className="hover:text-[#C5A059] transition-colors">
                  Politică de Confidențialitate (GDPR)
                </a>
              </div>
              */}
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

        {/* Outlet Offers Modal (triggered by top-right Oferte button) */}
        <AnimatePresence>
          {activeOfferTab && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveOfferTab(null)}
                className="fixed inset-0 bg-[#172554]/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl bg-[#FAF8F5] text-[#172554] rounded-3xl shadow-2xl overflow-hidden border border-[#E5DEC9] my-auto z-10 max-h-[92dvh] md:max-h-[92vh] flex flex-col"
              >
                {/* Modal Header */}
                <div className="px-5 sm:px-8 py-4 sm:py-5 bg-[#F4EFE6] border-b border-[#E5DEC9] flex flex-col gap-3 sm:gap-4 flex-none">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs uppercase tracking-widest font-bold text-[#C5A059] flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        Beta Optic Outlet Timișoara
                      </span>
                      <h3 className="serif-title text-2xl sm:text-3xl font-bold text-[#172554]">
                        Oferte Outlet
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveOfferTab(null)}
                      className="w-11 h-11 md:w-10 md:h-10 shrink-0 rounded-full border border-[#172554]/20 bg-[#FAF8F5] text-[#172554] flex items-center justify-center hover:bg-[#172554] hover:text-[#FAF8F5] transition-all cursor-pointer"
                      aria-label="Închide modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Category Tabs (afișate automat când sunt minim 2 categorii active) */}
                  {OUTLET_OFFER_MENU_ITEMS.length > 1 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#FAF8F5] border border-[#E5DEC9]">
                      {OUTLET_OFFER_MENU_ITEMS.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeOfferTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveOfferTab(tab.id)}
                            className={`relative flex items-center justify-center gap-2 py-2.5 px-3 min-h-[44px] sm:min-h-0 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                              isActive
                                ? 'bg-[#172554] text-[#FAF8F5] shadow-sm'
                                : 'text-[#172554]/75 hover:text-[#172554] hover:bg-[#F4EFE6]/70'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0 text-[#C5A059]" />
                            <span className="truncate">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-10 overflow-y-auto flex-1">
                  <motion.div
                    key={activeOfferTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`p-6 sm:p-8 rounded-2xl border text-center space-y-4 ${
                      activeOfferTab === 'luna'
                        ? 'bg-[#172554] border-[#172554] text-[#FAF8F5]'
                        : 'bg-[#F4EFE6] border-[#E5DEC9] text-[#172554]'
                    }`}
                  >
                    {activeOfferTab === 'luna' ? (
                      <>
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 text-[#FAF8F5] text-xs font-bold uppercase tracking-widest">
                          <Gift className="w-3.5 h-3.5 text-[#C5A059]" />
                          <span>{OUTLET_MONTHLY_OFFER.badge}</span>
                        </div>
                        <h4 className="serif-title text-2xl sm:text-3xl font-bold text-[#FAF8F5] leading-tight">
                          {OUTLET_MONTHLY_OFFER.title}
                        </h4>
                        <p className="text-sm sm:text-base text-[#FAF8F5]/85 leading-relaxed max-w-lg mx-auto">
                          {OUTLET_MONTHLY_OFFER.description}
                        </p>
                        <div className="pt-2">
                          <a
                            href={OUTLET_MONTHLY_OFFER.phoneHref}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#FAF8F5] text-[#172554] hover:bg-[#C5A059] font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                          >
                            <Phone className="w-4 h-4 shrink-0" />
                            <span>Programează-te: {OUTLET_MONTHLY_OFFER.phoneDisplay}</span>
                          </a>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E5DEC9] flex items-center justify-center mx-auto text-[#C5A059]">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <h4 className="serif-title text-2xl sm:text-3xl font-bold text-[#172554] leading-tight">
                          {OUTLET_WEEKLY_OFFER_FALLBACK.title}
                        </h4>
                        <p className="text-sm sm:text-base text-[#172554]/80 leading-relaxed max-w-lg mx-auto">
                          {OUTLET_WEEKLY_OFFER_FALLBACK.description}
                        </p>
                      </>
                    )}
                  </motion.div>
                </div>

                {/* Modal Footer */}
                <div className="px-5 sm:px-8 py-4 bg-[#F4EFE6] border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3 flex-none text-xs text-[#172554]/70">
                  <span>Beta Optic Outlet Timișoara — Str. Paris nr. 2a</span>
                  <button
                    type="button"
                    onClick={() => setActiveOfferTab(null)}
                    className="px-6 py-2.5 md:py-2 min-h-[44px] md:min-h-0 rounded-full bg-[#172554] text-[#FAF8F5] uppercase tracking-wider font-bold hover:bg-[#C5A059] hover:text-[#172554] transition-all cursor-pointer"
                  >
                    Închide
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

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
                    {lightboxImage.type === 'video' ? (
                      <video
                        key={lightboxImage.id}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        poster={lightboxImage.poster}
                        aria-label={lightboxImage.title}
                        className="w-full max-h-[70dvh] md:max-h-[75vh] object-contain"
                      >
                        <source src={lightboxImage.src} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                          src={lightboxImage.src}
                          alt={lightboxImage.title}
                          className="w-full max-h-[70dvh] md:max-h-[75vh] object-contain"
                      />
                    )}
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