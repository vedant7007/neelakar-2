"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

interface FloatingItem {
  x: number;
  y: number;
  size: number;
  shape: "circle" | "square" | "ring";
  color: string;
  speed: number;
}

const items: FloatingItem[] = [
  { x: 10, y: 15, size: 60, shape: "circle", color: "rgba(203,93,44,0.08)", speed: 12 },
  { x: 85, y: 20, size: 80, shape: "ring", color: "rgba(62,117,135,0.1)", speed: 8 },
  { x: 75, y: 70, size: 40, shape: "square", color: "rgba(203,93,44,0.06)", speed: 16 },
  { x: 20, y: 75, size: 50, shape: "circle", color: "rgba(62,117,135,0.07)", speed: 10 },
  { x: 50, y: 10, size: 30, shape: "square", color: "rgba(203,93,44,0.05)", speed: 14 },
  { x: 90, y: 50, size: 45, shape: "ring", color: "rgba(62,117,135,0.06)", speed: 12 },
  { x: 30, y: 45, size: 25, shape: "circle", color: "rgba(251,250,221,0.15)", speed: 18 },
  { x: 65, y: 85, size: 35, shape: "ring", color: "rgba(203,93,44,0.07)", speed: 8 },
];

function Shape({ shape, size, color }: { shape: string; size: number; color: string }) {
  if (shape === "ring") {
    return <div className="rounded-full border-2" style={{ width: size, height: size, borderColor: color }} />;
  }
  if (shape === "square") {
    return <div className="rotate-45" style={{ width: size, height: size, backgroundColor: color, borderRadius: size * 0.15 }} />;
  }
  return <div className="rounded-full" style={{ width: size, height: size, backgroundColor: color }} />;
}

export default function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseXRaw = useMotionValue(0);
  const mouseYRaw = useMotionValue(0);
  const mouseX = useSpring(mouseXRaw, { damping: 50, stiffness: 100 });
  const mouseY = useSpring(mouseYRaw, { damping: 50, stiffness: 100 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Map to -1 to 1 range centered
      mouseXRaw.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
      mouseYRaw.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseXRaw, mouseYRaw]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {items.map((item, i) => (
        <FloatingItem key={i} item={item} index={i} mouseX={mouseX} mouseY={mouseY} />
      ))}
    </div>
  );
}

function FloatingItem({
  item,
  index,
  mouseX,
  mouseY,
}: {
  item: FloatingItem;
  index: number;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubX = mouseX.on("change", (v) => {
      if (ref.current) ref.current.style.transform = `translate(${v * item.speed}px, ${mouseY.get() * item.speed}px)`;
    });
    const unsubY = mouseY.on("change", (v) => {
      if (ref.current) ref.current.style.transform = `translate(${mouseX.get() * item.speed}px, ${v * item.speed}px)`;
    });
    return () => { unsubX(); unsubY(); };
  }, [mouseX, mouseY, item.speed]);

  return (
    <div
      className="absolute transition-transform duration-100"
      style={{ left: `${item.x}%`, top: `${item.y}%` }}
    >
      <motion.div
        ref={ref}
        animate={{
          y: [0, -8 - index * 2, 0],
          rotate: [0, index % 2 === 0 ? 3 : -3, 0],
        }}
        transition={{
          duration: 6 + index * 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Shape shape={item.shape} size={item.size} color={item.color} />
      </motion.div>
    </div>
  );
}
