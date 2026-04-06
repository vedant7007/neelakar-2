"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const cursorX = useSpring(0, { damping: 40, stiffness: 400, mass: 0.2 });
  const cursorY = useSpring(0, { damping: 40, stiffness: 400, mass: 0.2 });
  const ringX = useSpring(0, { damping: 20, stiffness: 150, mass: 0.5 });
  const ringY = useSpring(0, { damping: 20, stiffness: 150, mass: 0.5 });

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor-hover]") ||
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("input") ||
        target.closest("textarea");
      setHovered(!!isInteractive);
    };

    const handleDown = () => setClicked(true);
    const handleUp = () => setClicked(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [cursorX, cursorY, ringX, ringY, visible, isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Dot — fast, precise */}
      <motion.div
        ref={cursorRef}
        style={{ x: cursorX, y: cursorY }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
      >
        <motion.div
          animate={{
            width: hovered ? 0 : clicked ? 6 : 8,
            height: hovered ? 0 : clicked ? 6 : 8,
            opacity: visible ? 1 : 0,
          }}
          transition={{ duration: 0.15 }}
          className="rounded-full bg-dark -translate-x-1/2 -translate-y-1/2"
        />
      </motion.div>

      {/* Ring — slower, trails behind with spring physics */}
      <motion.div
        ref={ringRef}
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
      >
        <motion.div
          animate={{
            width: hovered ? 56 : clicked ? 28 : 36,
            height: hovered ? 56 : clicked ? 28 : 36,
            borderWidth: hovered ? 2 : 1,
            opacity: visible ? (hovered ? 0.8 : 0.4) : 0,
            backgroundColor: hovered ? "rgba(203, 93, 44, 0.06)" : "transparent",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="rounded-full border-dark/30 -translate-x-1/2 -translate-y-1/2"
          style={{ borderStyle: "solid", borderColor: hovered ? "rgba(203, 93, 44, 0.4)" : "rgba(26, 26, 26, 0.2)" }}
        />
      </motion.div>
    </>
  );
}
