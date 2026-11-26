import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { AGENTS, type AgentProfile } from '../data/nexusData';
import {
  calculateAgentPrice,
  formatMonthlyPrice,
  type BillingCycle,
} from '../utils/cinematic';

gsap.registerPlugin(ScrollTrigger);

interface AgentsSectionProps {
  billingCycle: BillingCycle;
  onBillingChange: (cycle: BillingCycle) => void;
  onSelectAgent: (agent: AgentProfile) => void;
}

export function AgentsSection({
  billingCycle,
  onBillingChange,
  onSelectAgent,
}: AgentsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.agent-card-reveal');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (event: MouseEvent<HTMLButtonElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -7;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 7;
    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handleCardLeave = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="relative z-10 scroll-mt-20 bg-[#0a0a0c]/88 border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(255,255,255,0.014) 0, rgba(255,255,255,0.014) 1px, transparent 1px, transparent 10px)',
        }}
      />

      <div className="relative mx-auto px-6 py-24 md:py-28 max-w-[77.5rem]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f5b8d0]">
              The Agents
            </p>
            <h2
              className="mt-3 font-display font-semibold tracking-tight text-[#f4f2ef]"
              style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3.35rem)', lineHeight: 1.06 }}
            >
              Autonomous systems built to scale with data
            </h2>
          </div>

          {/* Functional Segmented Billing Control */}
          <div
            role="group"
            aria-label="Billing cadence"
            className="inline-flex items-center self-start lg:self-auto gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]"
          >
            <button
              type="button"
              onClick={() => onBillingChange('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#f4f2ef] text-[#0a0a0c]'
                  : 'text-[#b8b4ae] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => onBillingChange('annual')}
              aria-pressed={billingCycle === 'annual'}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#f4f2ef] text-[#0a0a0c]'
                  : 'text-[#b8b4ae] hover:text-white'
              }`}
            >
              Annual · Save 15%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {AGENTS.map((agent) => {
            const effectivePrice = calculateAgentPrice(agent.monthlyPrice, billingCycle);
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => onSelectAgent(agent)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                aria-label={`Inspect ${agent.name} — ${formatMonthlyPrice(effectivePrice)}`}
                className="agent-card-reveal group text-left flex flex-col rounded-2xl border border-white/[0.08] bg-[#111115] hover:border-[#f5b8d0]/35 hover:bg-[#15151b] p-5 transition-[transform,background-color,border-color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b8d0]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-full rounded-xl overflow-hidden mb-5 bg-[#101014] aspect-[4/5]">
                  <img
                    src={agent.image}
                    alt={agent.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col flex-grow justify-between w-full">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-medium tracking-tight text-[#f4f2ef] group-hover:text-white transition-colors">
                        {agent.name}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#9c988f] group-hover:text-[#f5b8d0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm mt-1.5 text-[#a4a097] leading-relaxed">
                      {agent.tagline}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <span className="font-mono text-sm tabular-nums text-[#f5b8d0]">
                      {formatMonthlyPrice(effectivePrice)}
                    </span>
                    <span className="text-xs text-[#9c988f] font-mono tabular-nums">
                      {agent.medianLatency}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
