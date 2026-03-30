"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/branding-design", label: "Branding & Design" },
  { href: "/photography", label: "Photography" },
  { href: "/digital-marketing", label: "Digital Marketing" },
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
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-background/80 backdrop-blur-xl border-b border-foreground/5 shadow-[0_1px_40px_-12px_rgba(0,0,0,0.08)]"
            : "py-5 bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-10">
            <div className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage text-white transition-all duration-300 group-hover:rounded-2xl group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-sage/30">
                <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6C20 6 13 15 13 22C13 25.866 16.134 29 20 29C23.866 29 27 25.866 27 22C27 15 20 6 20 6Z" stroke="currentColor" strokeWidth="1.8" fill="none" />
                  <path d="M20 16C20 16 17 19.5 17 22C17 23.657 18.343 25 20 25C21.657 25 23 23.657 23 22C23 19.5 20 16 20 16Z" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.6" />
                </svg>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className={`font-display text-xl font-bold tracking-tight italic transition-colors duration-500 ${scrolled ? "text-foreground" : "text-white"}`}>
                Neelakar
              </span>
              <span className={`block text-[10px] font-medium tracking-[0.25em] uppercase mt-[-2px] transition-colors duration-500 ${scrolled ? "text-muted" : "text-white/70"}`}>
                Creative House
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-wide transition-all duration-300 rounded-full ${
                  pathname === link.href
                    ? "text-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-full bg-primary/[0.06] -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href="https://wa.me/+917330792205"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-dark text-white px-6 py-2.5 text-[13px] font-semibold tracking-wide transition-all duration-300 hover:bg-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-[1px]"
            >
              <span>Let&apos;s Talk</span>
              <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          </div>

          {/* Mobile Toggle */}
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
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background"
          >
            <div className="flex flex-col justify-center items-start px-10 h-full">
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
                    className={`block py-3 font-display text-4xl font-bold italic transition-colors hover:text-primary ${
                      pathname === link.href ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <a
                  href="https://wa.me/+917330792205"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-dark text-white px-8 py-4 text-sm font-semibold"
                >
                  Let&apos;s Talk
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
