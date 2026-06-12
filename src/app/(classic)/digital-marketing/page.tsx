"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const channels = [
  { name: "Social Media", stat: "10x", statLabel: "Engagement Growth", desc: "End-to-end strategy, content creation, and community management across all platforms." },
  { name: "SEO & Content", stat: "300%", statLabel: "Organic Traffic", desc: "Keyword research, on-page optimization, and content strategies that drive real traffic." },
  { name: "Paid Advertising", stat: "5x", statLabel: "Return on Ad Spend", desc: "Targeted campaigns on Google, Meta, and LinkedIn that maximize every rupee spent." },
  { name: "Email Marketing", stat: "40%", statLabel: "Open Rate Average", desc: "Personalized campaigns and automation workflows that convert subscribers into customers." },
];

const extras = [
  "Influencer Partnerships",
  "Analytics & Reporting",
  "Content Calendar",
  "Competitor Analysis",
  "Brand Voice Strategy",
  "Community Building",
];

export default function DigitalMarketingPage() {
  return (
    <>
      {/* Hero - Data/growth focused with accent green */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[50vw] h-full bg-gradient-to-l from-sage/[0.06] to-transparent" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 pb-16 lg:pb-24 pt-28 sm:pt-32">
          <motion.span initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} className="text-[11px] font-medium tracking-[0.4em] text-sage uppercase">Growth Strategy</motion.span>

          <div className="overflow-hidden mt-4">
            <motion.h1 initial={{ y: 100 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black tracking-tight text-foreground leading-[0.9]">
              Digital
              <br />
              <span className="italic text-sage">Marketing</span>
              <span className="text-sage">.</span>
            </motion.h1>
          </div>

          <motion.div initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.4 }} className="mt-8 grid lg:grid-cols-2 gap-8 items-end border-t border-foreground/10 pt-8">
            <p className="text-muted leading-relaxed max-w-md">
              Data-driven strategies that don&apos;t just get eyeballs — they convert. We turn your digital channels into a predictable, scalable growth engine.
            </p>
            <div className="flex justify-start lg:justify-end">
              <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-sage text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-dark hover:shadow-2xl">
                Grow Your Brand
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Channels - Each with its own stat */}
      <section className="py-20 sm:py-28 lg:py-36 bg-cream noise-bg">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <motion.span initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} className="text-[11px] font-medium tracking-[0.4em] text-sage uppercase">Channels</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mt-4 mb-16">
            Strategies that <span className="italic text-sage">perform.</span>
          </motion.h2>

          <div className="space-y-4">
            {channels.map((ch, i) => (
              <motion.div
                key={ch.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group grid lg:grid-cols-12 gap-4 sm:gap-6 items-center rounded-2xl bg-background border border-warm-grey p-5 sm:p-8 lg:p-10 transition-all duration-300 hover:shadow-xl hover:border-sage/30 hover:-translate-y-1"
              >
                <div className="lg:col-span-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-sage transition-colors">{ch.name}</h3>
                </div>
                <div className="lg:col-span-2">
                  <div className="font-display text-3xl lg:text-4xl font-black text-sage">{ch.stat}</div>
                  <div className="text-[10px] text-muted uppercase tracking-wider mt-1">{ch.statLabel}</div>
                </div>
                <div className="lg:col-span-5 lg:col-start-6">
                  <p className="text-sm text-muted leading-relaxed">{ch.desc}</p>
                </div>
                <div className="lg:col-span-1 lg:col-start-12 flex justify-end">
                  <div className="h-10 w-10 rounded-full border border-foreground/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:bg-sage group-hover:border-sage">
                    <svg className="h-4 w-4 text-muted group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Also includes */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-muted tracking-wider uppercase mr-4">Also includes:</span>
            {extras.map((e) => (
              <span key={e} className="text-sm font-medium text-foreground/60 bg-cream px-4 py-2 rounded-full border border-warm-grey hover:border-sage/30 hover:text-sage transition-colors cursor-default">{e}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 lg:py-36 bg-sage text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} className="font-display text-4xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Ready to <span className="italic">dominate</span> your market?
          </motion.h2>
          <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-white text-sage px-8 py-4 text-sm font-semibold transition-all hover:bg-dark hover:text-white hover:shadow-2xl">
              Start Growing
              <svg className="h-4 w-4 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
            </a>
            <Link href="/" className="inline-flex items-center rounded-full border border-white/30 px-8 py-4 text-sm font-semibold hover:bg-white/10 transition-colors">Back to Home</Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
