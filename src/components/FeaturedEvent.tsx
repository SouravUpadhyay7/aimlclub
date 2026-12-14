import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin, Ticket, Laptop, Gift, Award, Trophy, ArrowUpRight } from 'lucide-react';
import { Countdown } from '@/components/ui/countdown';
import { dataforge as ev } from '@/data/events';

const info = [
  { icon: CalendarDays, label: 'Date', value: ev.dateLabel },
  { icon: Clock, label: 'Time', value: ev.timeLabel },
  { icon: MapPin, label: 'Venue', value: ev.venue },
  { icon: Ticket, label: 'Entry', value: ev.entry },
  { icon: Laptop, label: 'Bring', value: ev.bring },
];
const perkIcons = [Gift, Award, Trophy];

const FeaturedEvent = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7 }}
    className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"
  >
    <div className="relative">
      <div className="lg:sticky lg:top-28">
        <div className="overflow-hidden rounded-[2rem] border-4 border-foreground bg-foreground shadow-[0_30px_60px_-24px_hsl(240_63%_7%/0.5)]">
          <img src={ev.poster} alt={`${ev.title} poster`} className="w-full" loading="lazy" />
        </div>
      </div>
    </div>

    <div className="flex flex-col">
      <p className="font-jetbrains text-sm text-primary">{ev.kicker}</p>
      <h3 className="mt-2 font-display text-5xl font-extrabold leading-none tracking-[-0.03em] text-foreground md:text-7xl">
        {ev.title}
      </h3>
      <p className="mt-5 text-lg leading-relaxed text-foreground/80">{ev.intro}</p>

      <div className="mt-6 rounded-2xl border border-border bg-white p-5">
        <p className="mb-3 font-jetbrains text-xs uppercase tracking-wider text-muted-foreground">Starts in</p>
        <Countdown to={ev.startsAt} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {info.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10"><Icon className="h-5 w-5 text-primary" /></span>
            <div>
              <p className="font-jetbrains text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
              <p className="font-semibold leading-snug text-foreground">{value}</p>
            </div>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-foreground p-4 sm:col-span-2">
          {ev.perks.map((p, i) => {
            const Icon = perkIcons[i];
            return (
              <span key={p} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white">
                <Icon className="h-4 w-4 text-primary" /> {p}
              </span>
            );
          })}
        </div>
      </div>

      <h4 className="mt-9 font-display text-2xl font-extrabold tracking-tight text-foreground">Inside the session</h4>
      <ol className="mt-4 space-y-3">
        {ev.inside.map((x, i) => (
          <li key={x.t} className="flex gap-4 rounded-2xl border border-border bg-white p-4">
            <span className="font-display text-3xl font-extrabold leading-none text-primary/40">0{i + 1}</span>
            <div>
              <p className="font-semibold text-foreground">{x.t}</p>
              <p className="text-sm text-muted-foreground">{x.d}</p>
            </div>
          </li>
        ))}
      </ol>

      <a href={ev.join} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex w-fit items-center gap-2 rounded-2xl bg-primary px-8 py-4 font-semibold text-white shadow-[0_14px_30px_-10px_hsl(21_90%_48%/0.7)] transition hover:-translate-y-0.5">
        Join the group for updates <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </a>
    </div>
  </motion.div>
);

export default FeaturedEvent;
