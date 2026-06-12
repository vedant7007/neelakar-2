"use client";

import { motion } from "framer-motion";

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  description: string;
  features: { title: string; description: string }[];
  ctaText?: string;
}

export default function ServicePageLayout({
  title,
  subtitle,
  description,
  features,
  ctaText = "Get a Quote",
}: ServicePageLayoutProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 bg-cream noise-bg overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-[100px]" />
          <div className="absolute bottom-0 -left-1/4 w-[400px] h-[400px] rounded-full bg-teal/[0.04] blur-[80px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-[0.3em] text-primary uppercase mb-6"
          >
            {subtitle}
          </motion.span>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl leading-[1] max-w-4xl"
            >
              {title}<span className="text-primary">.</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex items-start gap-6"
          >
            <div className="w-12 h-[1px] bg-primary/40 mt-3 shrink-0 hidden sm:block" />
            <p className="text-base text-muted leading-relaxed max-w-lg">
              {description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10"
          >
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-[2px]"
            >
              {ctaText}
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 group-hover:bg-white/25 transition-all">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl leading-[1.1]"
            >
              What we <span className="italic text-primary">offer</span>
            </motion.h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="group"
              >
                <div className="relative h-full rounded-[1.5rem] bg-cream border border-warm-grey/50 p-8 lg:p-10 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-black/[0.04] hover:bg-white hover:border-primary/10">
                  <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-primary/[0.03] opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500" />

                  <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/[0.08] text-primary text-xs font-bold mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="relative text-lg font-bold text-foreground mb-3 tracking-tight group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="relative text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="relative mt-6 h-[2px] w-0 group-hover:w-10 bg-primary/30 transition-all duration-500 rounded-full" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-cream noise-bg relative">
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl leading-[1.1] mb-4"
          >
            Ready to <span className="italic gradient-text">get started</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted mb-8 max-w-md mx-auto text-sm"
          >
            Let&apos;s discuss how we can help elevate your brand. Reach out today for a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-[2px]"
            >
              Contact Us
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
