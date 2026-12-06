import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.25,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between px-6 sm:px-10 pt-32 pb-12"
    >
      <div className="max-w-7xl mx-auto w-full pt-4 sm:pt-10">
        <div className="max-w-2xl">
          <p className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel text-[11px] uppercase tracking-[0.26em] text-terracotta-deep font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-terracotta" />
            Mediterranean Modernism · Residence 04
          </p>

          <h1 className="hero-stagger font-editorial text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.94] font-medium text-espresso">
            Sculpted in
            <span className="block italic text-terracotta">
              Terracotta &amp; Light
            </span>
          </h1>

          <p className="hero-stagger mt-6 text-sm sm:text-base text-walnut/85 max-w-lg leading-relaxed font-light">
            An immersive spatial study in arched limestone geometry, sunlit
            peach plaster, and tactile modern living. Scroll to traverse the
            living sanctuary in real-time 3D.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#architecture"
              className="rounded-full bg-espresso text-linen px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-terracotta-deep transition-colors duration-300"
            >
              Explore the Space
            </a>
            <a
              href="#materiality"
              className="rounded-full glass-panel px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-espresso hover:border-terracotta/50 transition-colors duration-300"
            >
              Material Palette
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full flex items-end justify-between">
        <div className="hero-stagger hidden sm:flex items-center gap-3 glass-panel rounded-2xl px-4 py-3">
          <div className="flex -space-x-1.5">
            <span className="w-5 h-5 rounded-full bg-terracotta-deep ring-2 ring-linen" />
            <span className="w-5 h-5 rounded-full bg-terracotta-warm ring-2 ring-linen" />
            <span className="w-5 h-5 rounded-full bg-peach-glow ring-2 ring-linen" />
            <span className="w-5 h-5 rounded-full bg-travertine ring-2 ring-linen" />
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-walnut/80 font-medium">
            Sunlit Clay · Apricot Silk · Travertine
          </span>
        </div>

        <div className="hero-stagger flex items-center gap-3 ml-auto">
          <span className="text-[11px] uppercase tracking-[0.25em] text-walnut/80">
            Scroll to enter
          </span>
          <div className="w-px h-10 bg-terracotta/25 relative overflow-hidden">
            <div className="w-full h-full bg-terracotta animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
