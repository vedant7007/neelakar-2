"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-36 bg-cream relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] right-[0%] w-[400px] h-[400px] rounded-full bg-teal/[0.03] blur-[100px]" />
        <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] rounded-full bg-primary/[0.03] blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          {/* Left — Visual card with parallax */}
          <motion.div
            style={{ y: imgY }}
            className="lg:col-span-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden">
                <div className="aspect-[3/4] bg-gradient-to-br from-teal via-teal-dark to-dark flex flex-col items-center justify-center p-12 text-white relative">
                  {/* Radial highlight */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_60%)]" />

                  {/* Logo */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="mb-8"
                  >
                    <svg viewBox="0 0 120 120" fill="none" className="h-28 w-28 text-white/80" xmlns="http://www.w3.org/2000/svg">
                      <path d="M60 15C60 15 39 42 39 66C39 77.598 48.402 87 60 87C71.598 87 81 77.598 81 66C81 42 60 15 60 15Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                      <path d="M60 35C60 35 49 52 49 66C49 72.075 53.925 77 60 77C66.075 77 71 72.075 71 66C71 52 60 35 60 35Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.4" />
                      <circle cx="60" cy="10" r="2" fill="currentColor" opacity="0.5" />
                    </svg>
                  </motion.div>

                  <h3 className="font-display text-3xl font-bold italic text-center">Neelakar</h3>
                  <p className="text-[10px] tracking-[0.4em] uppercase text-white/40 mt-1">Creative House</p>
                  <div className="mt-6 w-10 h-px bg-white/20" />
                  <p className="mt-6 text-sm text-white/40 text-center max-w-[200px] leading-relaxed">
                    Where creativity meets strategy
                  </p>
                </div>
              </div>

              {/* Floating rating card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 lg:-right-8 rounded-2xl bg-[var(--color-card)] shadow-2xl shadow-black/10 p-5 border border-[var(--color-card-border)] glow-hover"
              >
                <div className="text-[10px] text-muted uppercase tracking-wider mb-1">Trust Score</div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right — Content with parallax */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-6 lg:col-start-7 bg-cream/80 backdrop-blur-sm rounded-3xl p-5 sm:p-8 lg:p-12 border border-foreground/[0.03]"
          >
            <motion.span
              initial={{ opacity: 0, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
            >
              About Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mt-4 mb-6"
            >
              The creative force
              <br />
              <span className="italic">behind your brand.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4 text-muted text-[15px] leading-[1.8]"
            >
              <p>
                At Neelakar Creative House, we believe every brand has a story worth telling. Our team specializes in blending visual artistry with strategic thinking.
              </p>
              <p>
                From branding and web design to photography, videography, and digital marketing — our end-to-end production drives organic growth for fashion, luxury, and events.
              </p>
            </motion.div>

            {/* Values grid — pill-shaped */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {[
                { label: "Craft-First", desc: "Every pixel intentional" },
                { label: "Strategy-Led", desc: "Data meets creativity" },
                { label: "End-to-End", desc: "Concept to campaign" },
                { label: "Client-Obsessed", desc: "Your vision, amplified" },
              ].map((v) => (
                <div key={v.label} className="group rounded-full bg-[var(--color-card)] backdrop-blur-sm border border-foreground/[0.06] px-5 py-4 transition-all duration-500 hover:border-primary/30 hover:shadow-[0_8px_30px_-10px_rgba(203,93,44,0.15)] hover:-translate-y-0.5">
                  <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors duration-500">{v.label}</div>
                  <div className="text-xs text-muted mt-0.5">{v.desc}</div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-10"
            >
              <a
                href="https://wa.me/+917330792205"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="group relative inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold tracking-wide overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_-8px_rgba(203,93,44,0.3)]"
              >
                <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <span className="relative">Work With Us</span>
                <svg className="relative h-4 w-4 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
