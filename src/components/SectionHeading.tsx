import AnimateIn from "./AnimateIn";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}>
      {label && (
        <AnimateIn>
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-3">
            {label}
          </span>
        </AnimateIn>
      )}
      <AnimateIn delay={0.1}>
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </AnimateIn>
      {description && (
        <AnimateIn delay={0.2}>
          <p className={`mt-4 text-lg text-muted leading-relaxed ${align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"}`}>
            {description}
          </p>
        </AnimateIn>
      )}
    </div>
  );
}
