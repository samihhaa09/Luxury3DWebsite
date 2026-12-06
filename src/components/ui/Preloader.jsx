import { useEffect, useState } from 'react';

export function Preloader({ ready }) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(() => setDismissed(true), 550);
    return () => clearTimeout(timer);
  }, [ready]);

  if (dismissed) return null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-espresso text-linen flex flex-col items-center justify-center transition-opacity duration-700 pointer-events-none ${
        ready ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="w-16 h-20 rounded-t-full border border-peach-glow/50 flex items-end justify-center p-2 animate-float-slow">
          <div className="w-8 h-11 rounded-t-full bg-terracotta-warm/40 border border-peach-soft/40" />
        </div>
        <p className="font-editorial text-2xl tracking-[0.22em] text-peach-soft">
          TERRÁ ATELIER
        </p>
        <span className="text-[11px] uppercase tracking-[0.3em] text-peach-glow/75">
          Preparing 3D Sanctuary
        </span>
      </div>
    </div>
  );
}
