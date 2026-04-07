"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ScrollingBannerProps {
  text: string;
  className?: string;
  direction?: "left" | "right";
  outline?: boolean;
}

export default function ScrollingBanner({
  text,
  className = "",
  direction = "left",
  outline = false,
}: ScrollingBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Move based on scroll direction
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "left" ? ["0%", "-25%"] : ["-25%", "0%"]
  );

  return (
    <div
      ref={ref}
      className={`overflow-hidden py-8 lg:py-12 ${className}`}
    >
      <motion.div style={{ x }} className="whitespace-nowrap flex">
        {[...Array(4)].map((_, i) => (
          <span
            key={i}
            className={`font-display text-4xl sm:text-6xl lg:text-8xl xl:text-[8rem] font-black tracking-tighter mr-4 sm:mr-8 lg:mr-16 shrink-0 ${
              outline
                ? "text-transparent [-webkit-text-stroke:1.5px_rgba(26,26,26,0.1)]"
                : "text-foreground/[0.04]"
            }`}
          >
            {text}
            <span className="text-primary/20 mx-4 lg:mx-8">*</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
