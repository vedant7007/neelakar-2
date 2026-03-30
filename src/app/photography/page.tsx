"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const categories = ["All", "Product", "Events", "Portraits", "Aerial", "Brand Films", "Studio"] as const;

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&q=80",
    alt: "Camera and photography equipment",
    category: "Product",
    span: "col-span-1 row-span-2",
    height: 500,
  },
  {
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
    alt: "Photographer at work",
    category: "Portraits",
    span: "col-span-1 row-span-1",
    height: 300,
  },
  {
    src: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&q=80",
    alt: "Studio setup with professional lighting",
    category: "Studio",
    span: "col-span-1 row-span-1",
    height: 300,
  },
  {
    src: "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=600&q=80",
    alt: "Event photography",
    category: "Events",
    span: "col-span-1 row-span-2",
    height: 500,
  },
  {
    src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&q=80",
    alt: "Portrait photography",
    category: "Portraits",
    span: "col-span-1 row-span-1",
    height: 350,
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80",
    alt: "Product photography setup",
    category: "Product",
    span: "col-span-1 row-span-1",
    height: 350,
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    alt: "Drone aerial photography",
    category: "Aerial",
    span: "col-span-2 row-span-1",
    height: 350,
  },
  {
    src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80",
    alt: "Wedding and event photography",
    category: "Brand Films",
    span: "col-span-1 row-span-1",
    height: 350,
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

export default function PhotographyPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  return (
    <>
      {/* Hero - Dark cinematic feel, taller */}
      <section className="relative flex items-center overflow-hidden bg-dark-soft noise-bg" style={{ minHeight: "110vh" }}>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-soft to-teal-dark/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(26,122,122,0.15)_0%,transparent_60%)]" />
        {/* Extra vignette for drama */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_40%,rgba(0,0,0,0.6)_100%)]" />

        <div className="relative z-10 w-full mx-auto max-w-[90rem] px-6 lg:px-12 py-40 lg:py-52">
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
                className="font-display text-6xl lg:text-8xl xl:text-[10rem] font-black tracking-tight text-white leading-[0.85]"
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
              className="mt-12 flex flex-wrap gap-4"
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

          {/* Decorative camera viewfinder */}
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

      {/* Photo Gallery - Masonry/Bento */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[11px] font-medium tracking-[0.4em] text-teal uppercase"
              >
                Our Work
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-dark leading-[1.1] mt-4"
              >
                Every frame, <span className="italic text-teal">intentional.</span>
              </motion.h2>
            </div>
          </div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? "bg-teal text-white shadow-lg shadow-teal/20"
                    : "bg-dark-soft/10 text-dark/60 hover:bg-dark-soft/20 hover:text-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[180px]">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, ease: "easeOut", duration: 0.5 }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/60 transition-all duration-500 flex items-end justify-start p-6">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="inline-block rounded-full bg-teal/90 px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Lens - Horizontal Timeline */}
      <section className="py-28 lg:py-36 bg-dark-soft">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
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

          {/* Timeline */}
          <div className="relative">
            {/* Horizontal line */}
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
                  {/* Number circle on timeline */}
                  <div className="flex items-center gap-5 mb-6">
                    <div className="relative z-10 flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-2 border-teal/40 bg-dark-soft">
                      <span className="font-display text-2xl font-black text-teal-light">
                        {step.num}
                      </span>
                    </div>
                    {/* Connector line on mobile */}
                    {i < processSteps.length - 1 && (
                      <div className="lg:hidden h-px flex-1 bg-white/10" />
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/40 leading-relaxed text-sm max-w-xs">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36 bg-teal text-white text-center relative overflow-hidden">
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
