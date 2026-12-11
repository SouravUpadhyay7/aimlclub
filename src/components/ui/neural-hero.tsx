"use client";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Countdown } from "@/components/ui/countdown";
import { dataforge as ev } from "@/data/events";

const up = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.12 * i, ease: "easeOut" as const },
});

export default function NeuralHero({ onExplore, joinUrl }: { onExplore: () => void; joinUrl: string }) {
  return (
    <section
      className="relative overflow-hidden bg-background pt-32 pb-20"
      style={{ backgroundImage: "radial-gradient(hsl(240 63% 7% / 0.09) 1px, transparent 1px)", backgroundSize: "26px 26px" }}
    >
      <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[hsl(272_100%_50%)]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p {...up(0)} className="mb-5 font-jetbrains text-sm text-muted-foreground">
            <span className="text-primary">{"{ "}</span>AI &amp; ML Club · CSE (AI &amp; ML) · TBIT<span className="text-primary">{" }"}</span>
          </motion.p>

          <motion.h1 {...up(1)} className="font-display text-[clamp(3.6rem,11vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-foreground">
            Pred<span className="text-primary">AI</span>ction
          </motion.h1>

          <motion.p {...up(2)} className="mt-7 max-w-xl text-xl leading-relaxed text-foreground/80">
            The AI &amp; ML club of Techno Bengal Institute of Technology. We run workshops, study jams and hackathons for students who want to work with data and build real things.
          </motion.p>
          <motion.p {...up(3)} className="mt-3 max-w-xl text-lg text-muted-foreground">
            Never written a line of code? Good. We start from zero.
          </motion.p>

          <motion.div {...up(4)} className="mt-9 flex flex-wrap items-center gap-4">
            <a href={joinUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-2xl bg-foreground px-7 py-4 font-semibold text-background transition hover:bg-primary">
              Join the WhatsApp group <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <button onClick={onExplore} className="rounded-2xl border border-border bg-white px-7 py-4 font-semibold text-foreground transition hover:border-primary/60">
              About the club
            </button>
          </motion.div>
        </div>

        {/* Next event poster */}
        <motion.div {...up(3)} className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 -z-10 rotate-3 rounded-[2rem] bg-primary/25" />
          <motion.a
            href="#events"
            onClick={(e) => { e.preventDefault(); document.getElementById("events")?.scrollIntoView({ behavior: "smooth" }); }}
            whileHover={{ rotate: -1.5, scale: 1.02 }}
            className="relative block overflow-hidden rounded-[1.75rem] border-4 border-foreground bg-foreground shadow-[0_30px_60px_-20px_hsl(240_63%_7%/0.55)] -rotate-2"
          >
            <img src={ev.poster} alt={`${ev.title} poster`} className="w-full" />
          </motion.a>

          <span className="absolute -top-4 -left-3 z-10 -rotate-6 rounded-full bg-primary px-4 py-1.5 font-jetbrains text-xs font-bold text-white shadow-lg">NEXT EVENT · FREE</span>

          <div className="relative z-10 -mt-6 ml-auto w-[92%] rounded-2xl border border-border bg-white p-4 shadow-xl">
            <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground/80">
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-primary" /> 14 Dec, 2:00 PM</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-primary" /> LAB-1, ML Lab</span>
            </div>
            <Countdown to={ev.startsAt} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
