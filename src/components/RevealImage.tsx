"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
}

export default function RevealImage({ src, alt, className = "", direction = "up" }: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  // Clip path reveals the image as you scroll
  const clipPaths = {
    up: {
      from: "inset(100% 0 0 0)",
      to: "inset(0% 0 0 0)",
    },
    down: {
      from: "inset(0 0 100% 0)",
      to: "inset(0 0 0% 0)",
    },
    left: {
      from: "inset(0 0 0 100%)",
      to: "inset(0 0 0 0%)",
    },
    right: {
      from: "inset(0 100% 0 0)",
      to: "inset(0 0% 0 0)",
    },
  };

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    [clipPaths[direction].from, clipPaths[direction].to]
  );

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ clipPath }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div style={{ scale: imgScale }} className="w-full h-full">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}
