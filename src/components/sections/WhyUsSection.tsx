"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const steps = 50;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { value: 50, suffix: "+", label: "Projects", color: "text-primary" },
  { value: 30, suffix: "+", label: "Clients", color: "text-teal" },
  { value: 5, suffix: "+", label: "Industries", color: "text-sage" },
  { value: 100, suffix: "%", label: "Satisfaction", color: "text-primary-light" },
];

const reasons = [
  {
    title: "Craft-First Approach",
    desc: "Every pixel, every frame, every word — intentionally crafted. We don't do templates. We create custom solutions that feel unmistakably yours.",
    icon: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
  },
  {
    title: "Strategy Meets Soul",
    desc: "Data-driven decisions wrapped in creative brilliance. We don't just make things look good — we make them work, convert, and grow.",
    icon: "M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5",
  },
  {
    title: "End-to-End Mastery",
    desc: "From the first spark of an idea to the final pixel on screen — we handle everything. Photography, video, branding, web, marketing. One team, zero gaps.",
    icon: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z",
  },
];

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Stats band with glassmorphism */}
      <div className="relative py-16 sm:py-24 lg:py-32 bg-dark noise-bg overflow-hidden">
        {/* Animated gradient orbs behind */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            style={{ y: bgY }}
            className="absolute top-[-20%] right-[10%] w-[400px] h-[400px] rounded-full bg-primary/[0.08] blur-[100px]"
          />
          <motion.div
            style={{ y: bgY }}
            className="absolute bottom-[-20%] left-[10%] w-[300px] h-[300px] rounded-full bg-teal/[0.1] blur-[80px]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[90rem] px-6 lg:px-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-medium tracking-[0.4em] text-primary-light uppercase"
          >
            In Numbers
          </motion.span>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative group"
              >
                {/* Pill-shaped stat card */}
                <div className="rounded-[100px] aspect-[0.85] bg-white/[0.04] backdrop-blur-md border border-white/[0.06] p-6 sm:p-8 flex flex-col items-center justify-center text-center transition-all duration-500 hover:bg-white/[0.08] hover:border-white/[0.12] hover:shadow-2xl hover:shadow-white/[0.02] hover:-translate-y-1">
                  <div className={`font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter ${stat.color}`}>
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-3 text-[10px] text-white/40 uppercase tracking-[0.25em]">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us — with glassmorphic stacked cards */}
      <div className="py-20 sm:py-32 lg:py-44 bg-background relative">
        {/* Subtle gradient mesh */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[20%] right-[5%] w-[30vw] h-[30vw] bg-gradient-radial from-teal/[0.03] to-transparent blur-[80px]" />
          <div className="absolute bottom-[10%] left-[10%] w-[25vw] h-[25vw] bg-gradient-radial from-primary/[0.03] to-transparent blur-[60px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[90rem] px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Left — heading */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start static">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
              >
                Why Neelakar
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.05] mt-4"
              >
                Why everyone
                <br />
                <span className="italic gradient-text">chooses us.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-muted leading-relaxed max-w-sm text-sm"
              >
                We&apos;re not just another agency. We&apos;re the creative force that brands trust to transform their entire digital presence.
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-8 h-px w-16 bg-primary/30"
              />
            </div>

            {/* Right — glassmorphic reason cards */}
            <div className="lg:col-span-6 lg:col-start-7 space-y-6">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="group"
                >
                  <div className="relative rounded-full bg-[var(--color-card)] backdrop-blur-xl border border-[var(--color-card-border)] shadow-[0_4px_40px_-12px_rgba(0,0,0,0.06)] overflow-hidden transition-all duration-500 hover:shadow-[0_8px_60px_-12px_rgba(0,0,0,0.1)] hover:border-foreground/[0.1]">
                    {/* Gradient accent on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.04] to-teal/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative flex items-center gap-5 sm:gap-6 px-6 sm:px-8 py-6 sm:py-7">
                      {/* Circular icon badge */}
                      <div className="shrink-0 h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-cream to-warm-grey flex items-center justify-center text-primary group-hover:from-primary/10 group-hover:to-teal/10 group-hover:scale-110 transition-all duration-500">
                        <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d={reason.icon} />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                          {reason.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-muted leading-[1.6]">
                          {reason.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
