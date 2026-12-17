import React from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const HeadingTag = as;

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-[1px] w-6 bg-[#D4AF37]/60" aria-hidden="true" />
          <span>{eyebrow}</span>
          <span className="h-[1px] w-6 bg-[#D4AF37]/60" aria-hidden="true" />
        </div>
      )}
      <HeadingTag className="font-display text-3xl font-semibold tracking-tight text-[#F5EFE2] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.16]">
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-[#C7BDA9] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
