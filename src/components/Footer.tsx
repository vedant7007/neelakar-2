"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const footerLinks = [
  { href: "/branding-design", label: "Branding & Design" },
  { href: "/photography", label: "Photography" },
  { href: "/digital-marketing", label: "Digital Marketing" },
  { href: "/web-design", label: "Web Design" },
  { href: "/workshops", label: "Workshops" },
];

const socials = [
  { label: "Instagram", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
  { label: "LinkedIn", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { label: "X", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.5"],
  });
  const footerY = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const footerOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.footer
      ref={ref}
      style={{ y: footerY, opacity: footerOpacity }}
      className="bg-dark text-white relative overflow-hidden"
    >
      {/* Animated gradient top line */}
      <div className="h-px bg-gradient-to-r from-primary via-teal to-primary relative overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />
      </div>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-[20%] w-[300px] h-[300px] rounded-full bg-teal/[0.04] blur-[100px]" />
        <div className="absolute bottom-0 right-[20%] w-[250px] h-[250px] rounded-full bg-primary/[0.04] blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-28">
        <div className="grid gap-10 sm:gap-16 lg:grid-cols-12">
          {/* Brand — 5 cols */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.06]">
                <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6 text-teal-light" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6C20 6 13 15 13 22C13 25.866 16.134 29 20 29C23.866 29 27 25.866 27 22C27 15 20 6 20 6Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
              <div>
                <span className="font-display text-lg font-bold italic text-white">Neelakar</span>
                <span className="block text-[9px] tracking-[0.3em] text-white/25 uppercase">Creative House</span>
              </div>
            </div>
            <p className="text-sm text-white/30 leading-relaxed max-w-xs">
              Crafting unbreakable digital presence through end-to-end mastery. Elevating brands with visuals and strategies that dominate.
            </p>

            {/* Available badge */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/[0.06] px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <span className="text-[10px] text-white/40 tracking-wider uppercase">Available for projects</span>
            </div>

            {/* Social */}
            <div className="mt-8 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  data-cursor-hover
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.04] text-white/30 transition-all duration-300 hover:bg-white/[0.08] hover:text-white hover:border-white/[0.1] hover:scale-110"
                  aria-label={s.label}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.icon} /></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services — 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/20 mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-cursor-hover
                    className="group text-sm text-white/35 transition-all duration-300 hover:text-white flex items-center gap-0"
                  >
                    <span className="w-0 group-hover:w-4 h-px bg-primary transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — 4 cols */}
          <div className="lg:col-span-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/20 mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" data-cursor-hover className="group flex items-center gap-3 text-sm text-white/35 hover:text-white transition-colors">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.04] group-hover:bg-white/[0.08] transition-colors">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /></svg>
                </span>
                +91 73307 92205
              </a>
              <a href="mailto:hello@neelakar.com" data-cursor-hover className="group flex items-center gap-3 text-sm text-white/35 hover:text-white transition-colors">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.04] group-hover:bg-white/[0.08] transition-colors">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                </span>
                hello@neelakar.com
              </a>
            </div>

            <div className="mt-8">
              <a
                href="https://wa.me/+917330792205"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="group relative inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-6 py-3 text-xs font-semibold text-white/50 tracking-wider uppercase overflow-hidden transition-all hover:border-primary/40 hover:text-white btn-shine"
              >
                <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <span className="relative">Start a project</span>
                <svg className="relative h-3 w-3 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/15 tracking-wider">
            &copy; {new Date().getFullYear()} Neelakar Creative House
          </p>
          <p className="text-[11px] text-white/10 tracking-wider italic font-display">
            Crafted with intention
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
