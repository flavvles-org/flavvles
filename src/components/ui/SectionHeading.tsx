"use client";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tag?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  tag,
}: SectionHeadingProps) {
  return (
    <ScrollReveal scale className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}>
      {tag && (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-card-border bg-card-bg/60 mb-6 ${align === "center" ? "mx-auto" : ""}`}>
          <div className="w-1 h-1 rounded-full bg-celadon" />
          <span className="text-xs text-text-secondary tracking-wide uppercase">{tag}</span>
        </div>
      )}
      <h2 className="font-heading text-3xl md:text-4xl lg:text-[52px] font-semibold text-text-primary leading-[1.1] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[15px] md:text-base text-text-secondary max-w-2xl leading-relaxed" style={align === "center" ? { margin: "0 auto" } : {}}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
