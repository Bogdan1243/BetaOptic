import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Check, Gift, Calendar } from 'lucide-react';
import { ATELIER_GALLERY, FRAME_BRANDS_EXTRA } from '../data/opticData';
import BrandLogo from './BrandLogo';

const VIDEO_POSTER_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'/%3E";

// Extended frame brands grid content for modal
const ALL_FRAME_BRANDS_GRID = [
  { name: "Brunello Cucinelli", origin: "Italia", category: "Haute Lunetterie", material: "Corn Natural & Titan" },
  { name: "Linda Farrow", origin: "Marea Britanie", category: "Piese de Moștenire", material: "Acetat Japonez & Aur 22K" },
  { name: "Blackfin", origin: "Italia", category: "Minimalism Arhitectural", material: "Titan Pur Dolomiți" },
  { name: "Alain Mikli", origin: "Franța", category: "Design Artistic", material: "Acetați Exclusivi" },
  { name: "Charmant", origin: "Japonia", category: "Inginerie Anatomică", material: "Excellence Titanium" },
  { name: "Henry Jullien", origin: "Franța", category: "Artizanat Istoric Francez", material: "Aur Dublat Laminat & Titan" },
  { name: "Charriol", origin: "Elveția", category: "Eleganță Elvețiană", material: "Cablu din Oțel Nobil & Aur 22K" },
  { name: "Silhouette", origin: "Austria", category: "Minimalism Ultra-Ușor", material: "Titan High-Tech & Polimer SPX®+" },
  { name: "Oliver Peoples", origin: "SUA", category: "Vintage Elegance", material: "Acetat Clasic & Titan" },
  { name: "Bottega Veneta", origin: "Italia", category: "Haute Couture Italiană", material: "Acetat Sculptat & Metal Aurit" },
  { name: "Miu Miu", origin: "Italia", category: "Avangardă Chic", material: "Acetat Sculptural & Cristale" },
  { name: "Oakley", origin: "SUA", category: "Performanță Sportivă", material: "O-Matter & Aliaje C-5" },
  { name: "Maui Jim", origin: "SUA", category: "Claritate Polarizată", material: "Lentile PolarizedPlus2® & Titan" },
  ...FRAME_BRANDS_EXTRA.map(f => ({
    ...f,
    category: f.category || "Colecții Premium Internaționale",
    material: f.material || "Materiale Nobiliare"
  }))
];

function useLockBodyScroll(isOpen) {
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);
}

export function AtelierGalleryModal({ isOpen, onClose }) {
  useLockBodyScroll(isOpen);
  if (!isOpen) return null;

  return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#172554]/80 backdrop-blur-md"
          />

          {/* Modal Window */}
          <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl bg-[#FAF8F5] text-[#172554] rounded-3xl shadow-2xl overflow-hidden border border-[#E5DEC9] my-auto z-10 max-h-[90dvh] md:max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-8 py-5 sm:py-6 bg-[#F4EFE6] border-b border-[#E5DEC9] flex items-center justify-between gap-3 flex-none">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[#C5A059] block mb-1">Galerie Atelier Beta Optic</span>
                <h3 className="serif-title text-xl sm:text-3xl font-bold text-[#172554]">Echipamente & Măiestrie Artizanală</h3>
              </div>
              <button
                  onClick={onClose}
                  className="w-11 h-11 md:w-10 md:h-10 shrink-0 rounded-full border border-[#172554]/20 bg-[#FAF8F5] text-[#172554] flex items-center justify-center hover:bg-[#172554] hover:text-[#FAF8F5] transition-all cursor-pointer"
                  aria-label="Închide modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Gallery Grid */}
            <div className="p-5 sm:p-8 overflow-y-auto space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {ATELIER_GALLERY.map((item, idx) => (
                    <div key={idx} className="rounded-2xl overflow-hidden bg-[#172554] border border-[#E5DEC9] group shadow-xs">

                      {/* Media fills the whole card (Video or Image), no overlays/text */}
                      <div className="relative aspect-[4/3] overflow-hidden">
                        {item.type === 'video' ? (
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                preload="metadata"
                                poster={VIDEO_POSTER_SVG}
                                aria-label={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            >
                              {item.mobileVideo && (
                                <source src={item.mobileVideo} type="video/mp4" media="(max-width: 767px)" />
                              )}
                              <source src={item.image} type="video/mp4" />
                            </video>
                        ) : (
                            <img
                                src={item.image}
                                srcSet={item.srcSet}
                                sizes={item.sizes}
                                alt={item.title}
                                width="1200"
                                height="800"
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        )}
                      </div>
                    </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-8 py-4 bg-[#F4EFE6] border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3 flex-none text-xs text-[#172554]/70">
              <span>Standarde de montaj conform directivelor europene ISO 8980</span>
              <button
                  onClick={onClose}
                  className="px-6 py-2.5 md:py-2 min-h-[44px] md:min-h-0 rounded-full bg-[#172554] text-[#FAF8F5] uppercase tracking-wider font-semibold hover:bg-[#C5A059] hover:text-[#172554] transition-all cursor-pointer"
              >
                Închide Galeria
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
  );
}

export function ExtraFramesModal({ isOpen, onClose }) {
  useLockBodyScroll(isOpen);
  if (!isOpen) return null;

  return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#172554]/80 backdrop-blur-md"
          />

          <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl bg-[#FAF8F5] text-[#172554] rounded-3xl shadow-2xl overflow-hidden border border-[#E5DEC9] my-auto z-10 max-h-[90dvh] md:max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-8 py-5 sm:py-6 bg-[#F4EFE6] border-b border-[#E5DEC9] flex items-center justify-between gap-3 flex-none">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[#C5A059] block mb-1">Catalog Rame Premium</span>
                <h3 className="serif-title text-xl sm:text-3xl font-bold text-[#172554]">Portofoliul Integrat de Rame & Ochelari</h3>
              </div>
              <button
                  onClick={onClose}
                  className="w-11 h-11 md:w-10 md:h-10 shrink-0 rounded-full border border-[#172554]/20 bg-[#FAF8F5] text-[#172554] flex items-center justify-center hover:bg-[#172554] hover:text-[#FAF8F5] transition-all cursor-pointer"
                  aria-label="Închide modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid Layout */}
            <div className="p-5 sm:p-8 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {ALL_FRAME_BRANDS_GRID.map((f, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-[#F4EFE6] border border-[#E5DEC9] hover:border-[#172554]/30 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-[#172554] text-[#FAF8F5]">
                        {f.origin}
                      </span>
                          <BrandLogo name={f.name} />
                        </div>
                        <h4 className="serif-title text-2xl font-bold text-[#172554] mb-1">{f.name}</h4>
                        <p className="text-xs text-[#172554]/70 mb-2 font-medium">{f.category}</p>
                        <p className="text-xs text-[#172554]/80 font-light">Materiale: {f.material}</p>
                        {f.desc && <p className="text-xs text-[#172554]/80 leading-relaxed mt-2">{f.desc}</p>}
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#172554]/10 text-[11px] text-[#C5A059] font-semibold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>Disponibil pentru probă în showroom</span>
                      </div>
                    </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-8 py-4 bg-[#F4EFE6] border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3 flex-none text-xs text-[#172554]/70">
              <span>Serviciu gratuit de ajustare anatomică a ramelor</span>
              <button
                  onClick={onClose}
                  className="px-6 py-2.5 md:py-2 min-h-[44px] md:min-h-0 rounded-full bg-[#172554] text-[#FAF8F5] uppercase tracking-wider font-semibold hover:bg-[#C5A059] hover:text-[#172554] transition-all cursor-pointer"
              >
                Închide Catalogul
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
  );
}

const OFFER_TABS = [
  { id: 'saptamana', label: 'Oferta săptămânii', icon: Calendar },
  { id: 'luna', label: 'Oferta lunii', icon: Gift },
];

const OFFERS_ANNOUNCEMENT_TITLE = 'Aici veți găsi oferta săptămânii / oferta lunii';
const OFFERS_ANNOUNCEMENT_MESSAGE =
  'În acest moment nu există oferte active. Secțiunea va fi actualizată pe măsură ce vor fi disponibile noi oferte.';

export function ActiveOffersSection() {
  return (
    <section
      id="oferte"
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-16 w-full bg-[#FAF8F5] text-[#172554] border-t border-[#172554]/10"
    >
      <div className="max-w-4xl mx-auto">
        <div className="p-8 sm:p-12 md:p-14 rounded-3xl bg-[#F4EFE6]/90 border border-[#E5DEC9] shadow-xs text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#172554]/15 bg-[#FAF8F5] text-[#172554] text-xs uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Oferte Beta Optic</span>
          </div>

          <h2 className="serif-title text-3xl sm:text-5xl font-semibold text-[#172554] leading-tight">
            {OFFERS_ANNOUNCEMENT_TITLE}
            <span className="sr-only"> — Beta Optic Timișoara</span>
          </h2>

          <p className="text-[#172554]/75 text-sm sm:text-base md:text-lg font-normal max-w-2xl mx-auto leading-relaxed">
            {OFFERS_ANNOUNCEMENT_MESSAGE}
          </p>
        </div>
      </div>
    </section>
  );
}

export function OffersModal({ isOpen, activeTab = 'luna', onTabChange, onClose }) {
  const [selectedTab, setSelectedTab] = useState(activeTab || 'luna');
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (activeTab) {
      setSelectedTab(activeTab);
    }
  }, [activeTab, isOpen]);

  if (!isOpen) return null;

  const handleSelectTab = (tabId) => {
    setSelectedTab(tabId);
    if (onTabChange) onTabChange(tabId);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#172554]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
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
                <span className="text-xs uppercase tracking-widest font-semibold text-[#C5A059] flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Beta Optic Timișoara
                </span>
                <h3 className="serif-title text-2xl sm:text-3xl font-bold text-[#172554]">
                  Oferte
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-11 h-11 md:w-10 md:h-10 shrink-0 rounded-full border border-[#172554]/20 bg-[#FAF8F5] text-[#172554] flex items-center justify-center hover:bg-[#172554] hover:text-[#FAF8F5] transition-all cursor-pointer"
                aria-label="Închide modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Tabs: Oferta săptămânii / Oferta lunii */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#FAF8F5] border border-[#E5DEC9]">
              {OFFER_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = selectedTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`relative flex items-center justify-center gap-2 py-2.5 px-3 min-h-[44px] sm:min-h-0 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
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
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-10 overflow-y-auto flex-1">
            <motion.div
              key={selectedTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="p-6 sm:p-8 rounded-2xl bg-[#F4EFE6] border border-[#E5DEC9] text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E5DEC9] flex items-center justify-center mx-auto text-[#C5A059]">
                {selectedTab === 'saptamana' ? (
                  <Calendar className="w-5 h-5" />
                ) : (
                  <Gift className="w-5 h-5" />
                )}
              </div>

              <h4 className="serif-title text-2xl sm:text-3xl font-bold text-[#172554] leading-tight">
                {OFFERS_ANNOUNCEMENT_TITLE}
              </h4>

              <p className="text-sm sm:text-base text-[#172554]/80 leading-relaxed max-w-lg mx-auto">
                {OFFERS_ANNOUNCEMENT_MESSAGE}
              </p>
            </motion.div>
          </div>

          {/* Modal Footer */}
          <div className="px-5 sm:px-8 py-4 bg-[#F4EFE6] border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3 flex-none text-xs text-[#172554]/70">
            <span>Beta Optic Timișoara — Str. Lucian Blaga nr. 7</span>
            <button
              onClick={onClose}
              className="px-6 py-2.5 md:py-2 min-h-[44px] md:min-h-0 rounded-full bg-[#172554] text-[#FAF8F5] uppercase tracking-wider font-semibold hover:bg-[#C5A059] hover:text-[#172554] transition-all cursor-pointer"
            >
              Închide
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}