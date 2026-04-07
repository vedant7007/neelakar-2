"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const workshops = [
  { title: "Photography Masterclass", duration: "2 Days", level: "All Levels", desc: "Composition, lighting, camera settings, and post-processing techniques for stunning visual results.", color: "from-primary to-primary-dark", accent: "text-primary" },
  { title: "Video Production", duration: "3 Days", level: "Intermediate", desc: "Cinematic storytelling, shooting techniques, and professional editing workflows from concept to final cut.", color: "from-teal to-teal-dark", accent: "text-teal" },
  { title: "Brand Design Bootcamp", duration: "2 Days", level: "Beginner", desc: "Intensive hands-on sessions on logo design, brand identity, typography, and color theory.", color: "from-sage to-teal-dark", accent: "text-sage" },
  { title: "Social Media Strategy", duration: "1 Day", level: "All Levels", desc: "Content calendars, engagement strategies, and growth tactics for Instagram, LinkedIn, and beyond.", color: "from-primary-dark to-dark", accent: "text-primary-dark" },
  { title: "Digital Marketing 101", duration: "2 Days", level: "Beginner", desc: "SEO, paid ads, email marketing, and analytics fundamentals for business owners and marketers.", color: "from-teal-dark to-dark", accent: "text-teal-dark" },
  { title: "Creative Direction", duration: "1 Day", level: "Advanced", desc: "Art direction, mood boarding, visual storytelling, and campaign conceptualization masterclass.", color: "from-dark to-dark-soft", accent: "text-foreground" },
];

export default function WorkshopsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-cream noise-bg">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/[0.03] to-transparent" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, #1a1a1a 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12 pb-16 lg:pb-24 pt-28 sm:pt-32">
          <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} className="flex items-center gap-3 mb-8">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" /></svg>
            </span>
            <span className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase">Learn &amp; Grow</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1 initial={{ y: 100 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black tracking-tight text-dark leading-[0.9]">
              Workshops<span className="text-primary">.</span>
            </motion.h1>
          </div>

          <motion.div initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.4 }} className="mt-8 grid lg:grid-cols-2 gap-8 items-end border-t border-foreground/10 pt-8">
            <p className="text-muted leading-relaxed max-w-md">
              Hands-on learning experiences led by industry professionals. Master the skills that matter — from camera to canvas to campaign.
            </p>
            <div className="flex justify-start lg:justify-end gap-6">
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-primary">6</div>
                <div className="text-[10px] text-muted uppercase tracking-wider mt-1">Programs</div>
              </div>
              <div className="w-px bg-foreground/10" />
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-teal">1-3</div>
                <div className="text-[10px] text-muted uppercase tracking-wider mt-1">Day Format</div>
              </div>
              <div className="w-px bg-foreground/10" />
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-sage">100%</div>
                <div className="text-[10px] text-muted uppercase tracking-wider mt-1">Hands-On</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Workshop list — full-width stacked cards with gradient left accent, NOT a grid */}
      <section className="py-20 sm:py-28 lg:py-36 bg-background">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <motion.span initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase">Programs</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-dark leading-[1.1] mt-4 mb-16">
            Upcoming <span className="italic gradient-text">workshops.</span>
          </motion.h2>

          <div className="space-y-4">
            {workshops.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, x: -30, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="group relative overflow-hidden rounded-2xl bg-cream border border-warm-grey transition-all duration-300 hover:shadow-xl hover:border-primary/20 cursor-default"
              >
                <div className="flex">
                  {/* Gradient left bar */}
                  <div className={`w-2 shrink-0 bg-gradient-to-b ${w.color} transition-all duration-300 group-hover:w-3`} />

                  {/* Content */}
                  <div className="flex-1 p-4 sm:p-6 lg:p-8">
                    <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-center">
                      {/* Title */}
                      <div className="lg:col-span-4">
                        <h3 className={`text-xl font-bold text-dark group-hover:${w.accent} transition-colors`}>{w.title}</h3>
                      </div>

                      {/* Meta */}
                      <div className="lg:col-span-2 flex items-center gap-3">
                        <span className="text-xs font-medium text-muted bg-background px-3 py-1.5 rounded-full border border-foreground/5">{w.duration}</span>
                        <span className="text-xs font-medium text-muted bg-background px-3 py-1.5 rounded-full border border-foreground/5">{w.level}</span>
                      </div>

                      {/* Description */}
                      <div className="lg:col-span-5">
                        <p className="text-sm text-muted leading-relaxed">{w.desc}</p>
                      </div>

                      {/* Arrow */}
                      <div className="lg:col-span-1 flex justify-end">
                        <div className="h-10 w-10 rounded-full border border-foreground/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-dark group-hover:border-dark">
                          <svg className="h-4 w-4 text-muted group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Learn - horizontal scroll-like section */}
      <section className="py-16 sm:py-24 bg-cream noise-bg">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <motion.span initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase">
                The Experience
              </motion.span>
              <motion.h3 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-display text-3xl font-bold tracking-tight text-dark leading-[1.1] mt-4">
                What to <span className="italic">expect.</span>
              </motion.h3>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-3 gap-8">
              {[
                { icon: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25", title: "Hands-On Learning", desc: "No lectures. Real projects, real tools, real feedback from professionals." },
                { icon: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z", title: "Small Batches", desc: "Limited seats ensure personal attention and meaningful interaction." },
                { icon: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z", title: "Certificate", desc: "Walk away with a portfolio piece and professional certification." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                  </div>
                  <h4 className="text-sm font-bold text-dark">{item.title}</h4>
                  <p className="text-xs text-muted mt-1.5 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 lg:py-36 bg-dark text-white text-center noise-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <motion.h2 initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} className="font-display text-4xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Ready to <span className="italic text-primary-light">level up</span> your skills?
          </motion.h2>
          <motion.p initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-6 text-white/40 max-w-md mx-auto text-sm">
            Limited seats available. Reserve your spot and learn from the best in the industry.
          </motion.p>
          <motion.div initial={{ opacity: 0, filter: "blur(4px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/+917330792205" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-primary text-white px-8 py-4 text-sm font-semibold transition-all hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30">
              Enroll Now
              <svg className="h-4 w-4 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
            </a>
            <Link href="/" className="inline-flex items-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold hover:bg-white/5 transition-colors">Back to Home</Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
