import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, Glasses, Disc, Ruler, Sliders, Wrench, CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/opticData';
import { MobileCarouselGrid } from './CardCarousel';
import optotipDesktopProcess from '../assets/optotip/optotip-desktop-process.webp';
import optotipMobile0 from '../assets/optotip/optotip-mobile-step-0.webp';
import optotipMobile1 from '../assets/optotip/optotip-mobile-step-1.webp';
import optotipMobile2 from '../assets/optotip/optotip-mobile-step-2.webp';
import optotipMobile3 from '../assets/optotip/optotip-mobile-step-3.webp';
import optotipMobile4 from '../assets/optotip/optotip-mobile-step-4.webp';
import optotipMobile5 from '../assets/optotip/optotip-mobile-step-5.webp';
import optotipMobile6 from '../assets/optotip/optotip-mobile-step-6.webp';

// Map string icon names to Lucide icons
const iconMap = {
  Activity: Activity,
  Glasses: Glasses,
  Disc: Disc,
  Ruler: Ruler,
  Sliders: Sliders,
  Wrench: Wrench,
  CheckCircle2: CheckCircle2,
};

// Pre-rendered retina WebP frames (step 0 = blurred -> step 6 = razor sharp):
// 100% pixel-identical across iOS & Android and zero repeated brand text in HTML/DOM.
const MOBILE_OPTOTIP_FRAMES = [
  optotipMobile0,
  optotipMobile1,
  optotipMobile2,
  optotipMobile3,
  optotipMobile4,
  optotipMobile5,
  optotipMobile6,
];

/**
 * Mobile-only Interactive Focus Optotip (Pre-rendered Retina WebP frames):
 * - Scales identically on 360px / 390px / 414px / 430px viewports
 * - Sharpens progressively as the user swipes/clicks from Step 01 -> Step 07
 * - Pure decorative graphics (alt="" + aria-hidden) so crawlers & screen readers see zero repetition
 */
function MobileInteractiveOptotip({ activeStep, totalSteps }) {
  const clampedStep = Math.min(MOBILE_OPTOTIP_FRAMES.length - 1, Math.max(0, activeStep));
  const isFinalStep = clampedStep === totalSteps - 1;

  return (
    <div className="md:hidden -mx-4 mb-5 px-2 text-center select-none" aria-hidden="true">
      <div className="w-full max-w-[390px] mx-auto">
        <div className="relative w-full aspect-[390/106] overflow-hidden">
          {MOBILE_OPTOTIP_FRAMES.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt=""
              width="780"
              height="212"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-contain pointer-events-none transition-opacity duration-300 ease-out ${
                idx === clampedStep ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        <div className="mt-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-bold text-[#8A6928]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
          <span>
            {isFinalStep
              ? `Claritate optimă — pas ${clampedStep + 1} / ${totalSteps}`
              : `Claritate pas ${clampedStep + 1} / ${totalSteps}`}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProcessTimelineSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="proces" className="relative py-16 px-4 md:px-12 w-full overflow-hidden bg-[#FAF8F5] border-t border-[#172554]/10">
      
      {/* Desktop-only Decorative Eye Chart Graphic (pure WebP, zero text repetition in DOM) */}
      <div aria-hidden="true" className="hidden md:flex absolute inset-0 pointer-events-none overflow-hidden items-start justify-center pt-40 pb-16">
        <img
          src={optotipDesktopProcess}
          alt=""
          width="1440"
          height="1800"
          loading="lazy"
          decoding="async"
          className="w-full max-w-[1440px] h-auto object-top select-none"
        />
      </div>

      {/* Section Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-xs font-bold uppercase tracking-widest mb-4 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Standardul Beta Optic</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="serif-title text-2xl sm:text-4xl md:text-5xl font-bold text-[#172554] leading-tight mb-4"
          >
            „Împreună vom selecta ramele care îți subliniază personalitatea"
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#172554]/70 text-sm sm:text-base md:text-lg font-normal max-w-2xl mx-auto"
          >
            Descoperă cei 7 pași meticuloși prin care transformăm nevoile tale vizuale într-o piesă optică perfect personalizată.
          </motion.p>
        </div>

        {/* Mobile-only Interactive Focus Optotip (synced with active carousel step 01 -> 07) */}
        <MobileInteractiveOptotip activeStep={activeStep} totalSteps={PROCESS_STEPS.length} />

        {/* Single DOM Tree: Horizontal Swipe Carousel on Mobile (<md), Alternating Vertical Timeline on Desktop (md+) */}
        <div className="relative">
          {/* Center vertical line — visible on md+ */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#172554]/5 via-[#172554]/25 to-[#172554]/5 -translate-x-1/2" />

          <MobileCarouselGrid
            desktopClassName="md:flex md:flex-col md:gap-10"
            label="Cei 7 pași către o viziune mai bună"
            onActiveIndexChange={setActiveStep}
          >
            {PROCESS_STEPS.map((step, idx) => {
              const IconComp = iconMap[step.icon] || Activity;
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={step.number}
                  className={`relative flex items-stretch ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Center dot connector — desktop only */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center">
                    <div className="w-5 h-5 rounded-full border-[3px] border-[#172554] bg-[#FAF8F5] shadow-md" />
                  </div>

                  <div
                    className={`w-full ${
                      isLeft
                        ? 'md:w-1/2 md:pr-12 md:flex md:justify-end'
                        : 'md:w-1/2 md:pl-12 md:flex md:justify-start'
                    }`}
                  >
                    <div className="w-full md:max-w-md h-full">
                      <TimelineCard step={step} idx={idx} IconComp={IconComp} />
                    </div>
                  </div>
                </div>
              );
            })}
          </MobileCarouselGrid>
        </div>
        
      </div>
    </section>
  );
}

/** Reusable timeline card component — solid opaque surface so background never bleeds through */
function TimelineCard({ step, idx, IconComp }) {
  return (
    <div className="h-full p-5 rounded-2xl bg-[#F4EFE6] border border-[#E5DEC9] shadow-xs hover:shadow-md hover:border-[#172554]/30 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
      
      {/* Top Step Badge & Icon */}
      <div className="flex items-center justify-between mb-4 relative">
        {/* Step Circle */}
        <div className="w-11 h-11 rounded-2xl bg-[#172554] text-[#FAF8F5] flex items-center justify-center shadow-md group-hover:scale-105 group-hover:bg-[#C5A059] group-hover:text-[#172554] transition-all duration-300">
          <IconComp className="w-7 h-7 stroke-[1.5]" />
        </div>

        {/* Step Number */}
        <span className="serif-title text-3xl font-bold text-[#172554]/30 group-hover:text-[#172554] transition-colors">
          {step.number}
        </span>
      </div>

      {/* Content */}
      <div>
        <h3 className="serif-title text-2xl font-bold text-[#172554] mb-3 group-hover:text-[#172554] transition-colors">
          {step.title}
        </h3>
        <p className="text-[#172554]/80 text-sm leading-relaxed font-normal">
          {step.description}
        </p>
      </div>

      {/* Progress indicator bar inside card */}
      <div className="w-full h-1 bg-[#172554]/10 rounded-full mt-6 overflow-hidden">
        <div 
          className="h-full bg-[#172554] group-hover:bg-[#C5A059] transition-all duration-500"
          style={{ width: `${((idx + 1) / 7) * 100}%` }}
        />
      </div>
    </div>
  );
}
