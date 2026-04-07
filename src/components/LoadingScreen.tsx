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
    }, 25);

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
        <>
          {/* Top half */}
          <motion.div
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed top-0 left-0 right-0 h-1/2 z-[10001] bg-dark"
          />
          {/* Bottom half */}
          <motion.div
            exit={{ y: "100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed bottom-0 left-0 right-0 h-1/2 z-[10001] bg-dark"
          />
          {/* Content overlay */}
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[10002] flex flex-col items-center justify-center pointer-events-none"
          >
            {/* Pulsing background orb */}
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.08, 0.03] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[500px] h-[500px] rounded-full bg-gradient-radial from-teal to-transparent"
            />

            {/* Logo icon with path draw */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="h-16 w-16 rounded-2xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center backdrop-blur-sm">
                <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8 text-teal-light" xmlns="http://www.w3.org/2000/svg">
                  <motion.path
                    d="M20 6C20 6 13 15 13 22C13 25.866 16.134 29 20 29C23.866 29 27 25.866 27 22C27 15 20 6 20 6Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.8, ease: "easeInOut" }}
                  />
                </svg>
              </div>
            </motion.div>

            {/* NEELAKAR text */}
            <div className="flex items-center gap-[1px] sm:gap-[2px] overflow-hidden">
              {"NEELAKAR".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 + 0.3, duration: 0.4, ease: "easeOut" }}
                  className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-[0.04em] sm:tracking-[0.08em] inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Subtitle */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="text-[10px] tracking-[0.5em] text-white/20 uppercase mt-3"
            >
              Creative House
            </motion.span>

            {/* Counter + progress at bottom */}
            <div className="absolute bottom-[15%] left-0 right-0 px-4 sm:px-8 lg:px-16 flex items-end justify-between">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-display text-3xl sm:text-5xl lg:text-7xl font-black text-white/[0.03] tabular-nums leading-none"
              >
                {String(Math.min(count, 100)).padStart(3, "0")}
              </motion.span>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex-1 max-w-[200px] ml-8 mb-3"
              >
                <div className="h-[1px] bg-white/[0.05] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-teal"
                    style={{ width: `${Math.min(count, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-[9px] text-white/10 tracking-wider">LOADING</span>
                  <span className="text-[9px] text-white/10 tabular-nums">{Math.min(count, 100)}%</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
