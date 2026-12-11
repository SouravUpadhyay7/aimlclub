"use client";
// Based on "Team 01" from 21st.dev. Data-driven so it can show the real PredAIction core team.
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip-linkedin-team01)">
      <path
        d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip-linkedin-team01"><rect width="16" height="16" fill="white" /></clipPath>
    </defs>
  </svg>
);

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  linkedin?: string;
};

const Team = ({
  badge = "Team",
  title = "Meet the creative minds behind our success",
  members,
}: {
  badge?: string;
  title?: string;
  members: TeamMember[];
}) => {
  return (
    <section>
      <div className="lg:py-20 sm:py-16 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 flex flex-col items-center justify-center gap-8 md:gap-16">
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-xl mx-auto flex flex-col items-center justify-center text-center gap-4"
          >
            <Badge variant="outline" className="px-3 py-1 h-auto text-sm bg-white">{badge}</Badge>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">{title}</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 w-full max-w-5xl">
            {members.map((m, index) => (
              <motion.div
                key={m.name}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="group flex flex-col items-center justify-center gap-6"
              >
                <div className="w-full aspect-[4/5] overflow-hidden rounded-3xl bg-secondary">
                  <img
                    className="h-full w-full object-cover object-top group-hover:grayscale group-hover:scale-105 transition-all duration-500"
                    src={m.image}
                    alt={m.name}
                  />
                </div>
                <div className="w-full flex flex-col gap-4 items-center justify-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-center">
                    <h3 className="text-2xl font-medium text-foreground">{m.name}</h3>
                    <p className="text-sm font-normal text-muted-foreground">{m.role}</p>
                  </div>
                  {m.linkedin && m.linkedin.startsWith("http") && (
                    <a
                      href={m.linkedin}
                      className="p-2.5 hover:bg-primary hover:text-white rounded-full border border-border transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on LinkedIn`}
                    >
                      <LinkedinIcon size={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
