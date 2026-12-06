import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ArchitectureSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.arch-reveal', {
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
      id="architecture"
      ref={sectionRef}
      className="relative min-h-screen flex items-center px-6 sm:px-10 py-24"
    >
      <div className="max-w-7xl mx-auto w-full flex justify-start">
        <div className="arch-reveal glass-panel rounded-[2rem] p-8 sm:p-11 max-w-lg">
          <span className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold">
            02 · Architectural Arches
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl text-espresso mt-3 leading-[1.02]">
            Rhythm Carved in Warm Plaster
          </h2>
          <p className="mt-5 text-sm sm:text-base text-walnut/85 leading-relaxed font-light">
            Three monumental Mediterranean arches frame the horizon, channeling
            golden-hour sunbeams across honed travertine stone and recessed
            brass floor inlays.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-terracotta/15">
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-terracotta-deep">
                4.2m
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-walnut/75 mt-1">
                Vaulted Arch Span
              </p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-terracotta-deep">
                2700K
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-walnut/75 mt-1">
                Golden Hour Angle
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
