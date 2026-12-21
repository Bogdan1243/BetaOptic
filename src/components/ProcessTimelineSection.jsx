import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, Glasses, Disc, Ruler, Sliders, Wrench, CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/opticData';
import { MobileCarouselGrid } from './CardCarousel';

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

// Pre-computed SVG user-space blur steps (0 = blurred at Step 01 -> 6 = razor sharp at Step 07)
// Static SVG filters guarantee identical rendering & reliable repaints across iOS Safari and Android Chrome.
const MOBILE_FOCUS_LEVELS = [
  { primaryBlur: 2.6, secondaryBlur: 3.4, primaryOpacity: 0.42, secondaryOpacity: 0.30 },
  { primaryBlur: 2.15, secondaryBlur: 2.9, primaryOpacity: 0.44, secondaryOpacity: 0.31 },
  { primaryBlur: 1.7, secondaryBlur: 2.4, primaryOpacity: 0.46, secondaryOpacity: 0.33 },
  { primaryBlur: 1.25, secondaryBlur: 1.9, primaryOpacity: 0.48, secondaryOpacity: 0.34 },
  { primaryBlur: 0.8, secondaryBlur: 1.4, primaryOpacity: 0.50, secondaryOpacity: 0.36 },
  { primaryBlur: 0.4, secondaryBlur: 0.9, primaryOpacity: 0.53, secondaryOpacity: 0.38 },
  { primaryBlur: 0, secondaryBlur: 0.35, primaryOpacity: 0.58, secondaryOpacity: 0.40 },
];

/**
 * Mobile-only Interactive Focus Optotip (SVG with fixed viewBox):
 * - Scales identically on 360px / 390px / 414px / 430px viewports (no system-font or DPR drift)
 * - Sharpens progressively as the user moves from Step 01 -> Step 07
 */
function MobileInteractiveOptotip({ activeStep, totalSteps }) {
  const clampedStep = Math.min(MOBILE_FOCUS_LEVELS.length - 1, Math.max(0, activeStep));
  const level = MOBILE_FOCUS_LEVELS[clampedStep];
  const isFinalStep = clampedStep === totalSteps - 1;

  return (
    <div className="md:hidden -mx-4 mb-5 px-2 text-center select-none" aria-hidden="true">
      <div className="w-full max-w-[390px] mx-auto">
        <svg
          viewBox="0 0 390 106"
          className="w-full h-auto block overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {MOBILE_FOCUS_LEVELS.map((cfg, idx) => (
              <React.Fragment key={idx}>
                {cfg.primaryBlur > 0 && (
                  <filter id={`optotip-p-${idx}`} x="-10%" y="-30%" width="120%" height="160%">
                    <feGaussianBlur stdDeviation={cfg.primaryBlur} />
                  </filter>
                )}
                {cfg.secondaryBlur > 0 && (
                  <filter id={`optotip-s-${idx}`} x="-10%" y="-30%" width="120%" height="160%">
                    <feGaussianBlur stdDeviation={cfg.secondaryBlur} />
                  </filter>
                )}
              </React.Fragment>
            ))}
            <radialGradient id="optotip-mobile-vig" cx="50%" cy="48%" r="54%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="76%" stopColor="white" stopOpacity="0.92" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="optotip-mobile-mask">
              <rect width="390" height="106" fill="url(#optotip-mobile-vig)" />
            </mask>
          </defs>

          <g
            mask="url(#optotip-mobile-mask)"
            fill="#172554"
            fontFamily="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif"
            fontWeight="700"
            textAnchor="middle"
          >
            <text
              x="195"
              y="40"
              fontSize="33"
              letterSpacing="6"
              fillOpacity={level.primaryOpacity}
              filter={level.primaryBlur > 0 ? `url(#optotip-p-${clampedStep})` : undefined}
            >
              BETA OPTIC
            </text>
            <text
              x="195"
              y="70"
              fontSize="15.5"
              letterSpacing="3"
              fillOpacity={level.secondaryOpacity}
              filter={level.secondaryBlur > 0 ? `url(#optotip-s-${clampedStep})` : undefined}
            >
              BETA OPTIC &#160;&#160; BETA OPTIC
            </text>
            <text
              x="195"
              y="93"
              fontSize="10.5"
              letterSpacing="1.8"
              fillOpacity={Math.max(0.22, level.secondaryOpacity - 0.06)}
              filter={level.secondaryBlur > 0 ? `url(#optotip-s-${clampedStep})` : undefined}
            >
              BETA OPTIC &#160; BETA OPTIC &#160; BETA OPTIC
            </text>
          </g>
        </svg>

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
      
      {/* Desktop-only Background Visual: "BETA OPTIC" Eye Chart with Progressive Blur — fills full vertical timeline */}
      <div aria-hidden="true" className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden opacity-[0.5]">
        {/* The "Light Box" Backlight Effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[85%] max-w-3xl h-[75%] bg-white/70 blur-[80px] rounded-full" />
        </div>

        {/* Desktop Eye Chart Rows */}
        <div className="relative z-10 select-none text-center w-full h-full flex flex-col justify-between py-80">
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.3em] leading-none whitespace-nowrap" style={{ filter: 'blur(0px)' }}>
            <span className="md:text-8xl lg:text-7xl">BETA OPTIC</span>
          </div>
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.25em] leading-none whitespace-nowrap" style={{ filter: 'blur(0.6px)' }}>
            <span className="md:text-6xl lg:text-6xl">BETA OPTIC &nbsp;&nbsp; BETA OPTIC</span>
          </div>
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.2em] leading-none whitespace-nowrap" style={{ filter: 'blur(1.2px)' }}>
            <span className="md:text-5xl lg:text-5xl">BETA OPTIC &nbsp;&nbsp; BETA OPTIC &nbsp;&nbsp; BETA OPTIC</span>
          </div>
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.18em] leading-none whitespace-nowrap" style={{ filter: 'blur(2px)' }}>
            <span className="md:text-4xl lg:text-4xl">BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC</span>
          </div>
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.15em] leading-none whitespace-nowrap" style={{ filter: 'blur(2.5px)' }}>
            <span className="md:text-3xl lg:text-3xl">BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC</span>
          </div>
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.12em] leading-none whitespace-nowrap" style={{ filter: 'blur(2.7px)' }}>
            <span className="md:text-2xl lg:text-2xl">BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC</span>
          </div>
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.1em] leading-none whitespace-nowrap" style={{ filter: 'blur(2.9px)' }}>
            <span className="md:text-xl lg:text-xl">BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC</span>
          </div>
          <div className="font-[Arial,sans-serif] font-bold text-[#172554] tracking-[0.08em] leading-none whitespace-nowrap" style={{ filter: 'blur(3.2px)' }}>
            <span className="md:text-lg lg:text-xl">BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC &nbsp; BETA OPTIC</span>
          </div>
        </div>
        {/* Soft vignette overlay for blending edges */}
        <div className="absolute inset-0 bg-radial from-transparent via-[#FAF8F5]/40 to-[#FAF8F5]" />
      </div>

      {/* Section Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#172554]/15 bg-[#F4EFE6] text-[#172554] text-xs uppercase tracking-widest mb-4 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Standardul Beta Optic</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="serif-title text-2xl sm:text-4xl md:text-5xl font-semibold text-[#172554] leading-tight mb-4"
          >
            <span className="sr-only">
              Optică Medicală și Consult Oftalmologic în Timișoara — Alegerea Ramelor și Lentilelor de Ochelari:{' '}
            </span>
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
        <h3 className="serif-title text-2xl font-semibold text-[#172554] mb-3 group-hover:text-[#172554] transition-colors">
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
