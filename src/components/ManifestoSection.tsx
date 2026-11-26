import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_WORDS = [
  'Everything',
  'your',
  'autonomous',
  'network',
  'needs,',
  'deployed',
  'into',
  'one',
  'unified',
  'ecosystem.',
];

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.manifesto-word');
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.22, y: 18 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            stagger: 0.28,
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              end: 'center center',
              scrub: 1,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="noema-manifesto"
      className="relative z-10 min-h-[92vh] bg-[#f4efe7] text-[#050505] overflow-hidden flex items-center justify-center px-6 py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, rgba(79, 70, 229, 0.2), transparent 34%), radial-gradient(circle at 80% 72%, rgba(244, 63, 94, 0.2), transparent 32%)',
        }}
      />

      <div className="relative z-10 max-w-[min(1180px,92vw)] flex flex-wrap items-center justify-center gap-x-[0.26em] gap-y-[0.14em] text-center">
        {MANIFESTO_WORDS.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="manifesto-word inline-block font-display font-extrabold uppercase tracking-[-0.045em] will-change-transform"
            style={{
              fontSize: 'clamp(2.25rem, 7.2vw, 6.8rem)',
              lineHeight: 0.92,
            }}
          >
            {word}
          </span>
        ))}
      </div>

      <p className="absolute left-6 bottom-6 z-10 font-mono text-xs tracking-[0.18em] uppercase font-medium text-black/60">
        04. Architecture
      </p>
    </section>
  );
}
