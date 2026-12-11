"use client";
import { Brain, Cpu, Eye, MessageSquare, Network, Sparkles, Database, Bot } from "lucide-react";

const items = [
  { icon: Brain, label: "Machine Learning" },
  { icon: Network, label: "Deep Learning" },
  { icon: Eye, label: "Computer Vision" },
  { icon: MessageSquare, label: "Natural Language Processing" },
  { icon: Bot, label: "Generative AI" },
  { icon: Database, label: "Data Science" },
  { icon: Cpu, label: "IoT & Edge AI" },
  { icon: Sparkles, label: "Hackathons" },
];

/** Infinite scrolling topic ribbon (21st.dev "marquee" pattern). */
export function TopicMarquee() {
  const row = [...items, ...items];
  return (
    <div className="relative py-6 border-y border-border bg-white/80 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max gap-12 animate-[marquee_35s_linear_infinite] hover:[animation-play-state:paused]">
        {row.map(({ icon: Icon, label }, i) => (
          <div key={i} className="flex items-center gap-3 text-foreground/70 font-orbitron text-sm md:text-base whitespace-nowrap">
            <Icon className="h-5 w-5 text-cyber-blue" />
            {label}
            <span className="ml-9 text-neon-green/60">✦</span>
          </div>
        ))}
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}
