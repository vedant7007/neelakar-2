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

export default function ShowcaseSection() {
  // This container's height = number of items * 100vh
  // Each image sticks while the next one scrolls up OVER it
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-cream relative">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12 pt-28 lg:pt-36">
        {/* Header */}
        <div className="text-center mb-20">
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
            className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-dark leading-[1.05] mt-4"
          >
            Our latest <span className="italic gradient-text">creations.</span>
          </motion.h2>
        </div>
      </div>

      {/* Sticky stacking cards — each card is sticky, next card scrolls OVER it */}
      <div ref={containerRef}>
        {showcaseItems.map((item, i) => (
          <StickyCard key={item.label} item={item} index={i} total={showcaseItems.length} />
        ))}
      </div>

      <div className="h-[10vh]" />
    </section>
  );
}

function StickyCard({ item, index, total }: {
  item: typeof showcaseItems[0]; index: number; total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  // As user scrolls past this card, it scales down slightly and dims
  // giving the illusion that the next card is emerging from behind it
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const brightness = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.5], ["0px", "24px"]);

  // Parallax on the inner image
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  // The last card doesn't need to shrink
  const isLast = index === total - 1;

  return (
    <div
      ref={cardRef}
      className="h-screen"
      style={{ zIndex: index }}
    >
      <motion.div
        style={{
          scale: isLast ? 1 : scale,
          borderRadius,
        }}
        className="sticky top-0 h-screen w-full overflow-hidden"
      >
        <div className="absolute inset-0">
          {/* Use a subscription-based approach for brightness */}
          <BrightnessOverlay brightness={brightness} isLast={isLast} />

          {/* Parallax image */}
          <motion.div style={{ y: imgY }} className="absolute inset-[-15%]">
            <Image
              src={item.src}
              alt={item.label}
              fill
              unoptimized
              className="object-cover"
            />
          </motion.div>

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
          <div className="absolute inset-0 bg-dark/10" />
        </div>

        {/* Content at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16 z-10">
          <div className="mx-auto max-w-[90rem] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase">{item.category}</span>
              <h3 className="font-display text-3xl lg:text-5xl font-bold text-white mt-2 tracking-tight">{item.label}</h3>
              <p className="text-sm text-white/50 mt-2 max-w-md">{item.desc}</p>
            </div>

            <div className="flex items-center gap-6">
              <span className="font-display text-7xl lg:text-9xl font-black text-white/[0.08] leading-none">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Component to handle brightness overlay since we can't use motion values directly in filter
function BrightnessOverlay({ brightness, isLast }: { brightness: MotionValue<number>; isLast: boolean }) {
  const opacity = useTransform(brightness, [1, 0.5], [0, 0.5]);

  if (isLast) return null;

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 bg-black z-10 pointer-events-none"
    />
  );
}
