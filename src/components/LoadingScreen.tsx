"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [phase, setPhase] = useState<"brand" | "open">("brand");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const openTimer = setTimeout(() => setPhase("open"), 1800);
    const hideTimer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "";
    }, 2800);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[10001]"
        >
          {/* Dark overlay with smooth circle clip that opens */}
          <motion.div
            className="absolute inset-0 bg-dark-soft z-20"
            animate={{
              clipPath: phase === "open"
                ? "circle(150% at 50% 50%)"
                : "circle(0% at 50% 50%)",
            }}
            initial={{ clipPath: "circle(150% at 50% 50%)" }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Brand content */}
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center"
            animate={{ opacity: phase === "open" ? 0 : 1, scale: phase === "open" ? 0.95 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <svg viewBox="0 0 60 60" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" xmlns="http://www.w3.org/2000/svg">
                  <motion.path
                    d="M30 6C30 6 17 19 17 32C17 39.18 22.82 45 30 45C37.18 45 43 39.18 43 32C43 19 30 6 30 6Z"
                    stroke="white" strokeWidth="1.2" fill="none"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  />
                </svg>
              </motion.div>

              <div className="mt-6 overflow-hidden">
                <div className="flex items-center justify-center">
                  {"NEELAKAR".split("").map((letter, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: i * 0.05 + 0.4, duration: 0.4, ease: "easeOut" }}
                      className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-[0.06em] inline-block"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 0.3 }}
                transition={{ delay: 1.0, duration: 0.3 }}
                className="mt-3 flex items-center gap-3"
              >
                <div className="h-px w-6 bg-white/20" />
                <span className="text-[9px] tracking-[0.4em] text-white uppercase">Creative House</span>
                <div className="h-px w-6 bg-white/20" />
              </motion.div>
            </div>
          </motion.div>

          {/* Progress */}
          <div className="absolute bottom-0 left-0 right-0 z-40">
            <ProgressLine />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProgressLine() {
  const [w, setW] = useState(0);
  useEffect(() => {
    let c = 0;
    const i = setInterval(() => {
      c += c < 60 ? 1.5 : 4;
      if (c >= 100) { setW(100); clearInterval(i); } else setW(c);
    }, 18);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="h-[2px] bg-white/[0.04]">
      <motion.div className="h-full bg-gradient-to-r from-teal to-primary" style={{ width: `${w}%` }} />
    </div>
  );
}
