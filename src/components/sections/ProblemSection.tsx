"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const words = "Most brands struggle with fragmented visuals disconnected messaging and a digital presence that fails to captivate".split(" ");

function TextReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.4"],
  });

  return (
    <p ref={ref} className="font-display text-xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.15] text-foreground/10">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        return <Word key={i} word={word} range={[start, end]} progress={scrollYProgress} />;
      })}
    </p>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const wordOpacity = useTransform(progress, range, [0.1, 1]);
  return (
    <motion.span style={{ opacity: wordOpacity }} className="inline-block mr-[0.3em] text-foreground">
      {word}
    </motion.span>
  );
}

const problems = [
  {
    num: "01",
    title: "Inconsistent\nBranding",
    desc: "Your brand looks different across every platform — confusing your audience and diluting trust.",
    // Pill/capsule shape — tall rounded cylinder
    shape: "rounded-[200px]",
    aspectRatio: "aspect-[0.62]",
    accent: "from-primary/[0.08] to-primary/[0]",
    iconColor: "text-primary",
  },
  {
    num: "02",
    title: "Weak Digital\nPresence",
    desc: "Your competitors dominate the feed while your brand stays invisible in the noise.",
    // Oval shape — elongated horizontal
    shape: "rounded-[9999px]",
    aspectRatio: "aspect-[0.62]",
    accent: "from-teal/[0.08] to-teal/[0]",
    iconColor: "text-teal",
  },
  {
    num: "03",
    title: "No Creative\nDirection",
    desc: "Without a cohesive vision, every campaign feels disconnected and forgettable.",
    // Another cylindrical shape
    shape: "rounded-[200px]",
    aspectRatio: "aspect-[0.62]",
    accent: "from-sage/[0.1] to-sage/[0]",
    iconColor: "text-sage",
  },
];

export default function ProblemSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="py-20 sm:py-32 lg:py-44 bg-background relative overflow-hidden">
      {/* Subtle background shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-[5%] w-[300px] h-[300px] rounded-full bg-primary/[0.02] blur-[80px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[250px] h-[250px] rounded-full bg-teal/[0.03] blur-[60px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase">The Visual Gap</span>
          <motion.div className="mt-4 h-px bg-gradient-to-r from-primary/40 to-transparent" style={{ width: lineWidth }} />
        </motion.div>

        {/* Scroll-reveal text — each word lights up as you scroll */}
        <div className="max-w-5xl">
          <TextReveal />
        </div>

        {/* Cylindrical/curved problem shapes */}
        <div className="mt-20 sm:mt-28 lg:mt-36 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
          {problems.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 80, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group relative"
            >
              {/* Outer capsule — larger, softer background */}
              <div className={`relative ${item.aspectRatio} ${item.shape} bg-gradient-to-b ${item.accent} border border-foreground/[0.04] backdrop-blur-sm overflow-hidden transition-all duration-700 group-hover:scale-[1.02] group-hover:border-foreground/[0.1] group-hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.1)]`}>

                {/* Inner content */}
                <div className="relative h-full flex flex-col items-center text-center px-6 sm:px-8 pt-14 sm:pt-16 pb-10 sm:pb-12">
                  {/* Floating number badge — circular */}
                  <div className={`absolute top-6 sm:top-8 left-1/2 -translate-x-1/2 h-14 w-14 sm:h-16 sm:w-16 rounded-full border border-foreground/[0.08] bg-[var(--color-card)] backdrop-blur-md flex items-center justify-center ${item.iconColor} transition-all duration-500 group-hover:scale-110 group-hover:border-foreground/[0.15]`}>
                    <span className="font-display text-base sm:text-lg font-black tracking-tight">{item.num}</span>
                  </div>

                  {/* Title — pushed down to leave room for badge */}
                  <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground leading-[1.15] whitespace-pre-line mt-16 sm:mt-20 transition-colors duration-500 group-hover:text-primary">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-5 text-sm text-muted leading-[1.7] max-w-[24ch]">
                    {item.desc}
                  </p>

                  {/* Decorative line at bottom — expands on hover */}
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 h-[2px] w-8 bg-foreground/10 group-hover:w-16 group-hover:bg-primary/40 transition-all duration-700 rounded-full" />
                </div>

                {/* Subtle inner glow on hover */}
                <div className={`absolute inset-0 ${item.shape} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} style={{
                  background: "radial-gradient(ellipse at center top, rgba(203,93,44,0.04) 0%, transparent 60%)",
                }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
