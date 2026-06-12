"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const testimonials = [
  {
    quote: "Neelakar transformed our brand identity completely. Their attention to detail and creative vision helped us stand out in a crowded luxury market.",
    name: "Priya S.",
    role: "Founder",
    company: "Luxe Gems",
    accent: "from-primary to-primary-dark",
  },
  {
    quote: "Working with Neelakar was a game-changer. Their end-to-end approach gave us a cohesive presence that our customers love.",
    name: "Arjun K.",
    role: "CEO",
    company: "Verve Couture",
    accent: "from-teal to-teal-dark",
  },
  {
    quote: "Their digital marketing strategies doubled our online engagement within the first quarter. Truly exceptional work across every deliverable.",
    name: "Meera R.",
    role: "Marketing Director",
    company: "Bloom Events",
    accent: "from-sage to-teal-dark",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section className="py-20 sm:py-32 lg:py-44 bg-dark text-white relative overflow-hidden">
      {/* Ambient gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-teal/[0.04] blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[250px] h-[250px] rounded-full bg-primary/[0.04] blur-[80px]" />
      </div>

      {/* Giant quote mark */}
      <div className="absolute top-16 left-6 lg:left-12 font-display text-[8rem] sm:text-[12rem] lg:text-[20rem] font-black text-white/[0.02] leading-none pointer-events-none select-none">
        &ldquo;
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left — label + nav */}
          <div className="lg:col-span-3 lg:sticky lg:top-32">
            <motion.span
              initial={{ opacity: 0, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-primary-light uppercase"
            >
              Testimonials
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-2xl font-bold mt-3 italic"
            >
              What our clients say.
            </motion.h3>

            {/* Dot navigation */}
            <div className="mt-8 flex flex-row lg:flex-col gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  data-cursor-hover
                  className="group flex items-center gap-3"
                  aria-label={`Testimonial ${i + 1}`}
                >
                  <div className={`transition-all duration-500 rounded-full ${
                    i === active
                      ? "w-10 h-2 lg:w-2 lg:h-10 bg-primary"
                      : "w-2 h-2 bg-white/15 group-hover:bg-white/30"
                  }`} />
                  <span className={`hidden lg:block text-xs transition-colors duration-300 ${
                    i === active ? "text-white/60" : "text-white/0 group-hover:text-white/30"
                  }`}>
                    {testimonials[i].name}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-6 text-xs text-white/15 tabular-nums tracking-wider">
              {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </div>
          </div>

          {/* Right — quote with glassmorphic card */}
          <div className="lg:col-span-8 lg:col-start-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -40, filter: "blur(8px)" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {/* Glassmorphic quote card */}
                <div className="rounded-[2rem] bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] p-5 sm:p-8 lg:p-12 shimmer-hover">
                  {/* Quote icon */}
                  <svg className="h-8 w-8 text-primary/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                  </svg>

                  <blockquote className="font-display text-lg sm:text-xl lg:text-3xl xl:text-4xl font-bold tracking-tight leading-[1.25] italic text-white/90">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${t.accent} flex items-center justify-center text-sm font-bold text-white shadow-lg`}>
                      {t.name.charAt(0)}{t.name.split(" ")[1]?.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-white/40">{t.role}, {t.company}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
