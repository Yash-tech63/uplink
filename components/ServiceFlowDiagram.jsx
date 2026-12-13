'use client';
import { motion, useReducedMotion } from 'framer-motion';

function StepIcon({ name }) {
  const props = {
    className: 'w-4 h-4 text-brand-gold-deep',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <path d="M12 3 3 8l9 5 9-5-9-5Z" />
          <path d="m3 13 9 5 9-5" />
          <path d="m3 18 9 5 9-5" />
        </svg>
      );
    case 'settings':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.5 1Z" />
        </svg>
      );
    case 'server':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="7" rx="2" />
          <rect x="3" y="13" width="18" height="7" rx="2" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 3l7 3v5c0 4.5-3 8.4-7 9.8C8 19.4 5 15.5 5 11V6l7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.6" />
        </svg>
      );
    case 'code':
      return (
        <svg {...props}>
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...props}>
          <path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.7 3.8 3.8 0 0 0 7 18Z" />
        </svg>
      );
    case 'zap':
      return (
        <svg {...props}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...props}>
          <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4L12 3Z" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M5 13l4 4L19 7" />
        </svg>
      );
  }
}

export default function ServiceFlowDiagram({ steps }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative rounded-3xl border border-brand-border bg-white p-5 sm:p-8 shadow-card">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          return (
            <motion.div
              key={step.title}
              initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.42,
                delay: reduce ? 0 : idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-offwhite p-5 transition-colors duration-200 hover:border-brand-gold"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-brand-gold/40 shadow-sm">
                    <StepIcon name={step.icon} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-charcoal px-2.5 py-1 font-display text-[11px] font-bold text-brand-gold-bright">
                    STEP {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-brand-charcoal">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{step.desc}</p>
              </div>

              {!isLast && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: reduce ? 0 : idx * 0.1 + 0.15 }}
                  aria-hidden="true"
                  className="mt-4 pt-3 border-t border-brand-border/70 flex items-center justify-between text-[11px] font-semibold text-brand-gold-deep"
                >
                  <span>Next step</span>
                  <span className="lg:inline hidden">→</span>
                  <span className="lg:hidden inline">↓</span>
                </motion.div>
              )}
              {isLast && (
                <div
                  aria-hidden="true"
                  className="mt-4 pt-3 border-t border-brand-border/70 flex items-center justify-between text-[11px] font-semibold text-emerald-700"
                >
                  <span>Ready &amp; Live</span>
                  <span>✓</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
