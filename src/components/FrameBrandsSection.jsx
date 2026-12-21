import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Grid, Gem, Sun } from 'lucide-react';
import { FRAME_BRANDS_MAIN, SUNGLASS_BRANDS_MAIN, FRAME_BRANDS_EXTRA } from '../data/opticData';
import BrandLogo from './BrandLogo';
import { MobileCarouselGrid } from './CardCarousel';

// Renders a featured brand card (shared by eyeglasses and sunglasses grids)
const renderBrandCard = (brand, index) => {
  const isFullWidth = brand.fullWidth || brand.id === "silhouette";
  const isHalfWidth = brand.halfWidth || brand.id === "oliver-peoples" || brand.id === "bottega-veneta";
  const isWide = brand.featured || brand.id === "brunello-cucinelli" || brand.id === "henry-jullien";

  let colSpanClass = 'md:col-span-3 lg:col-span-2';
  if (isFullWidth) {
    colSpanClass = 'md:col-span-6 lg:col-span-6';
  } else if (isHalfWidth) {
    colSpanClass = 'md:col-span-3 lg:col-span-3';
  } else if (isWide) {
    colSpanClass = 'md:col-span-6 lg:col-span-4';
  }

  return (
      <motion.div
          key={brand.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
          className={`p-6 sm:p-9 rounded-3xl bg-[#F4EFE6]/90 border border-[#E5DEC9] shadow-xs hover:shadow-xl hover:border-[#172554]/30 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${colSpanClass}`}
      >
        {/* Subtle background letter mark */}
        <div aria-hidden="true" className="absolute -right-6 -bottom-6 opacity-5 text-[#172554] pointer-events-none font-serif text-9xl uppercase font-bold">
          {brand.name[0]}
        </div>

        <div>
          <div className="flex max-sm:items-start items-center justify-between max-sm:gap-2 mb-4">
        <span className="px-3 py-1 rounded-2xl sm:rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#172554] text-[#FAF8F5]">
          {brand.tagline}
        </span>
            <Gem className="w-4 h-4 text-[#C5A059] max-sm:shrink-0 max-sm:mt-1" />
          </div>

          <h3 className="serif-title text-3xl font-bold text-[#172554] mb-2 group-hover:text-[#172554] transition-colors">
            {brand.name}
          </h3>

          <p className="text-xs font-bold text-[#172554]/65 uppercase tracking-wider mb-5 sm:mb-6 flex max-sm:flex-wrap items-center gap-1">
            <span>Materiale:</span> {brand.materials}
          </p>

          <p className="text-[#172554]/85 text-sm sm:text-base leading-relaxed font-normal">
            {brand.text}
          </p>
        </div>

      </motion.div>
  );
};

export default function FrameBrandsSection({ onOpenExtraFrames }) {
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    const track = carouselRef.current;
    if (!track) return;
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      const cards = track.querySelectorAll('[data-brand-card]');
      if (cards.length === 0) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      const delta = direction === 'left' ? -1 : 1;
      const targetIdx = (closestIdx + delta + cards.length) % cards.length;
      const targetCard = cards[targetIdx];
      const left = targetCard.offsetLeft - (track.clientWidth - targetCard.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      return;
    }
    const { scrollLeft, clientWidth } = track;
    const scrollAmount = clientWidth * 0.6;
    track.scrollTo({
      left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
      <section className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-16 w-full bg-[#FAF8F5] text-[#172554] border-t border-[#172554]/10">
        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 md:mb-20">
           

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="serif-title text-3xl sm:text-6xl font-bold text-[#172554] leading-tight mb-4"
            >
              Branduri Rame de Ochelari
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-[#172554]/75 text-sm sm:text-base md:text-lg font-normal"
            >
              Rame alese pentru personalitate, rigoare inginerească și nobilimea materialelor.
            </motion.p>
          </div>

          {/* Main Featured Frame Brands Grid (Horizontal Swipe on Mobile, 6-Col Grid on Desktop) */}
          <MobileCarouselGrid
            desktopClassName="md:grid md:grid-cols-6 md:gap-8"
            wrapperClassName="mb-10 sm:mb-16"
            label="Branduri rame de vedere"
          >
            {FRAME_BRANDS_MAIN.map((brand, index) => renderBrandCard(brand, index))}
          </MobileCarouselGrid>

          {/* Divider: Eyeglasses vs. Sunglasses */}
          <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 sm:gap-6 mb-10 sm:mb-16"
              role="separator"
              aria-label="Ochelari de Soare"
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#172554]/20 to-[#172554]/30" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-xs font-bold uppercase tracking-widest whitespace-nowrap">
              <Sun className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Ochelari de Soare</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#172554]/20 to-[#172554]/30" />
          </motion.div>

          {/* Sunglasses Brands Grid (Horizontal Swipe on Mobile, 6-Col Grid on Desktop) */}
          <MobileCarouselGrid
            desktopClassName="md:grid md:grid-cols-6 md:gap-8"
            wrapperClassName="mb-12 sm:mb-20"
            label="Branduri ochelari de soare"
          >
            {SUNGLASS_BRANDS_MAIN.map((brand, index) => renderBrandCard(brand, index))}
          </MobileCarouselGrid>

          {/* Secondary Frame Brands Minimalist Horizontal Carousel */}
          <div className="p-5 sm:p-8 rounded-3xl bg-[#F4EFE6] border border-[#E5DEC9]">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="serif-title text-xl sm:text-2xl font-bold text-[#172554]">
                  Alte Branduri de Rame Premium
                </h3>
                <p className="text-sm md:text-xs text-[#172554]/70">
                  Case de design internaționale disponibile pentru probă fizică
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                    onClick={() => scrollCarousel('left')}
                    className="w-11 h-11 md:w-9 md:h-9 rounded-full border border-[#172554]/20 bg-[#FAF8F5] flex items-center justify-center hover:bg-[#172554] hover:text-[#FAF8F5] transition-all cursor-pointer"
                    aria-label="Carusel anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                    onClick={() => scrollCarousel('right')}
                    className="w-11 h-11 md:w-9 md:h-9 rounded-full border border-[#172554]/20 bg-[#FAF8F5] flex items-center justify-center hover:bg-[#172554] hover:text-[#FAF8F5] transition-all cursor-pointer"
                    aria-label="Carusel următor"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Drag/Scroll Carousel */}
            <ul
                ref={carouselRef}
                className="relative flex items-center gap-3 md:gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth max-md:snap-x max-md:snap-mandatory cursor-grab active:cursor-grabbing list-none"
            >
              <li aria-hidden="true" className="md:hidden shrink-0 w-[calc(6%-0.75rem)]" />
              {FRAME_BRANDS_EXTRA.map((item, i) => (
                  <li
                      key={i}
                      data-brand-card
                      className="flex-none max-md:w-[88%] max-md:snap-center md:min-w-[265px] p-4 rounded-xl bg-[#FAF8F5] border border-[#172554]/10 hover:border-[#172554]/30 transition-all flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="serif-title text-lg font-bold text-[#172554] block">{item.name}</span>
                      <span className="text-[11px] text-[#172554]/60 block">{item.origin}</span>
                    </div>
                    <BrandLogo name={item.name} />
                  </li>
              ))}
              <li aria-hidden="true" className="md:hidden shrink-0 w-[calc(6%-0.75rem)]" />
            </ul>

            {/* See More Button triggering Modal Grid */}
            <div className="mt-6 pt-4 border-t border-[#172554]/10 flex justify-center">
              <button
                  onClick={onOpenExtraFrames}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] md:min-h-0 rounded-full bg-[#172554] text-[#FAF8F5] font-bold text-xs uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#172554] transition-all shadow-sm group cursor-pointer"
              >
                <Grid className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Vezi Toate Ramele Disponibile</span>
              </button>
            </div>
          </div>

        </div>
      </section>
  );
}