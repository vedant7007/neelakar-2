"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const steps = 50;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { value: 50, suffix: "+", label: "Projects\nDelivered", color: "text-primary" },
  { value: 30, suffix: "+", label: "Happy\nClients", color: "text-teal-light" },
  { value: 5, suffix: "+", label: "Industries\nServed", color: "text-sage" },
  { value: 100, suffix: "%", label: "Client\nSatisfaction", color: "text-primary-light" },
];

export default function WhyUsSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Giant stats band */}
      <div className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
          >
            In Numbers
          </motion.span>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-foreground/10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="lg:px-12 first:lg:pl-0 last:lg:pr-0"
              >
                <div className={`font-display text-6xl lg:text-8xl font-black tracking-tighter ${stat.color}`}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-3 text-xs text-muted uppercase tracking-[0.2em] whitespace-pre-line leading-relaxed">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Why us content - asymmetric layout */}
      <div className="bg-background py-32 lg:py-44">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Left - large heading */}
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
              >
                Why Neelakar
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-dark leading-[1.05] mt-4"
              >
                What stays
                <br />
                <span className="italic gradient-text">unseen.</span>
              </motion.h2>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-8 h-px w-16 bg-primary/30"
              />
            </div>

            {/* Right - stacked features with different layout */}
            <div className="lg:col-span-6 lg:col-start-7 space-y-16">
              {[
                {
                  num: "I",
                  title: "Digital Strategy",
                  desc: "Sites and strategies that don't just attract visitors — they convert them into advocates. We craft data-driven roadmaps that turn your digital presence into a sustainable growth engine.",
                },
                {
                  num: "II",
                  title: "Visual Production Edge",
                  desc: "Photography, video, and edits that outshine the competition. Every single frame is crafted to tell your brand story with cinematic quality and emotional depth.",
                },
                {
                  num: "III",
                  title: "End-to-End Mastery",
                  desc: "From concept to campaign, we handle every detail with precision — so you can focus on what matters most: growing your business with total confidence.",
                },
              ].map((feature, i) => (
                <motion.div
                  key={feature.num}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group"
                >
                  <div className="flex gap-6 lg:gap-8">
                    <span className="text-5xl lg:text-7xl font-display font-black text-foreground/[0.08] leading-none shrink-0 group-hover:text-primary/10 transition-colors duration-500">
                      {feature.num}
                    </span>
                    <div className="pt-2">
                      <h3 className="text-xl lg:text-2xl font-bold text-dark tracking-tight group-hover:text-primary transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm text-muted leading-[1.8]">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
