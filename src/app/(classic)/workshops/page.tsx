"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const workshops = [
  {
    title: "Photography Masterclass",
    duration: "2 Days",
    level: "All Levels",
    desc: "Composition, lighting, camera settings, and post-processing techniques for stunning visual results.",
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80",
    span: "lg:col-span-2 lg:row-span-2",
    accent: "primary",
  },
  {
    title: "Video Production",
    duration: "3 Days",
    level: "Intermediate",
    desc: "Cinematic storytelling, shooting techniques, and professional editing workflows from concept to final cut.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
    span: "lg:col-span-2",
    accent: "teal",
  },
  {
    title: "Brand Design Bootcamp",
    duration: "2 Days",
    level: "Beginner",
    desc: "Intensive hands-on sessions on logo design, brand identity, typography, and color theory.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b8?w=800&q=80",
    span: "lg:col-span-1 lg:row-span-2",
    accent: "sage",
  },
  {
    title: "Social Media Strategy",
    duration: "1 Day",
    level: "All Levels",
    desc: "Content calendars, engagement strategies, and growth tactics for Instagram, LinkedIn, and beyond.",
    image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&q=80",
    span: "lg:col-span-1",
    accent: "primary",
  },
  {
    title: "Digital Marketing 101",
    duration: "2 Days",
    level: "Beginner",
    desc: "SEO, paid ads, email marketing, and analytics fundamentals for business owners and marketers.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    span: "lg:col-span-1",
    accent: "teal",
  },
  {
    title: "Creative Direction",
    duration: "1 Day",
    level: "Advanced",
    desc: "Art direction, mood boarding, visual storytelling, and campaign conceptualization masterclass.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    span: "lg:col-span-2",
    accent: "primary",
  },
];

const expectations = [
  {
    icon: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25",
    title: "Hands-On Learning",
    desc: "No lectures. Real projects, real tools, real feedback from professionals.",
    step: "01",
  },
  {
    icon: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z",
    title: "Small Batches",
    desc: "Limited seats ensure personal attention and meaningful interaction.",
    step: "02",
  },
  {
    icon: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z",
    title: "Certificate",
    desc: "Walk away with a portfolio piece and professional certification.",
    step: "03",
  },
];

export default function WorkshopsPage() {
  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-cream noise-bg">
        {/* Dot pattern + gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/[0.04] via-transparent to-transparent" />
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: "radial-gradient(circle, #1a1a1a 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* floating orbs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute top-1/4 right-[10%] h-72 w-72 rounded-full bg-primary/10 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
            className="absolute bottom-1/3 left-[5%] h-64 w-64 rounded-full bg-teal/10 blur-3xl"
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 pb-16 lg:pb-24 pt-28 sm:pt-32">
          {/* Badge with pulsing dot */}
          <motion.div
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 mb-8 rounded-full border border-foreground/10 bg-[var(--color-card)] backdrop-blur-sm px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-[11px] font-medium tracking-[0.3em] text-foreground/70 uppercase">
              Now Enrolling
            </span>
          </motion.div>

          {/* Title */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display text-5xl sm:text-6xl lg:text-8xl xl:text-[10rem] font-black tracking-tight text-foreground leading-[0.9]"
            >
              Workshops<span className="text-primary">.</span>
            </motion.h1>
          </div>

          {/* Subtitle + stats */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            className="mt-8 grid lg:grid-cols-2 gap-8 items-end border-t border-foreground/10 pt-8"
          >
            <p className="text-muted leading-relaxed max-w-md">
              Hands-on learning experiences led by industry professionals. Master the skills that
              matter — from camera to canvas to campaign.
            </p>
            <div className="flex justify-start lg:justify-end gap-6 sm:gap-10">
              <div className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-primary">6</div>
                <div className="text-[10px] text-muted uppercase tracking-wider mt-1">
                  Programs
                </div>
              </div>
              <div className="w-px bg-foreground/10" />
              <div className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-teal">1-3</div>
                <div className="text-[10px] text-muted uppercase tracking-wider mt-1">
                  Day Format
                </div>
              </div>
              <div className="w-px bg-foreground/10" />
              <div className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-sage">100%</div>
                <div className="text-[10px] text-muted uppercase tracking-wider mt-1">
                  Hands-On
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ BENTO GRID OF WORKSHOPS ═══════════ */}
      <section className="py-20 sm:py-28 lg:py-36 bg-background relative overflow-hidden">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 relative">
          <motion.span
            initial={{ opacity: 0, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
          >
            Programs
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="font-display text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mt-4 mb-16"
          >
            Upcoming <span className="italic gradient-text">workshops.</span>
          </motion.h2>

          {/* Bento grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(320px,auto)] gap-4 sm:gap-5">
            {workshops.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: "easeOut" }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                className={`group relative overflow-hidden rounded-3xl bg-[var(--color-card)] backdrop-blur-sm border border-foreground/[0.06] hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 cursor-default ${w.span}`}
              >
                {/* gradient border glow */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-teal/10 to-transparent blur-xl" />
                </div>

                <div className="relative h-full flex flex-col">
                  {/* Image header */}
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <Image
                      src={w.image}
                      alt={w.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    {/* gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-card)] via-[var(--color-card)]/20 to-transparent" />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                        <svg
                          className="h-3 w-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {w.duration}
                      </span>
                      <span className="text-[10px] font-semibold text-white bg-primary/80 backdrop-blur-md px-2.5 py-1 rounded-full">
                        {w.level}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col p-5 sm:p-6">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
                      {w.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mt-3 flex-1">{w.desc}</p>

                    {/* Arrow */}
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-[10px] font-medium tracking-[0.3em] text-muted uppercase">
                        Explore
                      </span>
                      <div className="h-10 w-10 rounded-full border border-foreground/10 bg-[var(--color-card)] flex items-center justify-center transition-all duration-500 group-hover:bg-primary group-hover:border-primary group-hover:rotate-45">
                        <svg
                          className="h-4 w-4 text-foreground/60 group-hover:text-white transition-colors"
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
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHAT TO EXPECT — HORIZONTAL TIMELINE ═══════════ */}
      <section className="py-20 sm:py-28 bg-cream noise-bg relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #1a1a1a 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 relative">
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <motion.span
              initial={{ opacity: 0, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
            >
              The Experience
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mt-4"
            >
              What to <span className="italic gradient-text">expect.</span>
            </motion.h3>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Connecting line (desktop) */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="hidden md:block absolute top-10 left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-primary/40 via-teal/40 to-sage/40"
            />
            {/* Connecting line (mobile - vertical) */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
              className="md:hidden absolute top-12 bottom-12 left-10 w-px bg-gradient-to-b from-primary/40 via-teal/40 to-sage/40"
            />

            <div className="grid md:grid-cols-3 gap-10 md:gap-8 relative">
              {expectations.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.15, duration: 0.6, ease: "easeOut" }}
                  className="relative flex md:flex-col items-start md:items-center gap-5 md:text-center"
                >
                  {/* Node circle */}
                  <div className="relative shrink-0">
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl" />
                    <div className="relative h-20 w-20 rounded-full bg-[var(--color-card)] backdrop-blur-sm border border-foreground/[0.08] flex items-center justify-center shadow-lg">
                      <svg
                        className="h-8 w-8 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d={item.icon}
                        />
                      </svg>
                    </div>
                    {/* Step badge */}
                    <div className="absolute -top-1 -right-1 h-7 w-7 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center border-2 border-cream">
                      {item.step}
                    </div>
                  </div>

                  <div className="md:mt-6 flex-1 md:flex-none">
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted mt-2 leading-relaxed md:max-w-[220px] md:mx-auto">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-20 sm:py-28 lg:py-36 bg-dark text-white text-center noise-bg relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="font-display text-4xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
          >
            Ready to <span className="italic text-primary-light">level up</span> your skills?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="mt-6 text-white/40 max-w-md mx-auto text-sm"
          >
            Limited seats available. Reserve your spot and learn from the best in the industry.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-primary text-white px-8 py-4 text-sm font-semibold transition-all hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30"
            >
              Enroll Now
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
              className="inline-flex items-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold hover:bg-white/5 transition-colors"
            >
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
