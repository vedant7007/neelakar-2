"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const showcaseItems = [
  {
    src: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
    label: "Brand Identity",
    category: "Branding",
    desc: "Complete visual identity system for luxury fashion brand",
  },
  {
    src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200&q=80",
    label: "Portrait Series",
    category: "Photography",
    desc: "Editorial portrait campaign for emerging artists",
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    label: "Growth Campaign",
    category: "Digital Marketing",
    desc: "Multi-channel digital strategy with 300% ROI",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80",
    label: "Product Shoot",
    category: "Photography",
    desc: "Premium product photography for e-commerce",
  },
];

function ScrollCard({ item, index }: { item: typeof showcaseItems[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Smoother, more dramatic reveal — starts from small curved pill, opens up
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.6], [0.75, 0.97, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.4, 0.6], ["80px", "40px", "24px"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.35, 1.08, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.5]);
  const y = useTransform(scrollYProgress, [0, 0.4], [120, 0]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -2 : 2, 0]);

  // Alternate left/right positioning
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, rotate }}
      className={`flex justify-start ${isEven ? "lg:justify-start" : "lg:justify-end"}`}
    >
      <div className={`w-full ${isEven ? "lg:w-[80%]" : "lg:w-[75%]"}`}>
        {/* Image */}
        <motion.div
          style={{ scale, borderRadius }}
          className="relative aspect-[16/10] overflow-hidden shadow-2xl shadow-dark/10 group will-change-transform glow-hover"
          data-cursor-hover
        >
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image src={item.src} alt={item.label} fill unoptimized className="object-cover transition-all duration-700 group-hover:scale-105" />
          </motion.div>

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Number watermark */}
          <div className="absolute top-4 right-6 font-display text-6xl lg:text-8xl font-black text-white/[0.06] leading-none pointer-events-none">
            {String(index + 1).padStart(2, "0")}
          </div>

          {/* Hover content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
            <span className="text-[10px] tracking-[0.3em] text-white/60 uppercase">{item.category}</span>
            <h3 className="text-lg lg:text-xl font-bold text-white mt-1">{item.label}</h3>
          </div>
        </motion.div>

        {/* Caption below */}
        <div className="mt-5 flex items-center justify-between px-1">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-muted uppercase">{item.category}</span>
            <h3 className="text-lg font-bold text-foreground mt-0.5 font-display">{item.label}</h3>
            <p className="text-sm text-muted mt-1">{item.desc}</p>
          </div>
          <div className="h-10 w-10 rounded-full border border-foreground/10 flex items-center justify-center hover:bg-dark hover:border-dark hover:text-white text-muted transition-all duration-300 shrink-0" data-cursor-hover>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShowcaseSection() {
  return (
    <section className="py-20 sm:py-28 lg:py-36 bg-cream relative overflow-hidden">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.span
            initial={{ opacity: 0, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
          >
            Selected Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.05] mt-4"
          >
            Our latest <span className="italic gradient-text">creations.</span>
          </motion.h2>
        </div>

        {/* Alternating scroll cards — NOT full screen */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-24">
          {showcaseItems.map((item, i) => (
            <ScrollCard key={item.label} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
