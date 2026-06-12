# PROJECT SNAPSHOT — Neelakar Creative House Website

> Generated 2026-04-18. Reference document for planning a rebuild.

---

## 1. Tech Stack Summary

**Framework:**
- Next.js 16.2.1 (App Router)
- React 19.2.4
- TypeScript ~5.x
- React Compiler enabled (`reactCompiler: true` in next.config.ts)

**Dependencies (grouped):**

| Category | Package | Version | Notes |
|----------|---------|---------|-------|
| **Styling** | tailwindcss | ^4 | Tailwind CSS v4 with `@tailwindcss/postcss` |
| | postcss | via @tailwindcss/postcss | PostCSS config in postcss.config.mjs |
| **Animation** | framer-motion | 12.38.0 | Primary animation library — used in ~90% of components |
| | gsap | 3.14.2 | Installed but NOT actively used on any page |
| | @gsap/react | 2.1.2 | GSAP React bindings — unused |
| **3D / WebGL** | three | 0.183.2 | Installed, only used indirectly by Antigravity component |
| | @react-three/fiber | 9.5.0 | R3F — used only in Antigravity.tsx |
| | @types/three | 0.183.1 | Type definitions for Three.js |
| | ogl | 1.0.11 | Lightweight WebGL — used in LightRays.tsx (shader-based) |
| **Scroll** | lenis | 1.3.21 | Smooth scroll library, used in SmoothScroll.tsx |
| **Dev** | eslint | ^9 | With eslint-config-next 16.2.1 |
| | babel-plugin-react-compiler | 1.0.0 | React Compiler babel plugin |
| | @types/node | ^20 | Node type defs |
| | @types/react | ^19 | React type defs |
| | @types/react-dom | ^19 | React DOM type defs |

**Scripts:**
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint"
}
```

**Config files:**
- `next.config.ts` — React Compiler on, Unsplash remote images allowed
- `tsconfig.json` — ES2017 target, bundler moduleResolution, `@/*` path alias
- `postcss.config.mjs` — @tailwindcss/postcss plugin
- `eslint.config.mjs` — next core-web-vitals + typescript configs
- `.vercel/project.json` — Linked to Vercel project "neelakar" (projectId: prj_Vvgj21jka1zoPIA3KiQLqjRkfjSE)

---

## 2. File Tree

```
Neelakar_2/
├── .claude/
│   └── settings.local.json
├── .vercel/
│   ├── project.json
│   └── README.txt
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   ├── app/
│   │   ├── (classic)/
│   │   │   ├── branding-design/page.tsx
│   │   │   ├── classic/page.tsx
│   │   │   ├── digital-marketing/page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── photography/page.tsx
│   │   │   ├── web-design/page.tsx
│   │   │   └── workshops/page.tsx
│   │   ├── (horizontal)/                ← EMPTY directory
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── horizontal/
│       │   └── panels/                  ← EMPTY directory
│       ├── sections/
│       │   ├── AboutSection.tsx
│       │   ├── CtaSection.tsx
│       │   ├── HeroSection.tsx
│       │   ├── ProblemSection.tsx
│       │   ├── ServicesSection.tsx
│       │   ├── ShowcaseSection.tsx
│       │   ├── TestimonialsSection.tsx
│       │   └── WhyUsSection.tsx
│       ├── AnimateIn.tsx
│       ├── AnimatedCounter.tsx
│       ├── Antigravity.tsx
│       ├── ClickSpark.tsx
│       ├── CursorTrail.tsx
│       ├── CustomCursor.tsx
│       ├── FloatingElements.tsx
│       ├── Footer.tsx
│       ├── LightRays.tsx
│       ├── LoadingScreen.tsx
│       ├── MagneticButton.tsx
│       ├── MouseTrailImages.tsx
│       ├── Navbar.tsx
│       ├── PageTransition.tsx
│       ├── RevealImage.tsx
│       ├── ScrollingBanner.tsx
│       ├── ScrollProgress.tsx
│       ├── ScrollToTop.tsx
│       ├── SectionDivider.tsx
│       ├── SectionHeading.tsx
│       ├── ServiceCard.tsx
│       ├── ServicePageLayout.tsx
│       ├── SmoothScroll.tsx
│       ├── TextScramble.tsx
│       ├── ThemeProvider.tsx
│       ├── ThemeToggle.tsx
│       └── TiltCard.tsx
├── AGENTS.md
├── CLAUDE.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

---

## 3. Pages / Routes

| Route | File | Description |
|-------|------|-------------|
| `/` | `src/app/page.tsx` | Home page — renders all 8 sections (Hero through CTA). **No Navbar/Footer** (root layout has ThemeProvider, ClickSpark, LoadingScreen, ScrollToTop, PageTransition only). |
| `/classic` | `src/app/(classic)/classic/page.tsx` | Identical copy of home page sections, but wrapped in `(classic)` layout which adds Navbar + Footer + SmoothScroll + ScrollProgress. |
| `/branding-design` | `src/app/(classic)/branding-design/page.tsx` | Custom branding service page — split hero with primary color block, sticky-scroll craft items, timeline process section, CTA. Does NOT use ServicePageLayout. |
| `/photography` | `src/app/(classic)/photography/page.tsx` | Photography service page — uses MouseTrailImages effect, grid gallery with scroll-driven image reveals, before/after style presentation. |
| `/digital-marketing` | `src/app/(classic)/digital-marketing/page.tsx` | Digital marketing service page — channel cards with stats (10x, 300%, 5x), strategy approach. |
| `/web-design` | `src/app/(classic)/web-design/page.tsx` | Web design service page — feature cards for custom sites, e-commerce, UI/UX, landing pages. |
| `/workshops` | `src/app/(classic)/workshops/page.tsx` | Workshops service page — workshop cards with durations, images, and enrollment CTA. |

**Route group layouts:**
- `(classic)/layout.tsx` — Adds: SmoothScroll, ScrollProgress, Navbar, Footer
- `(horizontal)/` — Empty, no layout.tsx — was a placeholder for horizontal scroll experiment

**Note:** Root `/` page has no navigation. The `(classic)` group is the only one with Navbar/Footer. This creates a broken UX at `/` — user can't navigate anywhere.

---

## 4. Components Inventory

### Section Components (src/components/sections/)

| File | Purpose | Animation |
|------|---------|-----------|
| `HeroSection.tsx` | Full-viewport hero — "Crafting Iconic Brands." headline, mouse-parallax gradient blobs, LightRays (dark mode), dot grid (light mode), TextScramble badge, MagneticButtons, bottom marquee, scroll indicator | framer-motion (scroll, spring, parallax) |
| `ProblemSection.tsx` | "The Visual Gap" — scroll-driven word-by-word text reveal, 3 capsule-shaped pain point cards with hover effects | framer-motion (useScroll, useTransform) |
| `ServicesSection.tsx` | 5 pill-shaped service cards with Unsplash images, gradient accents on hover, rotating arrow buttons | framer-motion (whileInView) |
| `ShowcaseSection.tsx` | Alternating left/right scroll-driven portfolio cards — scale + borderRadius morph as user scrolls, parallax image zoom | framer-motion (useScroll, useTransform) |
| `WhyUsSection.tsx` | Two parts: (1) dark stats band with pill-shaped AnimatedCounter cards, (2) "Why Choose Us" with sticky left heading + scrolling glassmorphic reason cards | framer-motion (parallax, whileInView) |
| `TestimonialsSection.tsx` | Auto-rotating testimonial carousel (5s interval), glassmorphic quote card, dot navigation with AnimatePresence transitions | framer-motion (AnimatePresence) |
| `AboutSection.tsx` | Parallax grid — teal gradient brand card with floating trust score badge + content with values pills | framer-motion (useScroll parallax) |
| `CtaSection.tsx` | "Let's build something [rotating word]." — AnimatePresence word rotation, MagneticButton CTA, background watermark text | framer-motion (AnimatePresence) |

### Effect / Interactive Components (src/components/)

| File | Purpose | Animation | Status |
|------|---------|-----------|--------|
| `ClickSpark.tsx` | Canvas-based spark particles on every click anywhere on page | Vanilla Canvas API | ACTIVE — in root layout |
| `LightRays.tsx` | WebGL shader-based volumetric light rays, mouse-following, pulsating | OGL (WebGL) | ACTIVE — dark mode hero only, dynamic import |
| `Antigravity.tsx` | R3F instanced mesh particles that form a ring around cursor with wave physics | @react-three/fiber, Three.js | BUILT but NOT used on any page |
| `MagneticButton.tsx` | Wrapper that makes children attract toward cursor with spring physics | framer-motion (useSpring) | ACTIVE — used in Hero, CTA |
| `TextScramble.tsx` | Text scramble/decode effect — characters randomize then resolve to final text | Vanilla JS + framer-motion (useInView) | ACTIVE — used in Hero badge |
| `CustomCursor.tsx` | Dot + trailing ring cursor, hover state expansion, touch-safe | framer-motion (useSpring) | DISABLED — commented out in globals.css |
| `CursorTrail.tsx` | Canvas-based smooth line trail following cursor with gradient fade | Vanilla Canvas API | BUILT but NOT used |
| `FloatingElements.tsx` | Mouse-reactive floating geometric shapes (circles, squares, rings) with parallax | framer-motion (useSpring) | BUILT but NOT used on any page |
| `MouseTrailImages.tsx` | Drops Unsplash images along cursor path as you move — polaroid style | framer-motion (AnimatePresence) | ACTIVE — used on photography page |
| `RevealImage.tsx` | Scroll-driven clip-path image reveal (up/down/left/right) | framer-motion (useScroll, useTransform) | BUILT — may be used on photography page |
| `TiltCard.tsx` | 3D perspective tilt on hover with glare effect | framer-motion (useSpring, useTransform) | BUILT but NOT used on current pages |

### Layout / UI Components (src/components/)

| File | Purpose | Animation |
|------|---------|-----------|
| `Navbar.tsx` | Fixed glassmorphic pill nav — center links with active pill animation (layoutId), mobile fullscreen menu, theme toggle, WhatsApp CTA | framer-motion (layoutId, AnimatePresence) |
| `Footer.tsx` | Dark footer — brand info, service links with expanding line hover, contact (WhatsApp, email), social icons, scroll-triggered parallax entry | framer-motion (useScroll parallax) |
| `LoadingScreen.tsx` | Branded intro — SVG logo path draw, letter-by-letter "NEELAKAR" stagger, circular clip-path reveal, progress bar | framer-motion (pathLength, clipPath) |
| `ThemeProvider.tsx` | React context for light/dark theme — circular expanding overlay transition from click position | Vanilla DOM (CSS transition) |
| `ThemeToggle.tsx` | Sun/moon icon toggle button with scale+rotate animation | framer-motion |
| `SmoothScroll.tsx` | Initializes Lenis smooth scroll (duration 1.2, custom easing) | Lenis |
| `ScrollProgress.tsx` | Fixed top gradient progress bar (primary → teal → primary) | framer-motion (scaleX) |
| `ScrollToTop.tsx` | Floating button, appears after 15% scroll, hover turns primary | framer-motion (AnimatePresence) |
| `PageTransition.tsx` | Wraps page content with fade+blur+slide-up on route change | framer-motion |
| `SectionDivider.tsx` | Decorative section separators — 3 variants: dots (5 dots), stars (3 sparkles with scroll rotation), curve (SVG path draw) | framer-motion (useScroll, pathLength) |
| `ScrollingBanner.tsx` | Scroll-velocity marquee of service names | framer-motion (useScroll, useTransform) |
| `AnimateIn.tsx` | Reusable whileInView wrapper — direction-based slide + fade | framer-motion (whileInView) |
| `AnimatedCounter.tsx` | Count-up animation triggered on scroll into view | framer-motion (useInView), vanilla JS interval |
| `SectionHeading.tsx` | Reusable section heading — label, title, description with AnimateIn | Uses AnimateIn |
| `ServiceCard.tsx` | Generic card with icon, title, description, hover reveal "Learn more" | framer-motion (whileInView, whileHover) |
| `ServicePageLayout.tsx` | Reusable service page template — hero + features grid + bottom CTA | framer-motion |

---

## 5. Firebase / Backend Setup

- **No Firebase configuration found.** No firebase.json, .firebaserc, or firebase imports anywhere.
- **No .env or .env.local files exist.** No environment variables referenced.
- **No API routes.** No `src/app/api/` directory. The site is fully static / client-side.
- **Vercel linked:** Project is linked to Vercel (project: "neelakar", org: team_oixgt6OQWf0ZCQbDjVH3EruY). Deployment configured but no server-side features used.

---

## 6. Assets (/public)

| File | Size | Notes |
|------|------|-------|
| `file.svg` | 391 bytes | Default Next.js starter icon |
| `globe.svg` | 1,035 bytes | Default Next.js starter icon |
| `next.svg` | 1,375 bytes | Default Next.js logo |
| `vercel.svg` | 128 bytes | Default Vercel logo |
| `window.svg` | 385 bytes | Default Next.js starter icon |

**All assets are default Next.js starter files. No custom images, fonts, or brand assets.**

All images on the site are external Unsplash URLs loaded with `unoptimized` prop (bypassing Next.js image optimization). No local image assets exist.

The favicon is at `src/app/favicon.ico` (default Next.js).

---

## 7. Current State — Honest Assessment

- **What works:** The site builds and runs. All 6 routes render. The design system (colors, typography, dark mode, glassmorphism) is cohesive and polished. Scroll animations, theme transitions, and micro-interactions (ClickSpark, MagneticButton, TextScramble) are smooth and production-quality. Mobile responsiveness was addressed in the most recent commit.

- **What's half-built:** The root `/` home page has no Navbar or Footer — making it a dead-end with no navigation. The `(horizontal)` route group and `horizontal/panels/` component folder are empty placeholders for a horizontal scroll experiment that was never started. The `/classic` route is a full duplicate of the home page that does have nav. Several effect components (Antigravity, CursorTrail, FloatingElements, TiltCard, CustomCursor) were built but never wired into any page.

- **What's broken/problematic:** All images are external Unsplash URLs with `unoptimized` — no image optimization, fragile dependency on external URLs, and placeholder content (not Neelakar's actual work). Service pages have well-designed layouts but 100% placeholder copy and no real portfolio images. The `(classic)/classic/page.tsx` and root `page.tsx` are identical code — confusing duplication.

- **Last work done (based on git log):** Most recent commit (fd2e3de) was a "Mobile responsiveness overhaul for all components and pages." Before that: theme polish, cursor disable, animation cleanup. The project went through 9 commits total from initial create-next-app to current state. Branding page was custom-built; other service pages use ServicePageLayout or their own custom layouts.

- **Bundle weight concern:** Three.js (0.183), @react-three/fiber, OGL, and GSAP are all installed as production dependencies but barely used (Three.js only in Antigravity which isn't on any page; OGL only in LightRays; GSAP not used at all). This adds significant bundle size for minimal value.

---

## 8. Reusable Bits — Keep vs. Throw Out

### KEEP (copy to new project)

These are infrastructure and effects — they work regardless of visual design:

| Component | Why keep |
|-----------|----------|
| `ThemeProvider.tsx` + `ThemeToggle.tsx` | The circular expanding dark mode transition is premium and custom. Works independently. |
| `LoadingScreen.tsx` | Branded intro with path-draw logo, letter stagger, clip reveal. Just update visuals. |
| `SmoothScroll.tsx` | Lenis config — 5 lines, but the easing is tuned well. |
| `ClickSpark.tsx` | Canvas spark effect on click. Self-contained, configurable. |
| `MagneticButton.tsx` | Cursor-attracted button wrapper. Clean, reusable. |
| `TextScramble.tsx` | Text decode/scramble effect. Clean, reusable. |
| `ScrollProgress.tsx` | Gradient scroll bar — 1 component, drop-in. |
| `ScrollToTop.tsx` | Floating scroll-to-top with AnimatePresence. |
| `PageTransition.tsx` | Route transition wrapper. |
| `AnimateIn.tsx` | Generic whileInView wrapper — useful utility. |
| `AnimatedCounter.tsx` | Count-up on scroll. Clean. |
| `TiltCard.tsx` | 3D tilt with glare — wasn't used, but it's solid. Use it this time. |
| `LightRays.tsx` | OGL shader — expensive to rebuild, looks great. Keep for hero/backgrounds. |
| `Antigravity.tsx` | R3F particle ring — wasn't used, but built and ready. Good for new hero. |
| `RevealImage.tsx` | Scroll clip-path reveal — useful for portfolio sections. |
| `globals.css` | The entire design token system, dark mode overrides, utility animations (marquee, float, shine, shimmer, glow). Copy and extend. |
| `next.config.ts` | React Compiler flag, image remotePatterns. |
| `tsconfig.json` | Path alias, compiler options. |
| `postcss.config.mjs` | Tailwind v4 postcss setup. |
| `.vercel/project.json` | Vercel project linkage. |

### MAYBE KEEP (evaluate against new design)

| Component | Consideration |
|-----------|---------------|
| `Navbar.tsx` | Glassmorphic pill nav is polished, but new design might need completely different navigation. |
| `Footer.tsx` | Well-structured, but highly coupled to current visual style. |
| `SectionDivider.tsx` | Nice decorative elements, but new design may not need them. |
| `ScrollingBanner.tsx` | Scroll-velocity marquee — depends on new design. |
| `CursorTrail.tsx` | Canvas trail effect — was disabled, but works. |
| `CustomCursor.tsx` | Dot + ring cursor — was disabled. Might want for new design. |
| `FloatingElements.tsx` | Mouse-parallax shapes — wasn't used but works. |
| `MouseTrailImages.tsx` | Image trail effect — niche but impressive for portfolio sections. |
| `ServicePageLayout.tsx` | Generic service template — only useful if new service pages have similar structure. |

### THROW OUT (rebuild from scratch)

| Component | Why |
|-----------|-----|
| All 8 section components (`HeroSection`, `ProblemSection`, `ServicesSection`, `ShowcaseSection`, `WhyUsSection`, `TestimonialsSection`, `AboutSection`, `CtaSection`) | These ARE the visual design. New design = new sections. No point adapting. |
| All 5 service page files (`branding-design`, `photography`, `digital-marketing`, `web-design`, `workshops`) | Custom pages with placeholder content. Will be completely redesigned. |
| `page.tsx` (root) and `(classic)/classic/page.tsx` | Both are just section composition — will be rewritten. |
| `(classic)/layout.tsx` | Simple shell — will be rewritten based on new nav/footer structure. |
| `SectionHeading.tsx` | Tightly coupled to old section style — too simple to bother keeping. |
| `ServiceCard.tsx` | Generic card — too basic, new design will have its own card patterns. |
| All `/public` SVGs | Default Next.js starter files. Replace with actual brand assets. |

### THROW OUT (unused dependencies)

| Package | Reason |
|---------|--------|
| `gsap` + `@gsap/react` | Installed but literally zero usage anywhere. Remove unless new design specifically needs GSAP. |
| `three` + `@react-three/fiber` + `@types/three` | Only used by Antigravity.tsx. If keeping Antigravity, keep these. Otherwise remove (saves ~500KB+ from bundle). |

---

*End of snapshot.*
