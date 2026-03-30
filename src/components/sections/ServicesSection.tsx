"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

const services = [
  {
    title: "Branding & Design",
    description: "From logos to complete brand systems — we craft identities that resonate across every touchpoint and make you unforgettable.",
    href: "/branding-design",
    number: "01",
    tags: ["Logo Design", "Brand Identity", "Packaging", "Print"],
  },
  {
    title: "Photography & Video",
    description: "Cinematic captures of products, events, and stories that mesmerize audiences and outshine every competitor in your space.",
    href: "/photography",
    number: "02",
    tags: ["Product Shoots", "Events", "Brand Films", "Reels"],
  },
  {
    title: "Digital Marketing",
    description: "Data-driven strategies across all channels — turning clicks into customers and followers into loyal brand advocates.",
    href: "/digital-marketing",
    number: "03",
    tags: ["Social Media", "SEO", "Paid Ads", "Analytics"],
  },
  {
    title: "Web Design & Solutions",
    description: "Sleek, high-converting sites optimized for speed, SEO, and user obsession — websites that don't just look beautiful, they perform.",
    href: "/web-design",
    number: "04",
    tags: ["Custom Sites", "E-Commerce", "UI/UX", "Landing Pages"],
  },
  {
    title: "Workshops",
    description: "Learn visual storytelling and digital marketing through hands-on workshops led by industry professionals who've done it all.",
    href: "/workshops",
    number: "05",
    tags: ["Photography", "Video", "Marketing", "Design"],
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="services" className="py-32 lg:py-44 bg-background relative">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
            >
              What We Do
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-dark leading-[1.1] mt-4"
            >
              Services built for
              <br />
              <span className="italic gradient-text">creative excellence.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-muted max-w-xs leading-relaxed"
          >
            Hover to explore. Click to dive deeper into each service we offer.
          </motion.p>
        </div>

        {/* Interactive service list */}
        <div className="border-t border-foreground/10">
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
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
                className="group block border-b border-foreground/10 transition-colors hover:bg-cream/50"
              >
                <div className="py-8 lg:py-10 flex items-center gap-6 lg:gap-12">
                  {/* Number */}
                  <span className="text-xs font-medium text-muted/40 tracking-wider w-8 shrink-0">
                    {service.number}
                  </span>

                  {/* Title */}
                  <h3 className="font-display text-2xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-dark group-hover:text-primary transition-colors duration-300 flex-1">
                    {service.title}
                  </h3>

                  {/* Arrow */}
                  <div className="shrink-0 h-12 w-12 lg:h-14 lg:w-14 rounded-full border border-foreground/10 flex items-center justify-center transition-all duration-300 group-hover:bg-dark group-hover:border-dark group-hover:scale-110">
                    <svg
                      className="h-4 w-4 lg:h-5 lg:w-5 text-muted transition-all duration-300 group-hover:text-white group-hover:rotate-[-45deg]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </div>
                </div>

                {/* Expandable content */}
                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 lg:pb-10 pl-14 lg:pl-20 flex flex-col lg:flex-row gap-6 lg:gap-16">
                        <p className="text-sm text-muted leading-relaxed max-w-md">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.tags.map((tag) => (
                            <span key={tag} className="text-[11px] font-medium text-muted bg-cream px-3 py-1.5 rounded-full border border-foreground/5">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
