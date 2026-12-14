"use client";
import { useEffect, useState } from "react";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function Countdown({ to, dark = false }: { to: string; dark?: boolean }) {
  const target = new Date(to).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = target - now;
  if (left <= 0) return <span className="font-jetbrains text-sm font-semibold text-primary">Happening now / done. See you next time!</span>;
  const p = parts(left);
  const box = dark ? "bg-white/10 text-white" : "bg-foreground text-background";
  return (
    <div className="flex gap-2">
      {([["d", "days"], ["h", "hrs"], ["m", "min"], ["s", "sec"]] as const).map(([k, label]) => (
        <div key={k} className={`min-w-[3.6rem] rounded-xl px-2 py-2 text-center ${box}`}>
          <div className="font-display text-2xl font-extrabold tabular-nums leading-none">{String(p[k]).padStart(2, "0")}</div>
          <div className="mt-1 font-jetbrains text-[10px] uppercase tracking-wider opacity-70">{label}</div>
        </div>
      ))}
    </div>
  );
}
