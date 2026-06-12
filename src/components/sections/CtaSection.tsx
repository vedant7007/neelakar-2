"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import MagneticButton from "@/components/MagneticButton";

const rotatingWords = ["super", "amazing", "extraordinary", "unforgettable", "iconic"];

export default function CtaSection() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-20 sm:py-32 lg:py-44 bg-background overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      {/* Background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-display text-[15vw] font-black text-foreground/[0.015] tracking-tighter whitespace-nowrap select-none">
          LET&apos;S CREATE
        </span>
      </div>

      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] rounded-full bg-primary/[0.03] blur-[100px]" />
        <div className="absolute bottom-[20%] right-[20%] w-[250px] h-[250px] rounded-full bg-teal/[0.03] blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.4em] text-primary uppercase bg-[var(--color-card)] backdrop-blur-sm rounded-full px-4 py-2 border border-foreground/[0.04]">
            <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
            Ready?
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-[5.5rem] font-black tracking-tight text-foreground leading-[1]">
            Let&apos;s build something
          </h2>
          {/* Rotating word */}
          <div className="h-[1.3em] overflow-hidden mt-2 font-display text-4xl sm:text-5xl lg:text-7xl xl:text-[5.5rem] font-black tracking-tight">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                initial={{ y: 80, opacity: 0, filter: "blur(6px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -80, opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="block italic gradient-text"
              >
                {rotatingWords[wordIndex]}.
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-muted max-w-md mx-auto leading-relaxed bg-background/60 backdrop-blur-sm rounded-xl px-5 py-3"
        >
          Have a project in mind? We&apos;d love to hear about it. Reach out and let&apos;s bring your vision to life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton strength={0.25}>
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="group relative inline-flex items-center gap-3 rounded-full bg-dark text-white px-10 py-5 text-sm font-semibold tracking-wide overflow-hidden transition-all duration-500 hover:shadow-[0_0_50px_-10px_rgba(203,93,44,0.4)] btn-shine"
            >
              <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              <span className="relative">Start a Conversation</span>
              <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </span>
            </a>
          </MagneticButton>
          <a
            href="mailto:hello@neelakar.com"
            data-cursor-hover
            className="text-sm font-medium text-muted hover:text-foreground transition-colors bg-[var(--color-card)] backdrop-blur-sm rounded-full px-6 py-3 border border-foreground/[0.04] hover:border-foreground/[0.1]"
          >
            hello@neelakar.com
          </a>
        </motion.div>
      </div>
    </section>
  );
}
