"use client";

// Adapted from "Bento Grid" by Kokonut UI on 21st.dev (https://21st.dev/@kokonutd/components/bento-grid)
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface BentoItem {
  title: string;
  description: string;
  icon: ReactNode;
  status?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  colSpan?: 1 | 2;
  hasPersistentHover?: boolean;
}

export function BentoGrid({ items }: { items: BentoItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
      {items.map((item) => (
        <div
          key={item.title}
          className={cn(
            "group relative p-6 rounded-2xl overflow-hidden transition-all duration-300",
            "border border-border bg-card shadow-sm",
            "hover:-translate-y-1 hover:border-cyber-blue/50 hover:shadow-[0_8px_40px_-10px_hsl(21_90%_48%/0.5)]",
            item.colSpan === 2 ? "md:col-span-2" : "col-span-1",
            item.hasPersistentHover && "border-cyber-blue/40 shadow-[0_8px_40px_-10px_hsl(21_90%_48%/0.4)]"
          )}
        >
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-300 bg-[radial-gradient(circle_at_center,rgba(12,12,29,0.06)_1px,transparent_1px)] bg-[length:6px_6px]",
              item.hasPersistentHover ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            )}
          />
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyber-blue/10 blur-3xl transition-opacity group-hover:opacity-100 opacity-0" />

          <div className="relative flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-secondary border border-border group-hover:bg-cyber-blue/15 transition-colors">
                {item.icon}
              </div>
              {item.status && (
                <span className="text-xs font-jetbrains px-2.5 py-1 rounded-full bg-neon-green/10 text-neon-green border border-neon-green/20">
                  {item.status}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="font-orbitron font-semibold text-lg text-foreground tracking-tight">
                {item.title}
                {item.meta && (
                  <span className="ml-2 text-xs text-muted-foreground font-jetbrains font-normal">{item.meta}</span>
                )}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{item.description}</p>
            </div>

            <div className="mt-auto flex items-center justify-between pt-2">
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground font-jetbrains">
                {item.tags?.map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded-md bg-secondary hover:bg-primary/10 transition-colors">
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="text-xs text-cyber-blue opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {item.cta ?? "Explore →"}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
