"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const craftItems = [
  { num: "01", title: "Logo Design", desc: "Memorable, versatile logos that capture your brand essence and work across every medium — digital, print, and beyond." },
  { num: "02", title: "Brand Identity Systems", desc: "Complete brand guidelines including typography, color palettes, imagery style, and tone of voice for total consistency." },
  { num: "03", title: "Packaging Design", desc: "Eye-catching packaging that stands out on shelves and creates an unforgettable unboxing experience." },
  { num: "04", title: "Print & Collateral", desc: "Business cards, brochures, banners, and marketing materials designed to leave a lasting impression." },
  { num: "05", title: "Social Media Templates", desc: "Cohesive, on-brand templates for Instagram, LinkedIn, and other platforms that make content creation effortless." },
  { num: "06", title: "Brand Strategy", desc: "Strategic positioning, competitive analysis, and brand messaging that defines who you are and why you matter." },
];

const process = [
  { step: "01", title: "Discovery", desc: "We deep-dive into your brand's DNA — your values, audience, competitors, and aspirations. This is where the magic begins." },
  { step: "02", title: "Strategy", desc: "We define your positioning, messaging framework, and creative direction. Every decision is intentional." },
  { step: "03", title: "Design", desc: "We craft your visual identity — logo, colors, typography, and brand system — iterating until it's perfect." },
  { step: "04", title: "Deliver", desc: "You receive a comprehensive brand guide with all assets, templates, and guidelines for consistent application." },
];

export default function BrandingDesignPage() {
  return (
    <>
      {/* Hero - Split layout with large color block */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0 grid lg:grid-cols-2">
          <div className="bg-cream" />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="bg-primary hidden lg:block"
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 pb-16 lg:pb-24 pt-28 sm:pt-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end">
            <div>
              <motion.span
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.5 }}
                className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
              >
                Our Services
              </motion.span>
              <div className="overflow-hidden mt-4">
                <motion.h1
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black tracking-tight text-foreground leading-[0.9]"
                >
                  Branding
                  <br />
                  <span className="italic">&amp; Design</span>
                  <span className="text-primary">.</span>
                </motion.h1>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.4 }}
                className="mt-8 text-muted leading-relaxed max-w-md"
              >
                We don&apos;t just design logos — we build brand worlds. From visual identity to strategic positioning, every element is crafted to make your brand unforgettable.
              </motion.p>
              <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.6 }} className="mt-8">
                <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-primary hover:shadow-2xl hover:shadow-primary/20">
                  Start Your Brand Journey
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
                  </span>
                </a>
              </motion.div>
            </div>
            <div className="hidden lg:flex flex-col justify-end text-white">
              <motion.div
                initial={{ opacity: 0, x: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <motion.div
                  animate={{ rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="text-9xl font-display font-black opacity-20 leading-none"
                >&amp;</motion.div>
                <p className="text-white/60 text-sm leading-relaxed max-w-sm mt-4">
                  Your brand is more than a logo. It&apos;s the feeling people get when they encounter you. We make sure that feeling is extraordinary.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Craft - 2-column sticky scroll */}
      <section className="py-20 sm:py-28 lg:py-36 bg-background">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left - Sticky heading */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <motion.span
                initial={{ opacity: 0, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true }}
                className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
              >
                Capabilities
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, ease: "easeOut" }}
                className="font-display text-4xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground leading-[1.05] mt-4"
              >
                What We{" "}
                <span className="italic gradient-text">Craft.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, ease: "easeOut" }}
                className="mt-6 text-muted leading-relaxed max-w-md"
              >
                From logos to full brand ecosystems, we design every touchpoint with purpose and precision.
              </motion.p>
            </div>

            {/* Right - Scrolling items */}
            <div>
              {craftItems.map((item, i) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
                  className="py-8 lg:py-10 border-b border-warm-grey last:border-b-0"
                >
                  <span className="text-sm font-bold text-primary/40 tracking-wider">
                    {item.num}
                  </span>
                  <h3 className="text-xl lg:text-2xl font-bold text-foreground mt-3">
                    {item.title}
                  </h3>
                  <p className="text-muted leading-relaxed mt-3 max-w-lg">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process - Timeline style */}
      <section className="py-20 sm:py-28 lg:py-36 bg-dark text-white noise-bg">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <motion.span initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} className="text-[11px] font-medium tracking-[0.4em] text-primary-light uppercase">
            Our Process
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-display text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mt-4 mb-20">
            From concept to <span className="italic text-primary-light">reality.</span>
          </motion.h2>

          <div className="space-y-0">
            {process.map((p, i) => (
              <motion.div
                whileHover={{ x: 8 }}
                key={p.step}
                initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group grid lg:grid-cols-12 gap-6 py-12 border-t border-white/[0.06] first:border-t-0"
              >
                <div className="lg:col-span-1">
                  <span className="text-3xl font-display font-black text-white/10 group-hover:text-primary/40 transition-colors">{p.step}</span>
                </div>
                <div className="lg:col-span-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors">{p.title}</h3>
                </div>
                <div className="lg:col-span-5 lg:col-start-6">
                  <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-500">{p.desc}</p>
                </div>
                <div className="lg:col-span-1 lg:col-start-12 flex items-center justify-end">
                  <div className="h-8 w-8 rounded-full border border-white/[0.06] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:border-primary/30">
                    <svg className="h-3 w-3 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 lg:py-36 bg-primary text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} className="font-display text-4xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Ready to build a brand that <span className="italic">lasts?</span>
          </motion.h2>
          <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-white text-primary px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-dark hover:text-white hover:shadow-2xl">
              Let&apos;s Talk Branding
              <svg className="h-4 w-4 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
            </a>
            <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold hover:bg-white/10 transition-colors">
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
