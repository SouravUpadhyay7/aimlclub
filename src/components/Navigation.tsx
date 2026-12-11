import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/bg pics/IDENTITY.png';
import secondLogo from '@/assets/bit.jpg';

const navItems = [
  { name: 'About', id: 'about' },
  { name: 'Faculty', id: 'academic-guide' },
  { name: 'Team', id: 'members' },
  { name: 'Events', id: 'events' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'Contact', id: 'contact' },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = '';
      for (const n of navItems) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = n.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
    setOpen(false);
  };
  const top = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setOpen(false); };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="fixed top-4 inset-x-0 z-40 flex justify-center px-4"
      >
        <nav
          className={`flex items-center gap-2 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-500 ${
            scrolled ? 'border-border bg-white/85 shadow-[0_8px_30px_-8px_hsl(240_63%_7%/0.2)]' : 'border-border bg-white/60'
          }`}
        >
          <button onClick={top} className="flex items-center gap-2 pl-1 pr-3" aria-label="Back to top">
            <img src={secondLogo} alt="TBIT" className="w-7 h-7 rounded-full" />
            <img src={logo} alt="PredAIction" className="w-8 h-8 rounded-full" />
            <span className="hidden sm:block font-orbitron font-bold text-sm text-gradient">PredAIction</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="relative px-4 py-2 rounded-full text-sm font-rajdhani font-semibold tracking-wide text-foreground/75 hover:text-foreground transition-colors"
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/15 to-[hsl(311_100%_50%)]/10 border border-primary/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{n.name}</span>
              </button>
            ))}
          </div>

          <a
            href="https://chat.whatsapp.com/FSPTKCzn5g3BScg3LT55qm?mode=ems_copy_c"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block ml-1 rounded-full bg-primary text-white px-4 py-2 text-sm font-jetbrains font-semibold hover:opacity-90 transition"
          >
            Join
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-full text-cyber-blue border border-cyber-blue/30"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 md:hidden bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center gap-7"
          >
            {navItems.map((n, i) => (
              <motion.button
                key={n.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => go(n.id)}
                className="font-orbitron text-2xl text-foreground/80 hover:text-cyber-blue"
              >
                {n.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
