"use client";
import { motion } from "framer-motion";

/** Editorial heading: light weight, last word bold with a wavy underline. */
export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const words = title.trim().split(" ");
  const last = words.pop();
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p className="mb-4 font-jetbrains text-sm text-primary">{"{ "}<span className="text-foreground/70">{eyebrow}</span>{" }"}</p>
        <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-foreground md:text-6xl">
          {words.join(" ")}{" "}
          <span className="relative inline-block text-primary">
            {last}
            <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 120 10" preserveAspectRatio="none" fill="none">
              <path d="M2 6 Q 12 0 22 6 T 42 6 T 62 6 T 82 6 T 102 6 T 118 6" stroke="#ff00c8" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </h2>
      </div>
      {subtitle && <p className="max-w-md font-space text-lg text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}
