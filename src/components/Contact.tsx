import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Mail, Phone, ArrowUpRight, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { dataforge } from '@/data/events';

// Fill these in when you have real ones; they only render when set.
export const CONTACT = {
  whatsapp: 'https://chat.whatsapp.com/FSPTKCzn5g3BScg3LT55qm?mode=ems_copy_c',
  email: '',
  phone: '',
  address: 'Tech Town, on Basanti Highway, No. 1 Govt. Colony, Kolkata - 700150, West Bengal, India.',
  mapsQuery: 'Techno Bengal Institute of Technology, Kolkata',
};

const Contact = () => (
  <section id="contact" className="px-4 py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading eyebrow="Contact" title="Come say hi" subtitle="The fastest way to reach us is the WhatsApp group. The whole club is in there." />

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <motion.a
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-primary p-8 text-white md:p-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <MessageCircle className="h-12 w-12" />
          <div>
            <p className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">Join the PredAIction WhatsApp group</p>
            <p className="mt-4 max-w-md text-lg text-white/85">Event updates, doubts, study material and the people who can help.</p>
          </div>
          <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition group-hover:gap-3">
            Open WhatsApp <ArrowUpRight className="h-5 w-5" />
          </span>
        </motion.a>

        <div className="grid gap-5">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="rounded-[2rem] border border-border bg-white p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10"><MapPin className="h-5 w-5 text-primary" /></span>
              <div>
                <p className="font-jetbrains text-xs uppercase tracking-wider text-muted-foreground">Find us</p>
                <p className="mt-1 font-semibold text-foreground">Dept. of CSE (AI &amp; ML), Techno Bengal Institute of Technology</p>
                <p className="mt-1 text-sm text-muted-foreground">{CONTACT.address}</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Open in Maps <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="rounded-[2rem] bg-foreground p-7 text-background">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10"><Clock className="h-5 w-5 text-primary" /></span>
              <div>
                <p className="font-jetbrains text-xs uppercase tracking-wider text-white/60">Next up</p>
                <p className="mt-1 font-display text-2xl font-extrabold">{dataforge.title}</p>
                <p className="text-sm text-white/70">{dataforge.dateLabel} · {dataforge.timeLabel}</p>
                <p className="text-sm text-white/70">{dataforge.venue}</p>
              </div>
            </div>
          </motion.div>

          {(CONTACT.email || CONTACT.phone) && (
            <div className="grid gap-3 rounded-[2rem] border border-border bg-white p-7 text-sm">
              {CONTACT.email && <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-primary"><Mail className="h-4 w-4 text-primary" />{CONTACT.email}</a>}
              {CONTACT.phone && <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 hover:text-primary"><Phone className="h-4 w-4 text-primary" />{CONTACT.phone}</a>}
            </div>
          )}
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
