import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ConsultationSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="consultation"
      ref={sectionRef}
      className="relative min-h-[85vh] flex items-center justify-center px-6 sm:px-10 py-24"
    >
      <div className="cta-reveal glass-panel-dark text-linen rounded-[2.25rem] p-8 sm:p-14 max-w-3xl w-full text-center shadow-2xl">
        <span className="text-[11px] uppercase tracking-[0.28em] text-peach-glow font-medium">
          05 · Private Commissions
        </span>
        <h2 className="font-editorial text-4xl sm:text-6xl text-linen mt-4 leading-[1.02]">
          Envision Your Architectural Sanctuary
        </h2>
        <p className="mt-5 text-sm sm:text-base text-peach-soft/85 max-w-xl mx-auto leading-relaxed font-light">
          From bespoke private villas to serene hospitality salons, our studio
          crafts immersive 3D spatial concepts and turnkey architectural interiors.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:atelier@terra-interiors.example"
            className="w-full sm:w-auto rounded-full bg-peach-glow text-espresso px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-peach-soft transition-colors duration-200"
          >
            Request Private Dossier
          </a>
          <a
            href="#hero"
            className="w-full sm:w-auto rounded-full border border-peach-glow/35 text-peach-soft px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-peach-glow/10 transition-colors duration-200"
          >
            Return to Threshold
          </a>
        </div>
      </div>
    </section>
  );
}
