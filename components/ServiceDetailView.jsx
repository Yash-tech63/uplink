'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Eyebrow, Orbit, ServiceIcon } from './Parts';
import ServiceFlowDiagram from './ServiceFlowDiagram';
import FaqAccordion from './FaqAccordion';

export default function ServiceDetailView({ service }) {
  const reduce = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const scrollReveal = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const openInquiry = () => {
    window.dispatchEvent(new Event('uplink-open-inquiry'));
  };

  return (
    <div>
      {/* A. Hero Section */}
      <section className="relative overflow-hidden bg-brand-offwhite bg-grid-pattern pt-28 pb-14 sm:pt-32 sm:pb-20 border-b border-brand-border">
        <div className="container-shell">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-brand-muted">
              <Link href="/" className="hover:text-brand-charcoal transition-colors">
                Home
              </Link>
              <span aria-hidden="true">→</span>
              <Link href="/#services" className="hover:text-brand-charcoal transition-colors">
                Services
              </Link>
              <span aria-hidden="true">→</span>
              <span className="text-brand-charcoal font-semibold">{service.title}</span>
            </nav>

            <Link
              href="/#services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal hover:text-brand-gold-deep transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Services</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <motion.div {...fadeUp(0)}>
                <Eyebrow>{service.hero.badge}</Eyebrow>
              </motion.div>

              <motion.h1
                {...fadeUp(0.06)}
                className="mt-4 font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold tracking-tight leading-[1.08] text-brand-charcoal max-w-2xl"
              >
                {service.hero.headline}
              </motion.h1>

              <motion.p
                {...fadeUp(0.12)}
                className="mt-4 text-base sm:text-lg leading-relaxed text-brand-muted max-w-xl"
              >
                {service.hero.description}
              </motion.p>

              <motion.div {...fadeUp(0.18)} className="mt-7 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={openInquiry}
                  whileHover={reduce ? undefined : { y: -2 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-semibold text-brand-offwhite shadow-sm transition-colors hover:bg-brand-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
                  <span>Discuss Your Project</span>
                </motion.button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold"
                >
                  <span>Contact Us</span>
                </a>
              </motion.div>
            </div>

            <motion.div {...fadeUp(0.14)} className="lg:col-span-5 flex justify-center">
              <Orbit
                items={service.hero.orbitItems}
                title={service.hero.orbitTitle}
                sub={service.hero.orbitSub}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. What Is This Service? */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container-shell">
          <motion.div {...scrollReveal()} className="max-w-2xl">
            <Eyebrow>WHAT IS THIS SERVICE?</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
              {service.title}, explained simply.
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
            <motion.div
              {...scrollReveal(0.05)}
              className="rounded-2xl border border-brand-border bg-brand-offwhite p-6"
            >
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-brand-gold-deep">
                In Simple Words
              </span>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-brand-charcoal">
                {service.whatIs.summary}
              </p>
            </motion.div>

            <motion.div
              {...scrollReveal(0.1)}
              className="rounded-2xl border border-brand-border bg-brand-offwhite p-6"
            >
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-brand-gold-deep">
                Why Businesses Need It
              </span>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-brand-charcoal">
                {service.whatIs.whyNeed}
              </p>
            </motion.div>

            <motion.div
              {...scrollReveal(0.15)}
              className="rounded-2xl border border-brand-charcoal bg-brand-charcoal p-6 text-brand-offwhite"
            >
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-brand-gold-bright">
                Real-World Example
              </span>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-white/85">
                {service.whatIs.realWorldExample}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* C. How Does It Work? — Visual Diagram */}
      <section className="py-14 sm:py-20 bg-brand-offwhite border-y border-brand-border">
        <div className="container-shell">
          <motion.div {...scrollReveal()} className="max-w-2xl mb-8">
            <Eyebrow>HOW DOES IT WORK?</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
              Step-by-step flow for {service.title}.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-brand-muted">
              See how we take your project from first conversation to a live, dependable system.
            </p>
          </motion.div>

          <ServiceFlowDiagram steps={service.flowSteps} />
        </div>
      </section>

      {/* D. Real-World Use Cases */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container-shell">
          <motion.div {...scrollReveal()} className="max-w-2xl">
            <Eyebrow>REAL-WORLD USE CASES</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
              Practical ways businesses use this.
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {service.useCases.map((uc, idx) => (
              <motion.article
                key={uc.title}
                {...scrollReveal(idx * 0.06)}
                whileHover={reduce ? undefined : { y: -2 }}
                className="rounded-2xl border border-brand-border bg-brand-offwhite p-6 transition-colors hover:border-brand-gold/60"
              >
                <span className="font-display text-xs font-bold text-brand-gold-deep">
                  EXAMPLE {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-brand-charcoal">
                  {uc.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-brand-muted">
                  {uc.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Our Working Process */}
      <section className="py-14 sm:py-20 bg-brand-offwhite border-y border-brand-border">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div {...scrollReveal()} className="lg:col-span-5 lg:sticky lg:top-28">
            <Eyebrow>OUR WORKING PROCESS</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-brand-charcoal">
              Five clear stages from start to support.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-brand-muted">
              You always know what we are working on and what comes next.
            </p>
          </motion.div>

          <div className="lg:col-span-7 relative pl-10 sm:pl-12">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-brand-border" aria-hidden="true" />
            <div className="space-y-4">
              {service.process.map(([title, desc], i) => (
                <motion.div key={title} {...scrollReveal(i * 0.05)} className="relative">
                  <span className="absolute -left-10 sm:-left-12 top-0.5 grid h-8 w-8 place-items-center rounded-full border border-brand-gold/60 bg-white font-display text-xs font-bold text-brand-charcoal shadow-sm">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-card">
                    <h3 className="font-display text-base sm:text-lg font-bold text-brand-charcoal">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-brand-muted">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. Benefits */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container-shell">
          <motion.div {...scrollReveal()} className="max-w-2xl">
            <Eyebrow>BENEFITS</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
              Why teams choose this service.
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.benefits.map((b, idx) => (
              <motion.div
                key={b.title}
                {...scrollReveal(idx * 0.05)}
                className="rounded-2xl border border-brand-border bg-brand-offwhite p-5 sm:p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-brand-gold/30 mb-4">
                  <ServiceIcon name={b.icon} />
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold text-brand-charcoal">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Technologies / Tools */}
      <section className="py-14 sm:py-18 bg-brand-offwhite border-y border-brand-border">
        <div className="container-shell">
          <motion.div {...scrollReveal()} className="max-w-2xl">
            <Eyebrow>TECHNOLOGIES &amp; TOOLS</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
              Tools we use—and what they do for you.
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.technologies.map((tech, idx) => (
              <motion.div
                key={tech.name}
                {...scrollReveal(idx * 0.04)}
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-card"
              >
                <h3 className="font-display text-base font-bold text-brand-charcoal">
                  {tech.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{tech.purpose}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Frequently Asked Questions */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container-shell max-w-3xl">
          <motion.div {...scrollReveal()} className="text-center mb-8">
            <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold tracking-tight text-brand-charcoal">
              Quick answers about {service.title}.
            </h2>
          </motion.div>

          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* I. Final CTA */}
      <section className="py-14 sm:py-18 bg-brand-charcoal text-brand-offwhite border-t border-white/10">
        <div className="container-shell flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <Eyebrow dark>GET STARTED</Eyebrow>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-offwhite">
              Have a Project in Mind?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/75">
              Let&apos;s discuss your requirements and find the right solution for your business.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={openInquiry}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-6 py-3.5 text-sm font-semibold text-brand-charcoal shadow-gold transition-colors hover:bg-brand-gold-bright"
            >
              <span>Let&apos;s Talk</span>
              <span aria-hidden="true">→</span>
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
