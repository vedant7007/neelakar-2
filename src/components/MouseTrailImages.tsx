"use client";

import { useEffect, useRef, useState } from "react";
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
  rotation: number;
}

export default function MouseTrailImages() {
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const lastPos = useRef({ x: 0, y: 0 });
  const imgIndex = useRef(0);
  const idCounter = useRef(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const handleMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      const dx = x - lastPos.current.x;
      const dy = y - lastPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 80) {
        lastPos.current = { x, y };
        const newItem: TrailItem = {
          id: idCounter.current++,
          x,
          y,
          src: trailImages[imgIndex.current % trailImages.length],
          rotation: -12 + Math.random() * 24,
        };
        imgIndex.current++;

        setTrail((prev) => [...prev.slice(-5), newItem]);

        setTimeout(() => {
          setTrail((prev) => prev.filter((item) => item.id !== newItem.id));
        }, 1200);
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [isMounted]);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[2]">
      <AnimatePresence>
        {trail.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{
              opacity: 0,
              scale: 0.3,
              rotate: item.rotation,
            }}
            animate={{
              opacity: 0.85,
              scale: 1,
              rotate: item.rotation,
            }}
            exit={{
              opacity: 0,
              scale: 0.5,
              y: 30,
              filter: "blur(6px)",
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              position: "fixed",
              left: item.x - 80,
              top: item.y - 55,
              zIndex: i,
            }}
          >
            <div className="w-[160px] h-[110px] rounded-xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10">
              <Image
                src={item.src}
                alt=""
                width={160}
                height={110}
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
