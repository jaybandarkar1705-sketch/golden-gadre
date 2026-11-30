import React from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { Reveal } from './Reveal';

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#171717] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#090909] px-6 py-14 text-center shadow-[0_25px_80px_rgba(0,0,0,0.6)] sm:px-12 sm:py-20">
            {/* Subtle corner metallic accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-[100px]"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-block text-xs font-semibold tracking-[0.26em] text-[#D4AF37] uppercase">
                Start A Conversation
              </span>
              <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Let&apos;s Find The Right Way Forward.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
                Have questions about gold-related financial services? Our team is here to
                understand your requirements.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4D98B] px-8 py-3.5 text-sm font-semibold text-[#090909] shadow-[0_8px_30px_rgba(212,175,55,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_38px_rgba(212,175,55,0.45)] sm:w-auto"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Our Team</span>
                </a>

                <a
                  href="#contact"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#171717] px-8 py-3.5 text-sm font-semibold text-[#F4D98B] transition-all duration-300 hover:border-[#F4D98B] hover:bg-[#1f1f1f] sm:w-auto"
                >
                  <span>Enquire Now</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
