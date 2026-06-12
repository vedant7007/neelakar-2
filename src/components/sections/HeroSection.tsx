"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, useEffect } from "react";
import MagneticButton from "@/components/MagneticButton";
import TextScramble from "@/components/TextScramble";
import { useTheme } from "@/components/ThemeProvider";

const LightRays = dynamic(() => import("@/components/LightRays"), { ssr: false });

export default function HeroSection() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);

  // Mouse parallax for gradient blobs only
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
      {/* Mouse-reactive gradient blobs — subtle ambient light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          style={{ x: bgX1, y: bgY1 }}
          className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-teal/[0.06] blur-[120px]"
        />
        <motion.div
          style={{ x: bgX2, y: bgY2 }}
          className="absolute top-[30%] right-[0%] w-[600px] h-[600px] rounded-full bg-primary/[0.05] blur-[140px]"
        />
        <motion.div
          style={{ x: bgX3, y: bgY3 }}
          className="absolute bottom-[0%] left-[30%] w-[400px] h-[400px] rounded-full bg-yellow/[0.15] blur-[100px]"
        />
      </div>

      {/* Light rays — dark mode only */}
      {theme === "dark" && (
        <div className="absolute inset-0 z-[1] opacity-70">
          <LightRays
            raysOrigin="top-center"
            raysColor="#5a9aae"
            raysSpeed={0.5}
            lightSpread={2}
            rayLength={3}
            followMouse={true}
            mouseInfluence={0.3}
            noiseAmount={0}
            distortion={0}
            pulsating
            fadeDistance={1.2}
            saturation={0.6}
          />
        </div>
      )}

      {/* Interactive dot grid background — light mode */}
      {theme === "light" && (
        <div className="absolute inset-0 z-[1] pointer-events-none opacity-[0.15]" style={{
          backgroundImage: "radial-gradient(circle, var(--color-teal) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />
      )}

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none z-[2]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`
      }} />

      {/* Content */}
      <motion.div
        style={{ y, opacity, scale: textScale }}
        className="relative z-10 mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-12"
      >
        <div className="flex flex-col items-center text-center">
          {/* Badge with background */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.9, duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-foreground/[0.08] bg-[var(--color-card)] backdrop-blur-sm px-5 py-2.5 text-[11px] font-medium tracking-[0.3em] text-muted uppercase shadow-sm">
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-primary"
              />
              <TextScramble text="Neelakar Creative House" delay={2900} speed={25} />
            </span>
          </motion.div>

          {/* Giant headline */}
          <div className="mt-10 lg:mt-14 space-y-1 px-4">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 120, filter: "blur(8px)" }}
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{ delay: 2.0, duration: 0.9, ease: "easeOut" }}
                className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-black tracking-[-0.04em] text-foreground leading-[0.95]"
              >
                Crafting
              </motion.h1>
            </div>
            <div className="py-3 sm:py-4">
              <motion.h1
                initial={{ y: 120, filter: "blur(8px)" }}
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{ delay: 2.15, duration: 0.9, ease: "easeOut" }}
                className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-black tracking-[-0.04em] leading-[1.05]"
              >
                <span className="gradient-text italic inline-block pr-6">Iconic</span>
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 120, filter: "blur(8px)" }}
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{ delay: 2.3, duration: 0.9, ease: "easeOut" }}
                className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-black tracking-[-0.04em] text-foreground leading-[0.95]"
              >
                Brands<span className="text-primary">.</span>
              </motion.h1>
            </div>
          </div>

          {/* Subtitle with semi-transparent bg for readability */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 2.5, duration: 0.7 }}
            className="mt-8"
          >
            <p className="text-muted leading-relaxed max-w-md text-base lg:text-lg bg-cream/60 backdrop-blur-sm rounded-2xl px-6 py-3">
              Elevating brands through visuals, strategy, and creative excellence that dominates every landscape.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 2.7, duration: 0.7 }}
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
                className="group inline-flex items-center gap-2.5 rounded-full border border-foreground/10 bg-[var(--color-card)] backdrop-blur-sm px-7 py-4 text-sm font-medium text-foreground tracking-wide transition-all duration-300 hover:bg-foreground hover:text-white hover:border-foreground"
              >
                Explore Services
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Trusted by strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.0, duration: 0.8 }}
            className="mt-16 hidden sm:flex items-center gap-4 sm:gap-8 bg-[var(--color-card)] backdrop-blur-sm rounded-full px-4 sm:px-8 py-3 border border-foreground/[0.04]"
          >
            <span className="text-[10px] text-muted/60 tracking-[0.2em] uppercase">Trusted by</span>
            <div className="flex items-center gap-6">
              {["Luxe Gems", "Verve Couture", "Bloom Events"].map((name) => (
                <span key={name} className="text-[11px] font-medium text-foreground/30 tracking-wider">{name}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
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
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-foreground/[0.04] bg-[var(--color-card)] backdrop-blur-sm py-3.5 overflow-hidden">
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
