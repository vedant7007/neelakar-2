"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  { title: "Custom Websites", desc: "Bespoke, responsive sites designed from scratch to reflect your brand identity and convert visitors into loyal customers." },
  { title: "E-Commerce Solutions", desc: "Feature-rich online stores with seamless checkout, inventory management, and payment gateway integration." },
  { title: "Landing Pages", desc: "High-converting pages optimized for campaigns, product launches, and lead generation with A/B testing." },
  { title: "UI/UX Design", desc: "User-centered design prioritizing intuitive navigation, accessibility, and delightful micro-interactions." },
  { title: "Website Maintenance", desc: "Ongoing support, security updates, performance monitoring, and content updates to keep your site flawless." },
  { title: "SEO Optimization", desc: "Built-in search engine optimization with fast load times, clean code, and structured data for first-page rankings." },
];

const techStack = ["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion", "Vercel", "WordPress", "Shopify"];

export default function WebDesignPage() {
  return (
    <>
      {/* Hero - Code/tech aesthetic with monospace elements */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-soft">
        <div className="absolute inset-0 pointer-events-none">
          {/* Code grid */}
          <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, transparent 1px, transparent 24px), repeating-linear-gradient(90deg, #fff 0px, transparent 1px, transparent 24px)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/[0.04] blur-[150px]" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 py-28 sm:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} className="flex items-center gap-3 mb-8">
                <span className="font-mono text-xs text-primary/60">&lt;/&gt;</span>
                <span className="text-[11px] font-medium tracking-[0.4em] text-primary-light uppercase">Digital Craft</span>
              </motion.div>

              <div className="overflow-hidden">
                <motion.h1 initial={{ y: 100 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="font-display text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white leading-[0.9]">
                  Web Design
                  <br />
                  <span className="italic text-primary-light">&amp; Solutions</span>
                  <span className="text-primary">.</span>
                </motion.h1>
              </div>

              <motion.p initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.4 }} className="mt-8 text-white/50 leading-relaxed max-w-md">
                Websites that don&apos;t just look beautiful — they perform. Built with cutting-edge technology, optimized for speed, and designed for conversion.
              </motion.p>

              <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.6 }} className="mt-10">
                <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-primary text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30">
                  Start Your Project
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
                  </span>
                </a>
              </motion.div>
            </div>

            {/* Decorative code block — lines animate in one by one */}
            <motion.div
              initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="hidden lg:block"
            >
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8 font-mono text-sm backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-6">
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="h-3 w-3 rounded-full bg-red-400/40" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} className="h-3 w-3 rounded-full bg-yellow-400/40" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="h-3 w-3 rounded-full bg-green-400/40" />
                  <span className="ml-3 text-xs text-white/20">your-brand.tsx</span>
                </div>
                <div className="space-y-2 text-white/30">
                  {[
                    { delay: 0.8, content: <><span className="text-primary/60">const</span> brand = <span className="text-teal-light/60">{`{`}</span></> },
                    { delay: 1.0, content: <span className="pl-4">design: <span className="text-primary-light/60">&quot;exceptional&quot;</span>,</span> },
                    { delay: 1.2, content: <span className="pl-4">performance: <span className="text-teal-light/60">&quot;blazing&quot;</span>,</span> },
                    { delay: 1.4, content: <span className="pl-4">conversion: <span className="text-primary/60">&quot;optimized&quot;</span>,</span> },
                    { delay: 1.6, content: <span className="pl-4">seo: <span className="text-sage/60">&quot;first-page&quot;</span>,</span> },
                    { delay: 1.8, content: <><span className="text-teal-light/60">{`}`}</span>;</> },
                    { delay: 2.2, content: <><span className="text-primary/60">export default</span> brand;</> },
                  ].map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: line.delay, duration: 0.3 }}
                    >
                      {line.content}
                    </motion.div>
                  ))}
                  {/* Blinking cursor */}
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-teal-light/40 mt-2"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features - Alternating zigzag layout */}
      <section className="py-20 sm:py-28 lg:py-36 bg-background">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <motion.span initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase">What We Build</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mt-4 mb-16">
            Code meets <span className="italic gradient-text">creativity.</span>
          </motion.h2>

          <div className="flex flex-col">
            {features.map((f, i) => {
              const isOdd = i % 2 === 0;
              const num = `{${String(i + 1).padStart(2, "0")}}`;

              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 border-t border-warm-grey py-10 lg:py-14 items-center"
                >
                  {isOdd ? (
                    <>
                      <div className="lg:col-span-5">
                        <span className="font-mono text-sm text-primary/40">{num}</span>
                        <h3 className="text-2xl lg:text-3xl font-bold text-foreground mt-2">{f.title}</h3>
                      </div>
                      <div className="lg:col-span-2 hidden lg:block" />
                      <div className="lg:col-span-5">
                        <p className="text-base text-muted leading-relaxed">{f.desc}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="lg:col-span-5 order-2 lg:order-1">
                        <p className="text-base text-muted leading-relaxed">{f.desc}</p>
                      </div>
                      <div className="lg:col-span-2 hidden lg:block order-none" />
                      <div className="lg:col-span-5 order-1 lg:order-3">
                        <span className="font-mono text-sm text-primary/40">{num}</span>
                        <h3 className="text-2xl lg:text-3xl font-bold text-foreground mt-2">{f.title}</h3>
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-muted tracking-wider uppercase mr-4">Tech Stack:</span>
            {techStack.map((t) => (
              <span key={t} className="font-mono text-sm font-medium text-foreground/50 bg-background px-4 py-2 rounded-full border border-warm-grey hover:border-primary/30 hover:text-primary transition-colors cursor-default">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 lg:py-36 bg-dark text-white text-center noise-bg">
        <div className="mx-auto max-w-3xl px-6">
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} className="font-display text-4xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Let&apos;s build your <span className="italic text-primary-light">digital home.</span>
          </motion.h2>
          <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-primary text-white px-8 py-4 text-sm font-semibold transition-all hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30">
              Start Building
              <svg className="h-4 w-4 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
            </a>
            <Link href="/" className="inline-flex items-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold hover:bg-white/5 transition-colors">Back to Home</Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
