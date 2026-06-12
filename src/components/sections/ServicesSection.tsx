"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Branding & Design",
    href: "/branding-design",
    desc: "Logo, identity systems, and brand strategy that makes you unforgettable.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
    tags: ["Logo", "Identity", "Strategy"],
    accent: "from-primary/30 to-primary/0",
  },
  {
    number: "02",
    title: "Photography & Video",
    href: "/photography",
    desc: "Cinematic product shoots, brand films, and social content that captivates.",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200&q=80",
    tags: ["Product", "Events", "Brand Films"],
    accent: "from-teal/30 to-teal/0",
  },
  {
    number: "03",
    title: "Digital Marketing",
    href: "/digital-marketing",
    desc: "Data-driven campaigns across every channel — turning clicks into loyal customers.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    tags: ["Social", "SEO", "Paid Ads"],
    accent: "from-sage/40 to-sage/0",
  },
  {
    number: "04",
    title: "Web Design & Solutions",
    href: "/web-design",
    desc: "Sleek, high-converting sites built for speed, SEO, and user delight.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80",
    tags: ["Custom Sites", "E-Commerce", "UI/UX"],
    accent: "from-primary/30 to-primary/0",
  },
  {
    number: "05",
    title: "Workshops",
    href: "/workshops",
    desc: "Hands-on learning experiences led by industry professionals. Level up fast.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80",
    tags: ["Photography", "Design", "Marketing"],
    accent: "from-teal/30 to-teal/0",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-32 lg:py-44 bg-background relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[350px] h-[350px] rounded-full bg-teal/[0.02] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24 max-w-7xl mx-auto">
          <div>
            <motion.span
              initial={{ opacity: 0, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              className="text-[11px] font-medium tracking-[0.4em] text-primary uppercase"
            >
              What We Do
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-display text-4xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mt-4"
            >
              Services built for
              <br />
              <span className="italic gradient-text">creative excellence.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-muted max-w-xs leading-relaxed"
          >
            Five services, one team. End-to-end creative mastery for brands that want to stand out.
          </motion.p>
        </div>

        {/* Services — vertical pill-shaped cards */}
        <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
            >
              <Link
                href={service.href}
                className="group block relative"
                data-cursor-hover
              >
                {/* Pill-shaped card container */}
                <div className="relative overflow-hidden rounded-[3rem] lg:rounded-full bg-[var(--color-card)] backdrop-blur-sm border border-foreground/[0.06] transition-all duration-700 hover:border-foreground/[0.12] hover:shadow-[0_20px_80px_-20px_rgba(0,0,0,0.1)]">

                  {/* Gradient accent on hover — rises from right */}
                  <div className={`absolute inset-0 bg-gradient-to-l ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                  <div className="relative flex flex-col lg:flex-row items-stretch min-h-[280px] lg:min-h-[320px]">
                    {/* Left: Image — larger, full height */}
                    <div className="relative w-full lg:w-[42%] h-[280px] lg:h-auto shrink-0 overflow-hidden lg:m-5 rounded-t-[3rem] lg:rounded-[2.5rem]">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      {/* Subtle dark overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-dark/30 via-dark/10 to-transparent" />

                      {/* Number badge on image */}
                      <div className="absolute top-6 left-6 flex items-center justify-center">
                        <span className="font-display text-6xl lg:text-8xl font-black text-white/90 drop-shadow-2xl leading-none">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    {/* Middle: Content */}
                    <div className="flex-1 flex flex-col justify-center p-6 sm:p-8 lg:py-8 lg:pl-6 lg:pr-8">
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-500">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm lg:text-base text-muted leading-relaxed max-w-xl">
                        {service.desc}
                      </p>

                      {/* Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-medium text-muted bg-[var(--color-card)] px-3 py-1.5 rounded-full border border-foreground/[0.06] tracking-wider uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: Arrow button — large circular */}
                    <div className="flex items-center justify-center lg:pr-8 pb-6 lg:pb-0">
                      <div className="relative h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 rounded-full border border-foreground/10 flex items-center justify-center transition-all duration-700 group-hover:bg-dark group-hover:border-dark group-hover:scale-110 group-hover:rotate-[-45deg]">
                        <svg
                          className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-muted transition-colors duration-500 group-hover:text-white"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
