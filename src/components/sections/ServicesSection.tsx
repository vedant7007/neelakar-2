"use client";

import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Branding & Design",
    href: "/branding-design",
    number: "01",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&q=80",
    tags: ["Logo", "Identity", "Packaging", "Strategy"],
  },
  {
    title: "Photography & Video",
    href: "/photography",
    number: "02",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
    tags: ["Product", "Events", "Brand Films", "Reels"],
  },
  {
    title: "Digital Marketing",
    href: "/digital-marketing",
    number: "03",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    tags: ["Social Media", "SEO", "Paid Ads", "Analytics"],
  },
  {
    title: "Web Design & Solutions",
    href: "/web-design",
    number: "04",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
    tags: ["Custom Sites", "E-Commerce", "UI/UX", "SEO"],
  },
  {
    title: "Workshops",
    href: "/workshops",
    number: "05",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80",
    tags: ["Photography", "Video", "Marketing", "Design"],
  },
];

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Floating image follows mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const imgX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const imgY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - 150);
      mouseY.set(e.clientY - rect.top - 100);
    };
    const el = containerRef.current;
    if (el) el.addEventListener("mousemove", handleMove);
    return () => { if (el) el.removeEventListener("mousemove", handleMove); };
  }, [mouseX, mouseY]);

  return (
    <section id="services" className="py-20 sm:py-32 lg:py-44 bg-background relative">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24">
          <div>
            <motion.span
              initial={{ opacity: 0, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
            >
              What We Do
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-dark leading-[1.1] mt-4"
            >
              Services built for
              <br />
              <span className="italic gradient-text">creative excellence.</span>
            </motion.h2>
          </div>
        </div>

        {/* Service list with floating image */}
        <div ref={containerRef} className="relative border-t border-foreground/10">
          {/* Floating preview image that follows cursor */}
          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                style={{ x: imgX, y: imgY }}
                className="absolute z-20 pointer-events-none hidden lg:block"
              >
                <div className="w-[300px] h-[200px] rounded-2xl overflow-hidden shadow-2xl shadow-black/20">
                  <Image
                    src={services[hoveredIndex].image}
                    alt={services[hoveredIndex].title}
                    width={300}
                    height={200}
                    unoptimized
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={service.href}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-cursor-hover
                className="group block border-b border-foreground/10 transition-colors hover:bg-cream/50 relative overflow-hidden shine-on-hover"
              >
                {/* Left accent line */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

                <div className="py-8 lg:py-10 flex items-center gap-6 lg:gap-12">
                  {/* Number */}
                  <span className="text-xs font-medium text-muted/30 tracking-wider w-8 shrink-0 group-hover:text-primary transition-colors duration-500 font-display">
                    {service.number}
                  </span>

                  {/* Title */}
                  <h3 className="font-display text-xl sm:text-2xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-dark group-hover:text-primary transition-colors duration-500 flex-1">
                    {service.title}
                  </h3>

                  {/* Tags — appear on hover */}
                  <div className="hidden lg:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-4 group-hover:translate-x-0">
                    {service.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-medium text-muted bg-cream px-3 py-1.5 rounded-full border border-foreground/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Arrow */}
                  <div className="shrink-0 h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full border border-foreground/10 flex items-center justify-center transition-all duration-500 group-hover:bg-dark group-hover:border-dark group-hover:scale-110">
                    <svg
                      className="h-4 w-4 lg:h-5 lg:w-5 text-muted transition-all duration-500 group-hover:text-white group-hover:rotate-[-45deg]"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
