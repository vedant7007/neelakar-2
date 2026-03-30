"use client";

import { motion } from "framer-motion";

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Split design - cream top, dark bottom */}
      <div className="bg-cream pt-32 lg:pt-44 pb-48 lg:pb-64 noise-bg relative">
        <div className="relative z-10 mx-auto max-w-[90rem] px-6 lg:px-12 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
          >
            <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
            Ready?
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="font-display text-5xl lg:text-7xl xl:text-[6rem] font-black tracking-tight text-dark leading-[0.95] mt-8"
          >
            Let&apos;s build
            <br />
            something
            <br />
            <span className="italic gradient-text">extraordinary.</span>
          </motion.h2>
        </div>
      </div>

      {/* Overlapping card */}
      <div className="bg-dark">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 -mt-32 relative z-20 pb-24 lg:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] bg-white/[0.04] backdrop-blur-xl border border-white/[0.06] p-10 lg:p-14 text-center"
          >
            <p className="text-white/50 leading-relaxed max-w-md mx-auto text-sm">
              Have a project in mind? We&apos;d love to hear about it. Get in touch and let&apos;s bring your vision to life with creative excellence.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/+917330792205"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-primary text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-[2px]"
              >
                Start a Conversation
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:rotate-45">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </span>
              </a>
              <a
                href="mailto:hello@neelakar.com"
                className="text-sm font-medium text-white/40 hover:text-white/80 transition-colors"
              >
                hello@neelakar.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
