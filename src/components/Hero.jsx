import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brandConfig';

const GOLD_PARTICLES = [
  { id: 1, left: '12%', top: '24%', size: 3, duration: 7, delay: 0 },
  { id: 2, left: '24%', top: '68%', size: 2, duration: 9, delay: 1.2 },
  { id: 3, left: '46%', top: '18%', size: 2.5, duration: 8, delay: 0.6 },
  { id: 4, left: '62%', top: '74%', size: 3, duration: 10, delay: 1.8 },
  { id: 5, left: '78%', top: '28%', size: 2, duration: 7.5, delay: 0.4 },
  { id: 6, left: '88%', top: '62%', size: 3.5, duration: 11, delay: 2.1 },
  { id: 7, left: '34%', top: '42%', size: 2, duration: 8.5, delay: 1.5 },
  { id: 8, left: '72%', top: '48%', size: 2.5, duration: 9.5, delay: 0.9 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#090909] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Ambient luxury glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[540px] w-[540px] rounded-full bg-[#D4AF37]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-[#F4D98B]/6 blur-[120px]"
      />

      {/* Subtle floating gold dust particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {GOLD_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.18, 0.65, 0.18],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#F4D98B]"
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#171717]/90 px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.18em] text-[#F4D98B] uppercase">
                Golden Gadre Advisory
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem]"
            >
              Your Gold. Your Value.{' '}
              <span className="text-gold-metallic italic font-medium">
                Your Financial Freedom.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Explore gold-related financial solutions designed to help you make informed
              decisions when you need financial support.
            </motion.p>

            {/* Brand Core Statement Box */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 border-l-2 border-[#D4AF37] bg-[#171717]/75 py-3 pr-4 pl-4 text-sm leading-relaxed text-white/80"
            >
              &ldquo;{BRAND_CONFIG.heroMessaging}&rdquo;
            </motion.div>

            {/* Hero Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4D98B] px-7 py-3.5 text-sm font-semibold text-[#090909] shadow-[0_6px_28px_rgba(212,175,55,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_36px_rgba(212,175,55,0.45)]"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#171717]/80 px-7 py-3.5 text-sm font-semibold text-[#F4D98B] transition-all duration-300 hover:border-[#F4D98B] hover:bg-[#171717]"
              >
                <MessageSquare className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Talk To Our Team</span>
              </a>
            </motion.div>
          </div>

          {/* Right Luxury Bullion Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="relative mx-auto max-w-2xl">
              {/* Outer editorial gold frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-2xl border border-[#D4AF37]/20"
              />

              <div className="relative overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#171717] shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
                <motion.img
                  src="/images/hero-bullion.jpg"
                  alt="Fine brushed gold bullion bars resting on dark obsidian stone"
                  className="aspect-[16/10] w-full object-cover object-center"
                  animate={{ scale: [1, 1.025, 1] }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Luxury gradient vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-[#090909]/25"
                />

                {/* Minimalist caption overlay */}
                <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#090909]/70 px-5 py-3.5 backdrop-blur-md">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
                      Gold Financial Solutions
                    </p>
                    <p className="mt-0.5 text-xs text-white/75">
                      Loan Assistance &bull; Funding Enquiries &bull; Gold Purchasing
                    </p>
                  </div>
                  <a
                    href="#how-it-works"
                    className="text-xs font-medium text-[#F4D98B] underline decoration-[#D4AF37]/50 underline-offset-4 transition-colors hover:text-white"
                  >
                    See Process &rarr;
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom editorial gold hairline */}
      <div className="gold-divider mx-auto mt-16 max-w-7xl opacity-60 sm:mt-20" />
    </section>
  );
}
