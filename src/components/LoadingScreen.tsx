import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '@/assets/bg pics/IDENTITY.png';

const STEPS = ['Gathering data', 'Training the model', 'Tuning hyper-parameters', 'Validating', 'Ready to predict'];

/** Light "model training" loader: orbiting dots around the club logo + live loss readout. */
const LoadingScreen = ({ onLoadingComplete }: { onLoadingComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 2 + Math.random() * 5);
        if (next >= 100) {
          clearInterval(id);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onLoadingComplete, 600);
          }, 400);
        }
        return next;
      });
    }, 90);
    return () => clearInterval(id);
  }, [onLoadingComplete]);

  const step = Math.min(STEPS.length - 1, Math.floor((progress / 100) * STEPS.length));
  const loss = (2.3 * Math.exp(-progress / 28) + 0.05).toFixed(3);
  const acc = Math.min(98, 30 + progress * 0.68).toFixed(1);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ clipPath: 'circle(0% at 50% 50%)' }}
          initial={{ clipPath: 'circle(150% at 50% 50%)' }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f8f9fa]"
          style={{ backgroundImage: 'radial-gradient(hsl(240 63% 7% / 0.08) 1px, transparent 1px)', backgroundSize: '22px 22px' }}
        >
          <div className="relative h-44 w-44">
            {[0, 1, 2].map((i) => (
              <div key={i} className="absolute inset-0 animate-spin" style={{ animationDuration: `${5 + i * 3}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
                <span
                  className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full"
                  style={{ width: 12 - i * 2, height: 12 - i * 2, background: ['#ea580c', '#9000ff', '#00b894'][i] }}
                />
              </div>
            ))}
            <div className="absolute inset-4 rounded-full border border-dashed border-foreground/20" />
            <div className="absolute inset-10 flex items-center justify-center rounded-full bg-white shadow-xl">
              <img src={logo} alt="PredAIction" className="h-16 w-16 object-contain" />
            </div>
          </div>

          <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight text-foreground">
            Pred<span className="font-bold text-primary">AI</span>ction
          </h1>
          <p className="mt-2 h-5 font-jetbrains text-sm text-muted-foreground">{STEPS[step]}…</p>

          <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full rounded-full bg-gradient-to-r from-primary to-[hsl(311_100%_50%)] transition-[width] duration-100" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-4 flex gap-6 font-jetbrains text-xs text-muted-foreground">
            <span>loss <b className="text-foreground">{loss}</b></span>
            <span>acc <b className="text-foreground">{acc}%</b></span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
