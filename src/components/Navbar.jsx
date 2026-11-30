import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS } from '../config/brandConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D4AF37]/20 bg-[#090909]/92 shadow-[0_10px_35px_rgba(0,0,0,0.45)] backdrop-blur-md'
          : 'border-b border-white/5 bg-[#090909]/80 backdrop-blur-sm'
      }`}
    >
      {/* Subtle Demo Banner distinguishing presentation demo from official site */}
      <div className="border-b border-[#D4AF37]/15 bg-[#121212] px-4 py-1.5 text-center text-[11px] tracking-wide text-white/70">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
          <span className="font-medium text-[#F4D98B]">Presentation Demo</span>
          <span className="text-white/40">|</span>
          <span>
            Editable concept showcase for Golden Gadre — contact &amp; business placeholders marked clearly.
          </span>
        </span>
      </div>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <BrandLogo variant="light" />

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative py-2 text-sm font-medium tracking-wide text-white/80 transition-colors duration-200 hover:text-[#F4D98B] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4D98B] px-6 py-2.5 text-sm font-semibold text-[#090909] shadow-[0_4px_20px_rgba(212,175,55,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(212,175,55,0.4)]"
          >
            <span>Get In Touch</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#171717] text-[#F4D98B] transition-colors hover:border-[#D4AF37] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#090909]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 sm:px-8">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="rounded-lg border border-transparent px-4 py-3 text-base font-medium text-white/85 transition-colors hover:border-[#D4AF37]/20 hover:bg-[#171717] hover:text-[#F4D98B]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 pt-3 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4D98B] px-6 py-3.5 text-sm font-semibold text-[#090909] shadow-[0_4px_20px_rgba(212,175,55,0.28)]"
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
