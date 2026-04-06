"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const trailImages = [
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&q=70",
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&q=70",
  "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=300&q=70",
  "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=300&q=70",
  "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=300&q=70",
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=300&q=70",
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  src: string;
}

export default function MouseTrailImages() {
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const imgIndex = useRef(0);
  const idCounter = useRef(0);

  const handleMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Only spawn new image if mouse moved enough distance
    const dx = x - lastPos.current.x;
    const dy = y - lastPos.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 100) {
      lastPos.current = { x, y };
      const newItem: TrailItem = {
        id: idCounter.current++,
        x,
        y,
        src: trailImages[imgIndex.current % trailImages.length],
      };
      imgIndex.current++;

      setTrail((prev) => [...prev.slice(-4), newItem]);

      // Auto remove after animation
      setTimeout(() => {
        setTrail((prev) => prev.filter((item) => item.id !== newItem.id));
      }, 1500);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [handleMove]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-auto z-0">
      <AnimatePresence>
        {trail.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.5, rotate: -5 + Math.random() * 10 }}
            animate={{ opacity: 0.8, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{
              left: item.x - 75,
              top: item.y - 50,
            }}
          >
            <div className="w-[150px] h-[100px] rounded-xl overflow-hidden shadow-xl shadow-black/20">
              <Image
                src={item.src}
                alt="Trail"
                width={150}
                height={100}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
