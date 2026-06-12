"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import MouseTrailImages from "@/components/MouseTrailImages";

/* ─── Data ─── */

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
    label: "Product Photography",
  },
  {
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    label: "Behind the Lens",
  },
  {
    src: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80",
    label: "Studio Setup",
  },
  {
    src: "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=800&q=80",
    label: "Event Coverage",
  },
  {
    src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80",
    label: "Portrait Session",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80",
    label: "Product Styling",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    label: "Aerial & Drone",
  },
  {
    src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    label: "Brand Films",
  },
];

const services = [
  {
    title: "Product Photography",
    desc: "High-end product shots that make your offerings irresistible. Clean, detailed, and styled to perfection.",
  },
  {
    title: "Event Coverage",
    desc: "Candid and curated coverage of corporate events, launches, conferences, and celebrations.",
  },
  {
    title: "Brand Films",
    desc: "Cinematic short films that tell your brand story with emotion, pacing, and professional production value.",
  },
  {
    title: "Social Content",
    desc: "Scroll-stopping reels, stories, and posts crafted for engagement across every platform.",
  },
  {
    title: "Aerial & Drone",
    desc: "Breathtaking aerial perspectives for real estate, events, and cinematic brand videos.",
  },
  {
    title: "Post Production",
    desc: "Color grading, retouching, compositing, and editing that elevates raw footage into polished art.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Pre-Production",
    desc: "We plan every shot, every angle, every frame before we pick up the camera.",
  },
  {
    num: "02",
    title: "The Shoot",
    desc: "Professional lighting, expert direction, and creative instinct combine for magic.",
  },
  {
    num: "03",
    title: "Post-Production",
    desc: "Color grading, retouching, and editing that polishes every frame to perfection.",
  },
];

/* ─── Component ─── */

export default function PhotographyPage() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: galleryRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <>
      {/* Mouse trail overlay — fixed position, covers whole page */}
      <MouseTrailImages />

      {/* ═══════════════ SECTION 1 — HERO ═══════════════ */}
      <section
        className="relative flex items-center overflow-hidden bg-dark-soft noise-bg"
        style={{ minHeight: "100vh" }}
      >
        {/* Gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-soft to-teal-dark/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(62,117,135,0.15)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_40%,rgba(27,42,51,0.7)_100%)]" />

        {/* Mouse trail — rendered as fixed overlay */}

        <div className="relative z-10 w-full mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 py-32 sm:py-40 lg:py-52">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-px w-16 bg-teal-light/40" />
              <span className="text-[11px] font-medium tracking-[0.4em] text-teal-light uppercase">
                Visual Production
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 120 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="font-display text-4xl sm:text-6xl lg:text-8xl xl:text-[10rem] font-black tracking-tight text-white leading-[0.85]"
              >
                Photography
                <br />
                <span className="italic text-teal-light">&amp; Video</span>
                <span className="text-teal-light">.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-10 text-white/50 leading-relaxed max-w-xl text-lg"
            >
              Every frame tells a story. We capture the essence of your brand through
              cinematic photography and video that doesn&apos;t just document — it
              mesmerizes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12"
            >
              <a
                href="https://wa.me/+917330792205"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-teal text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-teal-light hover:shadow-2xl hover:shadow-teal/30"
              >
                Book a Shoot
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                    />
                  </svg>
                </span>
              </a>
            </motion.div>
          </div>

          {/* Camera viewfinder decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute bottom-32 right-12 lg:right-24 hidden lg:block"
          >
            <div className="w-56 h-56 rounded-full border-2 border-teal-light/20 flex items-center justify-center">
              <div className="w-40 h-40 rounded-full border border-teal-light/10 flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-teal-light/30 animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </section>

      {/* ═══════════════ SECTION 2 — HORIZONTAL SCROLL GALLERY ═══════════════ */}
      <section ref={galleryRef} className="relative bg-dark" style={{ height: "300vh" }}>
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          {/* Left-side label */}
          <div className="absolute top-12 left-6 lg:left-12 z-20">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-teal-light uppercase block"
            >
              Our Work
            </motion.span>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-white/30 text-xs mt-2 tracking-wider"
            >
              Scroll to explore
            </motion.p>
          </div>

          {/* Horizontal strip */}
          <motion.div style={{ x }} className="flex gap-6 pl-6 lg:pl-12">
            {/* Leading spacer with section title */}
            <div className="shrink-0 flex flex-col justify-center w-[280px] lg:w-[360px]">
              <h2 className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
                Every frame,
                <br />
                <span className="italic text-teal-light">intentional.</span>
              </h2>
            </div>

            {/* Photo cards */}
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.06, ease: "easeOut", duration: 0.5 }}
                className="group relative shrink-0 w-[280px] sm:w-[400px] lg:w-[500px] h-[250px] sm:h-[350px] lg:h-[450px] rounded-2xl overflow-hidden cursor-pointer"
                data-cursor-hover
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="500px"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-hover:from-black/50 transition-all duration-500" />
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-white text-sm font-semibold tracking-wide uppercase">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Trailing spacer */}
            <div className="shrink-0 w-[100px]" />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ SECTION 3 — SERVICES (Interactive List) ═══════════════ */}
      <section className="py-20 sm:py-28 lg:py-36 bg-background">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-medium tracking-[0.4em] text-teal uppercase block"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mt-4 mb-16"
          >
            Services
          </motion.h2>

          <div className="border-t border-dark/10">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.06, ease: "easeOut", duration: 0.4 }}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
                className="group border-b border-dark/10 cursor-pointer"
              >
                <div className="py-6 lg:py-8 flex items-start lg:items-center justify-between gap-6 transition-all duration-300">
                  <div className="flex items-start lg:items-center gap-6 lg:gap-10 flex-1">
                    <span className="text-xs font-medium text-foreground/30 mt-1 lg:mt-0 tabular-nums">
                      0{i + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-xl lg:text-2xl font-bold text-foreground group-hover:text-teal transition-colors duration-300">
                        {service.title}
                      </h3>
                      <motion.div
                        initial={false}
                        animate={{
                          height: hoveredService === i ? "auto" : 0,
                          opacity: hoveredService === i ? 1 : 0,
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-foreground/50 text-sm leading-relaxed mt-3 max-w-xl">
                          {service.desc}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                  <div className="shrink-0 mt-1 lg:mt-0">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark/10 group-hover:border-teal/30 group-hover:bg-teal/5 transition-all duration-300">
                      <svg
                        className="h-4 w-4 text-foreground/30 group-hover:text-teal transition-all duration-300 group-hover:rotate-45"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 4 — PROCESS TIMELINE ═══════════════ */}
      <section className="py-20 sm:py-28 lg:py-36 bg-dark-soft">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-teal-light uppercase"
            >
              Our Process
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1] mt-4"
            >
              Behind the <span className="italic text-teal-light">Lens</span>
            </motion.h2>
          </div>

          {/* Horizontal timeline */}
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-[38px] left-0 right-0 h-px bg-white/10" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, ease: "easeOut", duration: 0.5 }}
                  className="relative"
                >
                  <div className="flex items-center gap-5 mb-6">
                    <div className="relative z-10 flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-2 border-teal/40 bg-dark-soft">
                      <span className="font-display text-2xl font-black text-teal-light">
                        {step.num}
                      </span>
                    </div>
                    {i < processSteps.length - 1 && (
                      <div className="lg:hidden h-px flex-1 bg-white/10" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/40 leading-relaxed text-sm max-w-xs">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 5 — CTA ═══════════════ */}
      <section className="py-20 sm:py-28 lg:py-36 bg-teal text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
          >
            Let&apos;s capture something <span className="italic">beautiful.</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-white text-teal px-8 py-4 text-sm font-semibold tracking-wide transition-all hover:bg-dark hover:text-white hover:shadow-2xl"
            >
              Book Your Session
              <svg
                className="h-4 w-4 transition-transform group-hover:rotate-45"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </a>
            <Link
              href="/"
              className="inline-flex items-center rounded-full border border-white/30 px-8 py-4 text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
