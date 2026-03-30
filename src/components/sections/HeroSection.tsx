"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const letterVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.03 + 0.3,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

function AnimatedWord({ word, startIndex }: { word: string; startIndex: number }) {
  return (
    <span className="inline-block overflow-hidden">
      {word.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={startIndex + i}
          variants={letterVariants}
          initial="hidden"
          animate="visible"
          className="inline-block"
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-cream noise-bg">
      {/* Ambient gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-radial from-primary/[0.06] to-transparent blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-radial from-teal/[0.08] to-transparent blur-3xl" />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto w-full max-w-[90rem] px-6 lg:px-12 pb-16 lg:pb-24 pt-32">
        {/* Top line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="flex items-center gap-4 mb-12 lg:mb-16"
        >
          <div className="h-px flex-1 bg-foreground/10" />
          <span className="text-[11px] font-medium tracking-[0.4em] text-muted uppercase">Neelakar Creative House</span>
          <div className="h-px flex-1 bg-foreground/10" />
        </motion.div>

        {/* Giant headline */}
        <div className="font-display font-black text-dark leading-[0.85] tracking-[-0.03em]">
          <div className="text-[clamp(3rem,10vw,9rem)]">
            <AnimatedWord word="Ignite" startIndex={0} />
            <span className="inline-block w-[0.3em]" />
            <AnimatedWord word="Your" startIndex={6} />
          </div>
          <div className="text-[clamp(3rem,10vw,9rem)] mt-2">
            <span className="overflow-hidden inline-block">
              <motion.span
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
                className="inline-block italic gradient-text"
              >
                Brand&apos;s
              </motion.span>
            </span>
          </div>
          <div className="text-[clamp(3rem,10vw,9rem)] mt-2">
            <AnimatedWord word="Digital" startIndex={13} />
            <span className="inline-block w-[0.3em]" />
            <AnimatedWord word="Force" startIndex={20} />
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring", stiffness: 200 }}
              className="inline-block text-primary"
            >
              .
            </motion.span>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-12 lg:mt-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-t border-foreground/10 pt-8"
        >
          <p className="text-muted leading-relaxed max-w-md text-sm lg:text-base">
            We craft unbreakable digital presence through end-to-end mastery — elevating brands with visuals and strategies that dominate.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-primary hover:shadow-2xl hover:shadow-primary/20"
            >
              Start a Project
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </span>
            </a>
            <a href="#services" className="text-sm font-medium text-muted hover:text-foreground transition-colors hidden lg:block">
              Scroll to explore
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Scrolling marquee at bottom */}
      <div className="relative z-10 border-t border-foreground/5 bg-white/40 backdrop-blur-sm py-4 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex gap-16 items-center">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-16 items-center shrink-0">
              {["Branding", "Photography", "Videography", "Digital Marketing", "Web Design", "Workshops", "Creative Direction", "Visual Strategy"].map((item) => (
                <span key={`${setIdx}-${item}`} className="flex items-center gap-3 text-xs font-medium text-muted/40 tracking-[0.2em] uppercase">
                  <span className="h-1 w-1 rounded-full bg-primary/30" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
