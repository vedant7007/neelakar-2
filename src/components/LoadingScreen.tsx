"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "";
    }, 2800);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] bg-dark flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background gradient pulse */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[600px] h-[600px] rounded-full bg-gradient-radial from-teal/20 to-transparent blur-[100px]"
          />

          {/* Logo mark */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="h-16 w-16 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
              <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8 text-teal-light" xmlns="http://www.w3.org/2000/svg">
                <motion.path
                  d="M20 6C20 6 13 15 13 22C13 25.866 16.134 29 20 29C23.866 29 27 25.866 27 22C27 15 20 6 20 6Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>
            </div>
          </motion.div>

          {/* NEELAKAR text */}
          <div className="flex items-center gap-[0.3vw] overflow-hidden">
            {"NEELAKAR".split("").map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: i * 0.06 + 0.3,
                  duration: 0.5,
                  ease: "easeOut",
                }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-[0.1em] inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Subtitle */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.5 }}
            className="text-[10px] tracking-[0.5em] text-white/20 uppercase mt-3"
          >
            Creative House
          </motion.span>

          {/* Counter + progress */}
          <div className="absolute bottom-12 left-0 right-0 px-12 flex items-end justify-between">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-display text-6xl lg:text-8xl font-black text-white/[0.04] tabular-nums"
            >
              {String(Math.min(count, 100)).padStart(3, "0")}
            </motion.span>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex-1 max-w-xs ml-8 mb-4"
            >
              <div className="h-[1px] bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-teal"
                  style={{ width: `${Math.min(count, 100)}%` }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
