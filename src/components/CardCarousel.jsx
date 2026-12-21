import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PHONE_REGEX = /(\+40\s*7\d{2}\s*\d{3}\s*\d{3}|07\d{2}\s*\d{3}\s*\d{3})/g;

function renderTextWithPhoneLinks(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(PHONE_REGEX);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (idx % 2 === 1) {
      const digits = part.replace(/\s+/g, '');
      const telHref = digits.startsWith('+') ? `tel:${digits}` : `tel:+4${digits}`;
      return (
        <a
          key={idx}
          href={telHref}
          className="font-bold text-[#172554] underline decoration-[#C5A059] underline-offset-2 hover:text-[#C5A059] transition-colors whitespace-nowrap"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

export default function CardCarousel({
  cards = [],
  pageSize = 4,
  autoplayMs = 8000,
  label = 'Informații utile Beta Optic',
}) {
  const safePageSize = Math.max(1, pageSize);
  const pages = [];
  for (let i = 0; i < cards.length; i += safePageSize) {
    pages.push(cards.slice(i, i + safePageSize));
  }
  const totalPages = pages.length;

  const [state, setState] = useState({
    currentPage: 0,
    prevPage: null,
    direction: 1,
  });
  const [autoplayStopped, setAutoplayStopped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusInside, setHasFocusInside] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [mobileActiveCard, setMobileActiveCard] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const mobileTrackRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    setReducedMotion(motionQuery.matches);
    setIsMobileView(mobileQuery.matches);

    const handleMotionChange = (e) => setReducedMotion(e.matches);
    const handleMobileChange = (e) => setIsMobileView(e.matches);

    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleMotionChange);
      mobileQuery.addEventListener('change', handleMobileChange);
      return () => {
        motionQuery.removeEventListener('change', handleMotionChange);
        mobileQuery.removeEventListener('change', handleMobileChange);
      };
    } else if (motionQuery.addListener) {
      motionQuery.addListener(handleMotionChange);
      mobileQuery.addListener(handleMobileChange);
      return () => {
        motionQuery.removeListener(handleMotionChange);
        mobileQuery.removeListener(handleMobileChange);
      };
    }
  }, []);

  const scrollMobileToCard = useCallback(
    (targetIdx) => {
      const track = mobileTrackRef.current;
      if (!track || cards.length <= 1) return;
      const clamped = (targetIdx + cards.length) % cards.length;
      const cardEls = track.querySelectorAll('[data-carousel-card]');
      if (cardEls[clamped]) {
        const card = cardEls[clamped];
        const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
        track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
      setMobileActiveCard(clamped);
    },
    [cards.length]
  );

  const handleMobileScroll = useCallback(() => {
    if (!isMobileView || cards.length <= 1) return;
    const track = mobileTrackRef.current;
    if (!track) return;
    const cardEls = track.querySelectorAll('[data-carousel-card]');
    if (cardEls.length > 0) {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      cardEls.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setMobileActiveCard((prev) => (prev === closestIdx ? prev : closestIdx));
    }
  }, [isMobileView, cards.length]);

  const stepPage = useCallback(
    (delta, isUserAction) => {
      if (isMobileView && isUserAction) {
        setAutoplayStopped(true);
        scrollMobileToCard(mobileActiveCard + delta);
        return;
      }
      if (totalPages <= 1) return;
      if (isUserAction) {
        setAutoplayStopped(true);
      }
      setState((prev) => {
        const nextPage = (prev.currentPage + delta + totalPages) % totalPages;
        return {
          currentPage: nextPage,
          prevPage: prev.currentPage,
          direction: delta >= 0 ? 1 : -1,
        };
      });
    },
    [totalPages, isMobileView, mobileActiveCard, scrollMobileToCard]
  );

  const goToPage = useCallback(
    (targetPage, isUserAction) => {
      if (totalPages <= 1) return;
      if (isUserAction) {
        setAutoplayStopped(true);
      }
      setState((prev) => {
        if (targetPage === prev.currentPage) return prev;
        const direction = targetPage > prev.currentPage ? 1 : -1;
        return {
          currentPage: targetPage,
          prevPage: prev.currentPage,
          direction,
        };
      });
    },
    [totalPages]
  );

  useEffect(() => {
    if (typeof window === 'undefined' || isMobileView) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (
      !autoplayMs ||
      autoplayMs <= 0 ||
      totalPages <= 1 ||
      autoplayStopped ||
      isHovered ||
      hasFocusInside ||
      reducedMotion ||
      prefersReduced
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      stepPage(1, false);
    }, autoplayMs);

    return () => window.clearInterval(timer);
  }, [
    autoplayMs,
    totalPages,
    autoplayStopped,
    isHovered,
    hasFocusInside,
    reducedMotion,
    isMobileView,
    stepPage,
  ]);

  const handleKeyDown = (e) => {
    if (totalPages <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPage(-1, true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepPage(1, true);
    }
  };

  const handleTouchStart = (e) => {
    if (isMobileView || totalPages <= 1 || !e.touches || e.touches.length === 0) return;
    setTouchStart({
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    });
  };

  const handleTouchEnd = (e) => {
    if (
      isMobileView ||
      totalPages <= 1 ||
      !touchStart ||
      !e.changedTouches ||
      e.changedTouches.length === 0
    ) {
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStart.x;
    const deltaY = e.changedTouches[0].clientY - touchStart.y;
    setTouchStart(null);

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        stepPage(1, true);
      } else {
        stepPage(-1, true);
      }
    }
  };

  const { currentPage, prevPage, direction } = state;

  if (totalPages === 0) return null;

  return (
    <motion.div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 0.8, y: 0 }}
      transition={{ duration: 1, delay: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocusInside(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setHasFocusInside(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="max-w-4xl w-full text-left touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-2xl"
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Pagina ${currentPage + 1} din ${totalPages}`}
      </div>

      {/* Stacked pages grid on md+; horizontal CSS scroll-snap swipe row on mobile (<768px) */}
      <div
        ref={mobileTrackRef}
        onScroll={handleMobileScroll}
        className="relative max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:pb-2 max-md:scroll-smooth no-scrollbar md:grid md:grid-cols-1 md:overflow-hidden w-full max-w-full"
      >
        {cards.length > 1 && (
          <div aria-hidden="true" className="md:hidden shrink-0 w-[calc(6%-0.75rem)]" />
        )}
        {pages.map((pageCards, pageIdx) => {
          const isActive = pageIdx === currentPage;
          const isPrev = pageIdx === prevPage;

          let animateProps;
          let transitionProps;

          if (isMobileView) {
            animateProps = { x: '0%', opacity: 1 };
            transitionProps = { duration: 0 };
          } else if (reducedMotion || prevPage === null) {
            animateProps = {
              x: '0%',
              opacity: isActive ? 1 : 0,
            };
            transitionProps = { duration: 0 };
          } else if (isActive) {
            animateProps = {
              x: [direction > 0 ? '100%' : '-100%', '0%'],
              opacity: [0, 1],
            };
            transitionProps = {
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            };
          } else if (isPrev) {
            animateProps = {
              x: ['0%', direction > 0 ? '-100%' : '100%'],
              opacity: [1, 0],
            };
            transitionProps = {
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            };
          } else {
            animateProps = {
              x: '100%',
              opacity: 0,
            };
            transitionProps = { duration: 0 };
          }

          return (
            <motion.div
              key={pageIdx}
              initial={false}
              animate={animateProps}
              transition={transitionProps}
              inert={isActive || isMobileView ? undefined : true}
              className={`max-md:contents max-md:!opacity-100 max-md:!transform-none max-md:!pointer-events-auto max-md:!select-auto md:col-start-1 md:row-start-1 md:grid md:grid-cols-2 md:gap-4 w-full ${
                isActive ? 'z-10' : 'z-0 pointer-events-none select-none'
              }`}
            >
              {pageCards.map((card, idxInPage) => {
                const globalIndex = pageIdx * safePageSize + idxInPage;
                return (
                  <div
                    key={globalIndex}
                    data-carousel-card
                    className="max-md:w-[88%] max-md:shrink-0 max-md:snap-center p-5 sm:p-6 rounded-2xl bg-[#FAF8F5]/90 border border-[#172554]/10 shadow-sm backdrop-blur-md hover:border-[#172554]/30 transition-all duration-300 flex items-start gap-3.5 sm:gap-4 group"
                  >
                    <span className="serif-title text-xl font-bold text-[#C5A059] group-hover:scale-110 transition-transform">
                      {String(globalIndex + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[#172554] text-sm md:text-base leading-relaxed font-bold">
                        {renderTextWithPhoneLinks(card.question)}
                      </p>
                      {card.answer && (
                        <p className="text-[#172554]/90 text-sm md:text-base leading-relaxed font-normal">
                          {renderTextWithPhoneLinks(card.answer)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          );
        })}
        {cards.length > 1 && (
          <div aria-hidden="true" className="md:hidden shrink-0 w-[calc(6%-0.75rem)]" />
        )}
      </div>

      {/* Controls: centered below the grid */}
      {(totalPages > 1 || cards.length > 1) && (
        <div className="mt-4 md:mt-5 flex items-center justify-center gap-3 md:gap-4">
          <button
            type="button"
            aria-label="Cardurile anterioare"
            onClick={() => stepPage(-1, true)}
            className="w-11 h-11 md:w-10 md:h-10 rounded-full bg-[#FAF8F5]/85 border border-[#172554]/20 hover:bg-[#172554] hover:border-[#172554] text-[#172554] hover:text-[#FAF8F5] backdrop-blur-md shadow-sm flex items-center justify-center transition-all duration-300 cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-5 h-5 text-[#C5A059]" aria-hidden="true" />
          </button>

          {/* Mobile per-card dots */}
          <div className="flex md:hidden items-center gap-1.5 flex-wrap justify-center max-w-[220px]">
            {cards.map((_, idx) => {
              const isActive = idx === mobileActiveCard;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Cardul ${idx + 1} din ${cards.length}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => {
                    setAutoplayStopped(true);
                    scrollMobileToCard(idx);
                  }}
                  className="p-1 flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={
                      isActive
                        ? 'block w-5 h-2 rounded-full bg-[#C5A059] transition-all duration-300'
                        : 'block w-2 h-2 rounded-full bg-[#172554]/20 transition-all duration-300'
                    }
                  />
                </button>
              );
            })}
          </div>

          {/* Desktop per-page dots */}
          <div className="hidden md:flex items-center gap-2">
            {pages.map((_, idx) => {
              const isActive = idx === currentPage;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Pagina ${idx + 1} din ${totalPages}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => goToPage(idx, true)}
                  className="flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={
                      isActive
                        ? 'block w-6 h-2.5 rounded-full bg-[#C5A059] transition-all duration-300'
                        : 'block w-2.5 h-2.5 rounded-full bg-[#172554]/20 hover:bg-[#172554]/40 transition-all duration-300'
                    }
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Cardurile următoare"
            onClick={() => stepPage(1, true)}
            className="w-11 h-11 md:w-10 md:h-10 rounded-full bg-[#FAF8F5]/85 border border-[#172554]/20 hover:bg-[#172554] hover:border-[#172554] text-[#172554] hover:text-[#FAF8F5] backdrop-blur-md shadow-sm flex items-center justify-center transition-all duration-300 cursor-pointer shrink-0"
          >
            <ChevronRight className="w-5 h-5 text-[#C5A059]" aria-hidden="true" />
          </button>
        </div>
      )}
    </motion.div>
  );
}

/**
 * MobileCarouselGrid:
 * On mobile (<768px): renders children in a horizontal scroll-snap swipe carousel with Prev/Next arrows & gold dots (matching HeroSection).
 * On desktop (md+): renders children in the standard desktop grid (`desktopClassName`).
 */
export function MobileCarouselGrid({
  children,
  desktopClassName = 'md:grid md:grid-cols-2 md:gap-8',
  wrapperClassName = '',
  label = 'Carusel carduri',
  onActiveIndexChange,
}) {
  const trackRef = useRef(null);
  const items = React.Children.toArray(children);
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (onActiveIndexChange) {
      onActiveIndexChange(activeIndex);
    }
  }, [activeIndex, onActiveIndexChange]);

  const updateActiveIndex = useCallback((nextIdx) => {
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  }, []);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || total <= 1) return;
    const slides = track.querySelectorAll('[data-mobile-slide]');
    if (slides.length === total) {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      slides.forEach((slide, idx) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(slideCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      updateActiveIndex(closestIdx);
      return;
    }
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const ratio = track.scrollLeft / maxScroll;
    const idx = Math.min(total - 1, Math.max(0, Math.round(ratio * (total - 1))));
    updateActiveIndex(idx);
  }, [total, updateActiveIndex]);

  const scrollToIndex = useCallback(
    (targetIdx) => {
      const track = trackRef.current;
      if (!track || total <= 1) return;
      const clamped = (targetIdx + total) % total;
      const cards = track.querySelectorAll('[data-mobile-slide]');
      if (cards[clamped]) {
        const card = cards[clamped];
        const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
        track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
      updateActiveIndex(clamped);
    },
    [total, updateActiveIndex]
  );

  return (
    <div className={`w-full max-w-full ${wrapperClassName}`} aria-label={label}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className={`relative max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:pb-2 max-md:scroll-smooth no-scrollbar w-full max-w-full ${desktopClassName}`}
      >
        {total > 1 && (
          <div aria-hidden="true" className="md:hidden shrink-0 w-[calc(6%-0.75rem)]" />
        )}
        {items.map((child, idx) => {
          if (!React.isValidElement(child)) return child;
          const existingClass = child.props.className || '';
          return React.cloneElement(child, {
            'data-mobile-slide': true,
            className: `${total > 1 ? 'max-md:w-[88%]' : 'max-md:w-full'} max-md:shrink-0 max-md:snap-center ${existingClass}`,
          });
        })}
        {total > 1 && (
          <div aria-hidden="true" className="md:hidden shrink-0 w-[calc(6%-0.75rem)]" />
        )}
      </div>

      {total > 1 && (
        <div className="mt-4 flex md:hidden items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Cardul anterior"
            onClick={() => scrollToIndex(activeIndex - 1)}
            className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#172554]/20 active:bg-[#172554] active:text-[#FAF8F5] text-[#172554] shadow-xs flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-5 h-5 text-[#C5A059]" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-[220px]">
            {items.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Cardul ${idx + 1} din ${total}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => scrollToIndex(idx)}
                  className="p-1 flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={
                      isActive
                        ? 'block w-5 h-2 rounded-full bg-[#C5A059] transition-all duration-300'
                        : 'block w-2 h-2 rounded-full bg-[#172554]/20 transition-all duration-300'
                    }
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Cardul următor"
            onClick={() => scrollToIndex(activeIndex + 1)}
            className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#172554]/20 active:bg-[#172554] active:text-[#FAF8F5] text-[#172554] shadow-xs flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <ChevronRight className="w-5 h-5 text-[#C5A059]" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
