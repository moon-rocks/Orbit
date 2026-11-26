import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/nexusData';

gsap.registerPlugin(ScrollTrigger);

export function CraftStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative z-10 scroll-mt-20 overflow-hidden flex items-center min-h-[64vh] border-y border-white/[0.06] bg-[#0a0a0c]"
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-[-14%] will-change-transform"
      >
        <img
          src={ASSETS.craftArchitecture}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-55"
        />
      </div>

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/92 via-[#0a0a0c]/72 to-[#0a0a0c]/45"
      />

      <div className="relative z-10 mx-auto px-6 py-24 max-w-[77.5rem] w-full">
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f5b8d0] mb-4">
          Architecture Craft
        </p>
        <h2
          className="font-display font-semibold tracking-tight text-white max-w-[38rem]"
          style={{ fontSize: 'clamp(1.85rem, 4.4vw, 3.25rem)', lineHeight: 1.1 }}
        >
          Every algorithm is optimized by hand, the moment it compiles.
        </h2>
        <a
          href="#noema-board"
          className="inline-flex items-center gap-2.5 mt-8 text-sm font-medium px-6 py-3 rounded-full bg-white/12 border border-white/18 text-white hover:bg-white/20 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b8d0]"
        >
          <span>Explore our architecture</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
