import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MATERIALS = [
  {
    name: 'Burnished Terracotta',
    finish: 'Matte Limewash Plaster',
    swatch: 'bg-terracotta-warm',
    detail: 'Pigmented natural clay delivering warm acoustic depth.',
  },
  {
    name: 'Sunlit Peach Silk',
    finish: 'Soft Mineral Stucco',
    swatch: 'bg-peach-glow',
    detail: 'Reflects low-angle Mediterranean light with a serene glow.',
  },
  {
    name: 'Honed Travertine',
    finish: 'Unfilled Roman Stone',
    swatch: 'bg-travertine',
    detail: 'Architectural plinths and continuous gallery flooring.',
  },
  {
    name: 'Brushed Aged Brass',
    finish: 'Hand-Waxed Metalwork',
    swatch: 'bg-brass',
    detail: 'Delicate floor inlays, trays, and sculpted luminaire stems.',
  },
];

export function MaterialitySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.mat-card', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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
      id="materiality"
      ref={sectionRef}
      className="relative min-h-screen flex items-center px-6 sm:px-10 py-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-xl mb-10 glass-panel rounded-3xl p-7 sm:p-9">
          <span className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold">
            04 · Material Palette
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl text-espresso mt-2 leading-[1.04]">
            Curated Earth &amp; Stone
          </h2>
          <p className="mt-3 text-sm sm:text-base text-walnut/85 font-light">
            Every surface is chosen to age gracefully under shifting daylight—from
            raw terracotta clay to delicate apricot silk.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {MATERIALS.map((mat) => (
            <article
              key={mat.name}
              className="mat-card glass-panel rounded-3xl p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${mat.swatch} shadow-inner border border-espresso/10 mb-5`}
              />
              <h3 className="font-editorial text-2xl text-espresso font-medium">
                {mat.name}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.18em] text-terracotta mt-1 font-medium">
                {mat.finish}
              </p>
              <p className="mt-3 text-xs sm:text-sm text-walnut/80 leading-relaxed">
                {mat.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
