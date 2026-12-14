import { ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import logo from '@/assets/bg pics/IDENTITY.png';
import bitLogo from '@/assets/bit.jpg';
import { CONTACT } from '@/components/Contact';

const links = [
  { name: 'About', id: 'about' },
  { name: 'Faculty', id: 'academic-guide' },
  { name: 'Team', id: 'members' },
  { name: 'Events', id: 'events' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'Contact', id: 'contact' },
];

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const Footer = () => (
  <footer className="relative overflow-hidden bg-foreground text-background">
    <div className="mx-auto max-w-6xl px-5 pt-16">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={bitLogo} alt="TBIT" className="h-11 w-11 rounded-full" />
            <img src={logo} alt="PredAIction" className="h-12 w-12 rounded-full bg-white p-0.5" />
          </div>
          <p className="mt-5 max-w-sm text-white/70">
            The AI &amp; ML club of the Department of CSE (AI &amp; ML), Techno Bengal Institute of Technology, Kolkata.
          </p>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:opacity-90">
            <MessageCircle className="h-4 w-4" /> Join the WhatsApp group
          </a>
        </div>

        <div>
          <p className="mb-4 font-jetbrains text-xs uppercase tracking-wider text-white/50">Explore</p>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="text-white/80 transition hover:text-primary">{l.name}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-jetbrains text-xs uppercase tracking-wider text-white/50">Campus</p>
          <p className="text-white/80">Dept. of CSE (AI &amp; ML)<br />Techno Bengal Institute of Technology<br />Kolkata, West Bengal</p>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Open in Maps <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Giant wordmark */}
      <p className="select-none pt-14 text-center font-display text-[clamp(3.5rem,17vw,14rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-white/[0.07]">
        PredAIction
      </p>
    </div>

    <div className="relative border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm text-white/50 md:flex-row">
        <p>© 2026 PredAIction · TBIT AIML Club</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-white/80 transition hover:bg-white/10" aria-label="Back to top">
          Back to top <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
