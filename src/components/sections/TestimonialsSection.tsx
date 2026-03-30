"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const testimonials = [
  {
    quote: "Neelakar transformed our brand identity completely. Their attention to detail and creative vision helped us stand out in a crowded luxury market. The results speak for themselves.",
    name: "Priya S.",
    role: "Founder",
    company: "Luxe Gems",
    color: "bg-primary",
  },
  {
    quote: "Working with Neelakar was a game-changer for Verve Couture. Their end-to-end approach — from photography to digital strategy — gave us a cohesive presence that our customers love.",
    name: "Arjun K.",
    role: "CEO",
    company: "Verve Couture",
    color: "bg-teal",
  },
  {
    quote: "The team delivered beyond our expectations. Their digital marketing strategies doubled our online engagement within the first quarter. Truly exceptional work across every deliverable.",
    name: "Meera R.",
    role: "Marketing Director",
    company: "Bloom Events",
    color: "bg-sage",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section className="py-32 lg:py-44 bg-dark text-white relative overflow-hidden noise-bg">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-primary/[0.03] blur-[120px] pointer-events-none" />

      {/* Giant quote mark */}
      <div className="absolute top-16 lg:top-24 left-6 lg:left-12 font-display text-[20rem] lg:text-[30rem] font-black text-white/[0.015] leading-none pointer-events-none select-none">
        &ldquo;
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-6 lg:px-12">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[11px] font-medium tracking-[0.4em] text-primary-light uppercase"
        >
          Testimonials
        </motion.span>

        {/* Single large testimonial */}
        <div className="mt-16 lg:mt-24 min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <blockquote className="font-display text-2xl lg:text-4xl xl:text-5xl font-bold tracking-tight leading-[1.2] lg:leading-[1.15] max-w-4xl italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="mt-10 lg:mt-14 flex items-center gap-4">
                <div className={`h-12 w-12 rounded-full ${t.color} flex items-center justify-center text-sm font-bold text-white`}>
                  {t.name.charAt(0)}{t.name.split(" ")[1]?.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role}, {t.company}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots navigation */}
        <div className="mt-16 flex items-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 rounded-full ${
                i === active
                  ? "w-10 h-2 bg-primary"
                  : "w-2 h-2 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
          <span className="ml-4 text-xs text-white/20 tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
