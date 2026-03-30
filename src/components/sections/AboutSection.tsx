"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-28 lg:py-36 bg-cream noise-bg relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden">
              {/* Gradient card */}
              <div className="aspect-[4/5] bg-gradient-to-br from-sage via-teal to-teal-dark flex flex-col items-center justify-center p-12 text-white relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_60%)]" />

                {/* Large logo */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mb-8"
                >
                  <svg viewBox="0 0 120 120" fill="none" className="h-32 w-32 text-white/90" xmlns="http://www.w3.org/2000/svg">
                    <path d="M60 15C60 15 39 42 39 66C39 77.598 48.402 87 60 87C71.598 87 81 77.598 81 66C81 42 60 15 60 15Z" stroke="currentColor" strokeWidth="2" fill="none" />
                    <path d="M60 35C60 35 49 52 49 66C49 72.075 53.925 77 60 77C66.075 77 71 72.075 71 66C71 52 60 35 60 35Z" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4" />
                    <circle cx="60" cy="10" r="2.5" fill="currentColor" opacity="0.6" />
                    <circle cx="58" cy="20" r="1.5" fill="currentColor" opacity="0.3" />
                  </svg>
                </motion.div>

                <h3 className="font-display text-3xl font-bold italic text-center">Neelakar</h3>
                <p className="text-xs tracking-[0.35em] uppercase text-white/50 mt-1">Creative House</p>

                <div className="mt-8 w-12 h-[1px] bg-white/20" />

                <p className="mt-6 text-sm text-white/50 text-center max-w-xs leading-relaxed">
                  Where creativity meets strategy — crafting digital excellence since day one.
                </p>
              </div>
            </div>

            {/* Floating stat card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -right-4 lg:-right-8 rounded-2xl bg-white shadow-2xl shadow-black/10 p-6"
            >
              <div className="text-xs text-muted uppercase tracking-wider mb-1">Trust Score</div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-primary uppercase mb-4">
              About Us
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight text-dark sm:text-5xl leading-[1.1] mb-6">
              The creative force
              <br />
              <span className="italic">behind your brand.</span>
            </h2>

            <div className="space-y-5 text-muted text-[15px] leading-[1.8]">
              <p>
                At Neelakar Creative House, we believe every brand has a story worth telling. Our team of creative professionals specializes in blending visual artistry with strategic thinking to create experiences that resonate.
              </p>
              <p>
                From branding and web design to photography, videography, and digital marketing — our end-to-end production drives organic growth for fashion, luxury, and events. We&apos;re the creative force redefining digital presence.
              </p>
            </div>

            {/* Values */}
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { label: "Craft-First", desc: "Every pixel intentional" },
                { label: "Strategy-Led", desc: "Data meets creativity" },
                { label: "End-to-End", desc: "Concept to campaign" },
                { label: "Client-Obsessed", desc: "Your vision, amplified" },
              ].map((v) => (
                <div key={v.label} className="border-l-2 border-primary/20 pl-4">
                  <div className="text-sm font-bold text-dark">{v.label}</div>
                  <div className="text-xs text-muted mt-0.5">{v.desc}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="https://wa.me/+917330792205"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-[2px]"
              >
                Work With Us
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
