"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface SectionDividerProps {
  variant?: "dots" | "curve" | "stars";
  className?: string;
}

export default function SectionDivider({ variant = "dots", className = "" }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  if (variant === "curve") {
    return (
      <div ref={ref} className={`relative py-12 sm:py-16 overflow-hidden ${className}`}>
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="w-full h-10 opacity-20"
        >
          <motion.path
            d="M0,20 Q300,0 600,20 T1200,20"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-primary"
          />
        </svg>
      </div>
    );
  }

  if (variant === "stars") {
    return (
      <div ref={ref} className={`relative py-12 sm:py-16 flex items-center justify-center overflow-hidden ${className}`}>
        <div className="flex items-center gap-6 sm:gap-10">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              style={{
                rotate: i === 1 ? rotate : 0,
                scale: i === 1 ? scale : 1,
                opacity,
              }}
              className="flex items-center"
            >
              {/* Star/sparkle SVG */}
              <svg className={`${i === 1 ? "h-6 w-6 sm:h-8 sm:w-8 text-primary" : "h-3 w-3 sm:h-4 sm:w-4 text-muted/40"}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Default: dots with animated pulse
  return (
    <div ref={ref} className={`relative py-10 sm:py-14 flex items-center justify-center gap-3 sm:gap-4 overflow-hidden ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
          className={`rounded-full ${
            i === 2
              ? "h-2 w-2 sm:h-2.5 sm:w-2.5 bg-primary"
              : "h-1 w-1 sm:h-1.5 sm:w-1.5 bg-foreground/15"
          }`}
        />
      ))}
    </div>
  );
}
