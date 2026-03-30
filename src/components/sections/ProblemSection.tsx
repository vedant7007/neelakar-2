"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ProblemSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="py-32 lg:py-44 bg-dark text-white relative overflow-hidden noise-bg">
      {/* Large background number */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 font-display text-[30vw] font-black text-white/[0.015] leading-none pointer-events-none select-none">
        ?
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-6 lg:px-12">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-[11px] font-medium tracking-[0.4em] text-primary-light uppercase">The Visual Gap</span>
          <motion.div className="mt-4 h-px bg-gradient-to-r from-primary/40 to-transparent" style={{ width: lineWidth }} />
        </motion.div>

        {/* Editorial text layout - NOT cards */}
        <div className="space-y-24 lg:space-y-32">
          {/* Item 1 - Left aligned, large */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid lg:grid-cols-12 gap-6 items-end"
          >
            <div className="lg:col-span-7">
              <span className="text-7xl lg:text-9xl font-display font-black text-white/[0.12]">01</span>
              <h3 className="font-display text-3xl lg:text-5xl font-bold tracking-tight leading-[1.1] -mt-6 lg:-mt-10">
                Inconsistent
                <br />
                <span className="italic text-primary-light">Branding</span>
              </h3>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="border-l border-white/10 pl-6">
                <p className="text-white/50 text-sm leading-relaxed">
                  Your brand looks different across every platform — confusing your audience, diluting trust, and making you forgettable in a market that demands consistency.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Item 2 - Right aligned */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid lg:grid-cols-12 gap-6 items-end"
          >
            <div className="lg:col-span-4 order-2 lg:order-1">
              <div className="border-l border-white/10 pl-6">
                <p className="text-white/50 text-sm leading-relaxed">
                  Your competitors dominate every feed while your brand stays invisible — lost in the noise of an overcrowded digital landscape that moves faster every day.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 order-1 lg:order-2 text-right">
              <span className="text-7xl lg:text-9xl font-display font-black text-white/[0.12]">02</span>
              <h3 className="font-display text-3xl lg:text-5xl font-bold tracking-tight leading-[1.1] -mt-6 lg:-mt-10">
                Weak Digital
                <br />
                <span className="italic text-teal-light">Presence</span>
              </h3>
            </div>
          </motion.div>

          {/* Item 3 - Center */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-7xl lg:text-9xl font-display font-black text-white/[0.12]">03</span>
            <h3 className="font-display text-3xl lg:text-5xl font-bold tracking-tight leading-[1.1] -mt-6 lg:-mt-10">
              No Creative
              <span className="italic text-primary-light"> Direction</span>
            </h3>
            <p className="mt-8 text-white/50 text-sm leading-relaxed max-w-lg mx-auto">
              Without a cohesive creative vision, every campaign feels disconnected — failing to leave the lasting impression your brand truly deserves.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
