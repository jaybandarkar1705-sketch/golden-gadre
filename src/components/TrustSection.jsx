import React from 'react';
import { Compass, MessageCircle, FileCheck2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { TRUST_PILLARS } from '../config/brandConfig';

const PILLAR_ICONS = [Compass, MessageCircle, FileCheck2];

export function TrustSection() {
  return (
    <section
      id="about"
      className="relative bg-[#FAF8F2] py-20 text-[#171717] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.24em] text-[#9A7A1C] uppercase">
            Our Philosophy
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#090909] sm:text-5xl">
            Making Gold Work For Your Financial Needs.
          </h2>
          <div className="mx-auto mt-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="mt-6 text-base leading-relaxed text-[#3F3F46] sm:text-lg">
            Whether you are navigating gold loan challenges, exploring liquidity support, or
            considering selling gold, clear guidance helps you act with confidence.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
          {TRUST_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index];
            return (
              <Reveal key={pillar.title} delay={index * 0.1}>
                <article className="group flex h-full flex-col rounded-2xl border border-[#090909]/10 bg-white p-8 shadow-[0_10px_35px_rgba(9,9,9,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_20px_45px_rgba(212,175,55,0.12)]">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#090909] text-[#F4D98B] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#9A7A1C] uppercase">
                    0{index + 1} &mdash; Core Principle
                  </span>

                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#090909]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
