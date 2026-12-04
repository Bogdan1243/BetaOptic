import React from 'react';
import { getBrandLogo, getBrandWordmarkLines } from '../data/brandLogos';

/**
 * Renders a monochrome black letter-mark image when available, or clean
 * borderless plain black serif typography for brands whose original marks
 * were colored, pictorial, or unavailable.
 */
export default function BrandLogo({ name, className = '' }) {
  const logoSrc = getBrandLogo(name);

  if (logoSrc) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-end h-9 min-w-[44px] max-w-[88px] shrink-0 select-none ${className}`}
      >
        <img
          src={logoSrc}
          alt=""
          className="max-h-8 max-w-full w-auto h-auto object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  const lines = getBrandWordmarkLines(name);
  if (!lines.length) return null;

  const maxLineLen = Math.max(...lines.map((line) => line.length));
  const textSizeClass =
    lines.length > 1
      ? maxLineLen >= 9
        ? 'text-[9.5px] tracking-[0.09em]'
        : 'text-[10.5px] tracking-[0.11em]'
      : maxLineLen >= 9
        ? 'text-[10px] tracking-[0.1em]'
        : 'text-[11px] tracking-[0.13em]';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex flex-col items-end justify-center min-h-9 shrink-0 select-none text-right leading-[1.15] text-black ${className}`}
    >
      {lines.map((line, idx) => (
        <span
          key={idx}
          className={`serif-title font-bold uppercase whitespace-nowrap ${textSizeClass}`}
        >
          {line}
        </span>
      ))}
    </span>
  );
}
