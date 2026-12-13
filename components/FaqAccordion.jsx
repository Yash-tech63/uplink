'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const btnId = `faq-btn-${idx}`;

        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition-colors duration-200 ${
              isOpen
                ? 'border-brand-gold/60 bg-white shadow-card'
                : 'border-brand-border bg-white/80 hover:border-brand-border-strong'
            }`}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
              >
                <span className="font-display text-base sm:text-lg font-bold text-brand-charcoal">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-sm font-bold transition-transform duration-200 ${
                    isOpen
                      ? 'rotate-45 border-brand-gold bg-brand-gold-soft text-brand-gold-deep'
                      : 'border-brand-border bg-brand-offwhite text-brand-charcoal'
                  }`}
                >
                  +
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-[15px] leading-relaxed text-brand-muted border-t border-brand-border/60 pt-3.5">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
