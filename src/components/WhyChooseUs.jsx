import React from 'react';
import { MessageSquareHeart, ShieldCheck, BookOpenCheck, Clock3 } from 'lucide-react';
import { Reveal } from './Reveal';
import { WHY_CHOOSE_ITEMS } from '../config/brandConfig';

const WHY_ICONS = [MessageSquareHeart, ShieldCheck, BookOpenCheck, Clock3];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#090909] py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/8 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Statement */}
          <Reveal className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold tracking-[0.24em] text-[#D4AF37] uppercase">
              Why Golden Gadre
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Your Needs Deserve Clarity And Confidence.
            </h2>
            <div className="mt-6 h-[1px] w-20 bg-[#D4AF37]" />
            <p className="mt-6 text-base leading-relaxed text-white/70">
              Financial decisions involving gold require thoughtful communication. Our goal is to
              make it easy for you to connect, ask questions, and review your available options
              clearly.
            </p>
          </Reveal>

          {/* Right 4 Pillars Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const Icon = WHY_ICONS[index];
              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div className="group flex h-full flex-col rounded-2xl border border-[#D4AF37]/20 bg-[#171717] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/55 hover:bg-[#1C1C1C]">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#090909] text-[#D4AF37] transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#090909]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
