import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function LivingSpaceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.living-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="living"
      ref={sectionRef}
      className="relative min-h-screen flex items-center px-6 sm:px-10 py-24"
    >
      <div className="max-w-7xl mx-auto w-full flex justify-end">
        <div className="living-reveal glass-panel rounded-[2rem] p-8 sm:p-11 max-w-lg">
          <span className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold">
            03 · The Living Salon
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl text-espresso mt-3 leading-[1.02]">
            Quiet Luxury, Tactile Form
          </h2>
          <p className="mt-5 text-sm sm:text-base text-walnut/85 leading-relaxed font-light">
            Low-slung Italian bouclé seating rests upon oiled walnut plinths,
            paired with a terracotta velvet lounge chair and an arched brushed
            brass floor lamp that softens twilight.
          </p>
          <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-espresso/85">
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
              Hand-tufted natural wool rug anchoring the central salon
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-peach-glow" />
              Monolithic travertine drum table with turned clay amphora
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
