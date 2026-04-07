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
    <p ref={ref} className="font-display text-xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.15] text-dark/10">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        return <Word key={i} word={word} range={[start, end]} progress={scrollYProgress} />;
      })}
    </p>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const opacity = useTransform(progress, range, [0.1, 1]);
  const color = useTransform(progress, range, ["rgba(26,26,26,0.1)", "rgba(26,26,26,1)"]);

  return (
    <motion.span style={{ color }} className="inline-block mr-[0.3em] transition-colors">
      {word}
    </motion.span>
  );
}

export default function ProblemSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="py-20 sm:py-32 lg:py-44 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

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

        {/* Three problems with staggered scroll-in */}
        <div className="mt-16 sm:mt-24 lg:mt-32 grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16">
          {[
            { num: "01", title: "Inconsistent\nBranding", desc: "Your brand looks different across every platform — confusing your audience and diluting trust." },
            { num: "02", title: "Weak Digital\nPresence", desc: "Your competitors dominate the feed while your brand stays invisible in the noise." },
            { num: "03", title: "No Creative\nDirection", desc: "Without a cohesive vision, every campaign feels disconnected and forgettable." },
          ].map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 60, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group"
            >
              <div className="rounded-2xl bg-white/70 backdrop-blur-sm border border-foreground/[0.04] p-6 sm:p-8 transition-all duration-500 hover:bg-white hover:shadow-lg hover:shadow-black/[0.03] hover:border-foreground/[0.08]">
                <span className="font-display text-5xl lg:text-6xl font-black text-foreground/[0.06] group-hover:text-primary/[0.12] transition-colors duration-700">
                  {item.num}
                </span>
                <h3 className="font-display text-xl lg:text-2xl font-bold tracking-tight text-dark leading-tight -mt-2 whitespace-pre-line group-hover:text-primary transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm text-muted leading-[1.8]">{item.desc}</p>
                <div className="mt-6 h-[2px] w-0 group-hover:w-12 bg-primary/30 transition-all duration-700 rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
