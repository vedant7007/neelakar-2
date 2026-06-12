"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/branding-design", label: "Branding" },
  { href: "/photography", label: "Photography" },
  { href: "/digital-marketing", label: "Marketing" },
  { href: "/web-design", label: "Web Design" },
  { href: "/workshops", label: "Workshops" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 1.9, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-6 pt-4"
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group relative z-10" data-cursor-hover>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal text-white transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-teal/20">
              <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6C20 6 13 15 13 22C13 25.866 16.134 29 20 29C23.866 29 27 25.866 27 22C27 15 20 6 20 6Z" stroke="currentColor" strokeWidth="1.8" fill="none" />
                <path d="M20 16C20 16 17 19.5 17 22C17 23.657 18.343 25 20 25C21.657 25 23 23.657 23 22C23 19.5 20 16 20 16Z" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.6" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-lg font-bold tracking-tight italic text-foreground">
                Neelakar
              </span>
              <span className="block text-[9px] font-medium tracking-[0.25em] text-muted uppercase mt-[-2px]">
                Creative House
              </span>
            </div>
          </Link>

          {/* Center nav — glassmorphic pill */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
            <nav className={`flex items-center gap-0.5 rounded-full px-1.5 py-1.5 transition-all duration-500 ${
              scrolled
                ? "bg-white/80 backdrop-blur-xl border border-foreground/[0.06] shadow-[0_2px_20px_-5px_rgba(0,0,0,0.08)]"
                : "bg-white/50 backdrop-blur-md border border-foreground/[0.04]"
            }`}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor-hover
                  className={`relative px-4 py-2 text-[12px] font-medium tracking-wide transition-all duration-300 rounded-full ${
                    pathname === link.href
                      ? "text-dark"
                      : "text-muted hover:text-dark"
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-foreground/[0.06] -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* CTA + Theme Toggle */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="group relative inline-flex items-center gap-2 rounded-full bg-dark text-white px-5 py-2.5 text-[12px] font-medium tracking-wide overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_-5px_rgba(203,93,44,0.3)] btn-shine"
            >
              <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              <span className="relative">Let&apos;s Talk</span>
              <svg className="relative h-3 w-3 transition-transform duration-300 group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="lg:hidden flex items-center gap-2 relative z-10">
            <ThemeToggle />
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden relative z-10 flex h-10 w-10 items-center justify-center"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-[5px]">
              <span className={`h-[1.5px] w-5 bg-foreground transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[3.25px]" : ""}`} />
              <span className={`h-[1.5px] bg-foreground transition-all duration-300 ${mobileOpen ? "w-5 -rotate-45 -translate-y-[3.25px]" : "w-3.5"}`} />
            </div>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cream"
          >
            <div className="flex flex-col justify-center items-start px-6 sm:px-10 h-full">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ delay: i * 0.05 + 0.1, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-3 font-display text-3xl sm:text-4xl font-bold italic transition-colors hover:text-primary ${
                      pathname === link.href ? "text-primary" : "text-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
