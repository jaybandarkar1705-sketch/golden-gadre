import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { SERVICES_DATA } from '../config/brandConfig';

export function Services({ onSelectService }) {
  const handleServiceClick = (serviceValue) => {
    if (onSelectService) {
      onSelectService(serviceValue);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative bg-[#090909] py-20 text-white sm:py-28">
      {/* Ambient subtle gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#D4AF37]/6 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold tracking-[0.24em] text-[#D4AF37] uppercase">
              Our Services
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Focused Gold Financial Services.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Select an area below to connect with our team and understand the options available for
            your requirements.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {SERVICES_DATA.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#171717] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37]/60 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                {/* Visual Header */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090909]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-[#090909]/30"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/40 bg-[#090909]/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#F4D98B] uppercase backdrop-blur-md">
                    {service.tag}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold leading-snug text-white sm:text-[1.7rem]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => handleServiceClick(service.serviceValue)}
                      className="group/btn inline-flex w-full items-center justify-between rounded-xl border border-[#D4AF37]/35 bg-[#090909] px-5 py-3 text-sm font-semibold text-[#F4D98B] transition-all duration-300 hover:border-[#F4D98B] hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#F4D98B] hover:text-[#090909]"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
