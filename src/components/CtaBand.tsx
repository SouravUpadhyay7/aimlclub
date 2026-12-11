import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CtaBand = () => (
  <section className="px-4 py-16">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary p-8 text-primary-foreground md:p-16"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[hsl(272_100%_50%)]/40 blur-3xl" />
      <svg className="pointer-events-none absolute right-8 top-8 hidden h-40 w-40 animate-[spin_30s_linear_infinite] opacity-20 md:block" viewBox="0 0 100 100" fill="none" stroke="#fff" strokeWidth="1.2">
        {[10, 20, 30, 40].map((r) => <circle key={r} cx="50" cy="50" r={r} strokeDasharray="3 4" />)}
      </svg>
      <p className="mb-5 font-jetbrains text-sm">{'{ '}Free & open to all{' }'}</p>
      <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] md:text-7xl">
        Come to <span className="underline decoration-white/60 decoration-4 underline-offset-8">DataForge 101</span>. Bring a laptop.
      </h2>
      <div className="mt-10 flex flex-wrap gap-4">
        <a href="https://chat.whatsapp.com/FSPTKCzn5g3BScg3LT55qm?mode=ems_copy_c" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-[hsl(240_52%_8%)] px-8 py-4 font-space font-semibold text-white transition hover:bg-[hsl(272_100%_40%)]">
          Join PredAIction <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
        <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="rounded-full border border-white/50 px-8 py-4 font-space font-semibold transition hover:bg-[hsl(240_52%_8%)]/10">
          Talk to us
        </button>
      </div>
    </motion.div>
  </section>
);

export default CtaBand;
