import React from 'react';
import { Reveal } from './Reveal';
import { PROCESS_STEPS } from '../config/brandConfig';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#FAF8F2] py-20 text-[#171717] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.24em] text-[#9A7A1C] uppercase">
            How It Works
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#090909] sm:text-5xl">
            A Clear Four-Step Process.
          </h2>
          <div className="mx-auto mt-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="mt-6 text-base leading-relaxed text-[#3F3F46]">
            From initial enquiry to clear confirmation, every step is designed around open
            communication.
          </p>
        </Reveal>

        {/* Desktop Horizontal Timeline + Mobile Vertical Timeline */}
        <div className="relative mt-16">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-[12%] left-[12%] hidden h-[1px] bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37] to-[#D4AF37]/20 lg:block"
          />

          {/* Mobile/Tablet vertical connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-8 bottom-8 left-7 w-[1px] bg-gradient-to-b from-[#D4AF37]/20 via-[#D4AF37] to-[#D4AF37]/20 lg:hidden"
          />

          <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.1} className="relative">
                <li className="relative flex items-start gap-6 lg:flex-col lg:items-center lg:text-center">
                  {/* Step Node */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D4AF37] bg-[#090909] text-sm font-semibold tracking-wider text-[#F4D98B] shadow-[0_8px_24px_rgba(9,9,9,0.18)] lg:h-[4.5rem] lg:w-[4.5rem] lg:text-base">
                    {item.step}
                  </div>

                  {/* Step Card Content */}
                  <div className="flex-1 rounded-2xl border border-[#090909]/8 bg-white p-6 shadow-[0_8px_30px_rgba(9,9,9,0.03)] transition-colors duration-300 hover:border-[#D4AF37]/50 lg:mt-4 lg:w-full">
                    <h3 className="font-editorial text-2xl font-semibold text-[#090909]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3F3F46]">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
