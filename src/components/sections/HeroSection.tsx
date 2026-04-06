"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import MagneticButton from "@/components/MagneticButton";
import TextScramble from "@/components/TextScramble";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);

  // Mouse parallax for background elements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { damping: 40, stiffness: 90 });
  const smoothMouseY = useSpring(mouseY, { damping: 40, stiffness: 90 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  const bgX1 = useTransform(smoothMouseX, [-1, 1], [-30, 30]);
  const bgY1 = useTransform(smoothMouseY, [-1, 1], [-20, 20]);
  const bgX2 = useTransform(smoothMouseX, [-1, 1], [20, -20]);
  const bgY2 = useTransform(smoothMouseY, [-1, 1], [15, -15]);
  const bgX3 = useTransform(smoothMouseX, [-1, 1], [-15, 15]);
  const bgY3 = useTransform(smoothMouseY, [-1, 1], [-25, 25]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-cream"
    >
      {/* Interactive gradient blobs that follow mouse */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          style={{ x: bgX1, y: bgY1 }}
          className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-teal/[0.07] blur-[120px]"
        />
        <motion.div
          style={{ x: bgX2, y: bgY2 }}
          className="absolute top-[30%] right-[0%] w-[600px] h-[600px] rounded-full bg-primary/[0.06] blur-[140px]"
        />
        <motion.div
          style={{ x: bgX3, y: bgY3 }}
          className="absolute bottom-[0%] left-[30%] w-[400px] h-[400px] rounded-full bg-yellow/[0.2] blur-[100px]"
        />

        {/* Floating geometric shapes that move with mouse */}
        <motion.div
          style={{ x: useTransform(smoothMouseX, [-1, 1], [-50, 50]), y: useTransform(smoothMouseY, [-1, 1], [-40, 40]) }}
          className="absolute top-[15%] right-[12%]"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 rounded-2xl border border-teal/10 bg-teal/[0.03]"
          />
        </motion.div>
        <motion.div
          style={{ x: useTransform(smoothMouseX, [-1, 1], [30, -30]), y: useTransform(smoothMouseY, [-1, 1], [20, -20]) }}
          className="absolute bottom-[25%] left-[8%]"
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="w-14 h-14 rounded-full border border-primary/10 bg-primary/[0.03]"
          />
        </motion.div>
        <motion.div
          style={{ x: useTransform(smoothMouseX, [-1, 1], [-20, 20]), y: useTransform(smoothMouseY, [-1, 1], [-30, 30]) }}
          className="absolute top-[60%] right-[25%]"
        >
          <div className="w-6 h-6 rounded-full bg-primary/[0.08]" />
        </motion.div>
        <motion.div
          style={{ x: useTransform(smoothMouseX, [-1, 1], [15, -15]), y: useTransform(smoothMouseY, [-1, 1], [10, -10]) }}
          className="absolute top-[25%] left-[35%]"
        >
          <div className="w-4 h-4 rounded-full bg-teal/[0.1]" />
        </motion.div>
        <motion.div
          style={{ x: useTransform(smoothMouseX, [-1, 1], [-25, 25]), y: useTransform(smoothMouseY, [-1, 1], [20, -20]) }}
          className="absolute bottom-[35%] right-[8%]"
        >
          <motion.div
            animate={{ rotate: 180 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 rotate-45 rounded-lg border border-primary/8"
          />
        </motion.div>
      </div>

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`
      }} />

      {/* Content with scroll parallax */}
      <motion.div
        style={{ y, opacity, scale: textScale }}
        className="relative z-10 mx-auto w-full max-w-[90rem] px-6 lg:px-12"
      >
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 2.9, duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-foreground/[0.06] bg-white/70 backdrop-blur-sm px-5 py-2 text-[11px] font-medium tracking-[0.3em] text-muted uppercase shadow-sm">
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-primary"
              />
              <TextScramble text="Neelakar Creative House" delay={2900} speed={25} />
            </span>
          </motion.div>

          {/* Giant headline with blur-in animation */}
          <div className="mt-10 lg:mt-14 space-y-1">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 120, filter: "blur(8px)" }}
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{ delay: 3.0, duration: 0.9, ease: "easeOut" }}
                className="font-display text-[clamp(3.5rem,10vw,10rem)] font-black tracking-[-0.04em] text-dark leading-[0.85]"
              >
                We Craft
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 120, filter: "blur(8px)" }}
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{ delay: 3.15, duration: 0.9, ease: "easeOut" }}
                className="font-display text-[clamp(3.5rem,10vw,10rem)] font-black tracking-[-0.04em] leading-[0.85]"
              >
                <span className="gradient-text italic">Digital</span>
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 120, filter: "blur(8px)" }}
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{ delay: 3.3, duration: 0.9, ease: "easeOut" }}
                className="font-display text-[clamp(3.5rem,10vw,10rem)] font-black tracking-[-0.04em] text-dark leading-[0.85]"
              >
                Magic<span className="text-primary">.</span>
              </motion.h1>
            </div>
          </div>

          {/* Subtitle with blur-in */}
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 3.5, duration: 0.7 }}
            className="mt-8 text-muted leading-relaxed max-w-md text-base lg:text-lg"
          >
            Elevating brands through visuals, strategy, and creative excellence that dominates every landscape.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 3.7, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton strength={0.2}>
              <a
                href="https://wa.me/+917330792205"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="group relative inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold tracking-wide overflow-hidden transition-all duration-500 hover:shadow-[0_0_50px_-10px_rgba(203,93,44,0.4)]"
              >
                <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <span className="relative">Start a Project</span>
                <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </span>
              </a>
            </MagneticButton>
            <MagneticButton strength={0.15}>
              <a
                href="#services"
                data-cursor-hover
                className="group inline-flex items-center gap-2.5 rounded-full border border-foreground/10 px-7 py-4 text-sm font-medium text-foreground tracking-wide transition-all duration-300 hover:bg-foreground hover:text-white hover:border-foreground"
              >
                Explore Services
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-foreground/15 flex items-start justify-center pt-1.5"
        >
          <motion.div
            animate={{ height: ["4px", "10px", "4px"], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 rounded-full bg-foreground/30"
          />
        </motion.div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-foreground/[0.04] bg-white/50 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex gap-16 items-center">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-16 items-center shrink-0">
              {["Branding", "Photography", "Videography", "Digital Marketing", "Web Design", "Workshops", "Creative Direction", "Visual Strategy"].map((item) => (
                <span key={`${setIdx}-${item}`} className="flex items-center gap-3 text-[10px] font-medium text-foreground/20 tracking-[0.2em] uppercase">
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
