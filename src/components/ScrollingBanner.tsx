"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const allServices = ["Branding", "Photography", "Videography", "Web Design", "Marketing", "Workshops", "Strategy", "Creative Direction"];

interface ScrollingBannerProps {
  className?: string;
  direction?: "left" | "right";
}

export default function ScrollingBanner({
  className = "",
  direction = "left",
}: ScrollingBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Move faster based on scroll — creates acceleration feel
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"]
  );

  return (
    <div ref={ref} className={`overflow-hidden py-5 lg:py-7 ${className}`}>
      <motion.div style={{ x }} className="whitespace-nowrap flex">
        {[...Array(3)].map((_, setIdx) => (
          <div key={setIdx} className="flex items-center shrink-0">
            {allServices.map((item) => (
              <span
                key={`${setIdx}-${item}`}
                className="flex items-center gap-3 text-sm sm:text-base lg:text-lg font-medium text-foreground/[0.07] tracking-wider uppercase mx-4 sm:mx-6 lg:mx-8"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary/20" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
