import React from 'react';

export function BrandLogo({ variant = 'light', className = '' }) {
  const isLight = variant === 'light';

  return (
    <a
      href="#home"
      aria-label="Golden Gadre Home"
      className={`group inline-flex items-center gap-3 focus:outline-none ${className}`}
    >
      {/* Bespoke geometric bullion-monogram emblem */}
      <span className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#171717] shadow-[0_0_20px_rgba(212,175,55,0.12)] transition-all duration-300 group-hover:border-[#F4D98B]/80 group-hover:shadow-[0_0_24px_rgba(212,175,55,0.28)]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          <path
            d="M5 17L8.5 7H15.5L19 17H5Z"
            stroke="url(#gg-gold-grad)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 13H15.5"
            stroke="url(#gg-gold-grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M12 7V4.5"
            stroke="#F4D98B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="gg-gold-grad"
              x1="5"
              y1="7"
              x2="19"
              y2="17"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F4D98B" />
              <stop offset="1" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial text-xl font-semibold tracking-[0.06em] uppercase transition-colors ${
            isLight ? 'text-white' : 'text-[#090909]'
          }`}
        >
          Golden <span className="text-[#D4AF37]">Gadre</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-medium tracking-[0.22em] uppercase ${
            isLight ? 'text-white/55' : 'text-[#171717]/60'
          }`}
        >
          Financial Services
        </span>
      </span>
    </a>
  );
}
