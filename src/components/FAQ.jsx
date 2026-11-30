import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { Reveal } from './Reveal';
import { FAQ_ITEMS } from '../config/brandConfig';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faqs" className="bg-[#FAF8F2] py-20 text-[#171717] sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.24em] text-[#9A7A1C] uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#090909] sm:text-5xl">
            Answers To Common Enquiries.
          </h2>
          <div className="mx-auto mt-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="mx-auto mt-6 max-w-xl text-base text-[#3F3F46]">
            Clear, factual answers about reaching our team and exploring available services.
          </p>
        </Reveal>

        <div className="mt-14 space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={item.question} delay={index * 0.05}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#D4AF37] bg-white shadow-[0_14px_36px_rgba(212,175,55,0.1)]'
                      : 'border-[#090909]/10 bg-white/80 hover:border-[#D4AF37]/50'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleItem(index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
                    >
                      <span className="font-editorial text-xl font-semibold text-[#090909] sm:text-2xl">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? 'border-[#D4AF37] bg-[#090909] text-[#F4D98B]'
                            : 'border-[#090909]/15 bg-[#FAF8F2] text-[#171717]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#090909]/8 px-6 pt-4 pb-6 text-sm leading-relaxed text-[#3F3F46] sm:px-8 sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
