import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS } from '../data/nexusData';
import {
  CINEMATIC_BEATS,
  CINEMATIC_DURATION_SECONDS,
  computeBeatOpacity,
  computeCinematicFrame,
} from '../utils/cinematic';

interface Petal {
  x: number;
  y: number;
  r: number;
  sp: number;
  drift: number;
  a: number;
}

export function CinematicStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const petalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sculptureWrapRef = useRef<HTMLDivElement | null>(null);
  const midLayerRef = useRef<HTMLDivElement | null>(null);
  const gradeWashRef = useRef<HTMLDivElement | null>(null);
  const lbTopRef = useRef<HTMLDivElement | null>(null);
  const lbBotRef = useRef<HTMLDivElement | null>(null);
  const timelineFillRef = useRef<HTMLDivElement | null>(null);
  const timeLabelRef = useRef<HTMLSpanElement | null>(null);
  const beatElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

  const [activeBeatIndex, setActiveBeatIndex] = useState(0);

  const jumpToBeat = (beatIndex: number) => {
    const section = sectionRef.current;
    const beat = CINEMATIC_BEATS[beatIndex];
    if (!section || !beat) return;
    const travel = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetProgress =
      beatIndex === 0
        ? 0
        : beatIndex === CINEMATIC_BEATS.length - 1
          ? 0.96
          : (beat.start + beat.end) / 2;
    const top = section.offsetTop + targetProgress * travel;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = petalCanvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    let canvasW = 0;
    let canvasH = 0;
    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasW = canvas.width = Math.floor(window.innerWidth * dpr);
      canvasH = canvas.height = Math.floor(window.innerHeight * dpr);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    let seed = 91823;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const petals: Petal[] = Array.from({ length: 54 }, () => ({
      x: rand(),
      y: rand(),
      r: 5 + rand() * 12,
      sp: 0.25 + rand() * 0.75,
      drift: rand() * Math.PI * 2,
      a: 0.26 + rand() * 0.45,
    }));

    let rawP = 0;
    let renderP = 0;
    let lastReportedBeat = 0;
    let lastPetalDraw = 0;
    let rafId = 0;

    const applyProgress = (p: number) => {
      const frame = computeCinematicFrame(p);

      if (sculptureWrapRef.current) {
        sculptureWrapRef.current.style.transform = `translate3d(0, ${frame.translateY.toFixed(1)}px, 0) scale(${frame.scale.toFixed(4)}) rotate(${frame.rollDeg.toFixed(2)}deg)`;
      }
      if (midLayerRef.current) {
        midLayerRef.current.style.transform = `translate3d(0, ${frame.midTranslateY.toFixed(1)}px, 0)`;
      }
      if (gradeWashRef.current) {
        gradeWashRef.current.style.opacity = frame.gradeOpacity.toFixed(3);
      }
      if (lbTopRef.current) {
        lbTopRef.current.style.transform = `scaleY(${frame.letterboxScaleY.toFixed(4)})`;
      }
      if (lbBotRef.current) {
        lbBotRef.current.style.transform = `scaleY(${frame.letterboxScaleY.toFixed(4)})`;
      }
      if (timelineFillRef.current) {
        timelineFillRef.current.style.transform = `scaleX(${Math.max(0.015, frame.progress).toFixed(4)})`;
      }
      if (timeLabelRef.current) {
        timeLabelRef.current.textContent = `${frame.elapsedSeconds.toFixed(2)}s`;
      }
      if (scrollHintRef.current) {
        const hintOpacity = Math.max(0, 1 - frame.progress * 14);
        scrollHintRef.current.style.opacity = hintOpacity.toFixed(3);
      }

      CINEMATIC_BEATS.forEach((beat, idx) => {
        const el = beatElsRef.current[idx];
        if (!el) return;
        const opacity = computeBeatOpacity(
          frame.progress,
          beat.start,
          beat.end,
          idx === 0,
          idx === CINEMATIC_BEATS.length - 1,
        );
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - opacity) * 18).toFixed(1)}px, 0)`;
      });

      if (frame.activeBeatIndex !== lastReportedBeat) {
        lastReportedBeat = frame.activeBeatIndex;
        setActiveBeatIndex(frame.activeBeatIndex);
      }

      return frame;
    };

    const drawPetals = (now: number, petalDensity: number, windAmt: number) => {
      if (!ctx || !canvasW || !canvasH) return;
      ctx.clearRect(0, 0, canvasW, canvasH);
      const dpr = canvasW / Math.max(1, window.innerWidth);
      for (let i = 0; i < petals.length; i += 1) {
        const pt = petals[i];
        const px =
          (pt.x + Math.sin(now * 0.00028 * pt.sp + pt.drift) * 0.04 * (0.5 + windAmt * 2)) *
          canvasW;
        const py = ((pt.y + now * 0.000035 * pt.sp) % 1) * canvasH;
        const size = pt.r * dpr * (0.7 + petalDensity * 0.75);

        ctx.globalAlpha = pt.a * petalDensity;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, size);
        grad.addColorStop(0, 'rgba(247, 196, 218, 0.88)');
        grad.addColorStop(1, 'rgba(194, 106, 151, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(px, py, size, size * 0.58, pt.drift + now * 0.0002, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const updateScrollTarget = () => {
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const scrolled = Math.min(Math.max(-rect.top, 0), travel);
      rawP = scrolled / travel;
      if (reducedMotion) {
        renderP = rawP;
        applyProgress(renderP);
      }
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    updateScrollTarget();
    const initialFrame = applyProgress(rawP);
    drawPetals(0, initialFrame.petalDensity, initialFrame.windAmt);

    const loop = (now: number) => {
      renderP += (rawP - renderP) * 0.14;
      if (Math.abs(rawP - renderP) < 0.0004) {
        renderP = rawP;
      }
      const frame = applyProgress(renderP);

      // Draw luminous petals at ~30fps when stage is visible in viewport
      const rect = section.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!reducedMotion && inView && now - lastPetalDraw >= 33) {
        lastPetalDraw = now;
        drawPetals(now, frame.petalDensity, frame.windAmt);
      }

      rafId = window.requestAnimationFrame(loop);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cinematic"
      data-testid="cinematic-section"
      data-active-beat={activeBeatIndex}
      className="relative h-[680vh] z-10"
    >
      <div
        id="pinStage"
        className="sticky top-0 h-screen w-full overflow-hidden"
      >
        {/* 2D Luminous Petal Field */}
        <canvas
          ref={petalCanvasRef}
          id="petalCanvas"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-[5] opacity-85 pointer-events-none"
        />

        {/* Parallax Visual Centerpiece */}
        <div
          ref={midLayerRef}
          className="absolute inset-0 z-[2] flex items-center justify-center pointer-events-none will-change-transform"
        >
          <div
            ref={sculptureWrapRef}
            className="will-change-transform flex items-center justify-center"
          >
            <div className="animate-sculpture-float relative w-[min(78vw,46rem)] aspect-[16/10] flex items-center justify-center">
              <img
                src={ASSETS.heroSculpture}
                alt="Sculptural smoked obsidian glass neural core glowing with rose-blush optical filaments"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain mix-blend-screen select-none"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 56% 58% at 50% 50%, black 42%, transparent 86%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 56% 58% at 50% 50%, black 42%, transparent 86%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Radial Color Grade Wash + Localized Typography Legibility Scrim */}
        <div
          ref={gradeWashRef}
          aria-hidden="true"
          className="absolute inset-0 z-[6] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(245, 184, 208, 0.12), rgba(10, 10, 12, 0.56) 68%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[7] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 52% 40% at 50% 50%, rgba(10, 10, 12, 0.68) 0%, rgba(10, 10, 12, 0.22) 55%, rgba(10, 10, 12, 0.52) 100%)',
          }}
        />

        {/* Compositor-Only Letterbox Bars */}
        <div
          ref={lbTopRef}
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[7vh] bg-black z-20 origin-top will-change-transform pointer-events-none"
          style={{ transform: 'scaleY(0)' }}
        />
        <div
          ref={lbBotRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[7vh] bg-black z-20 origin-bottom will-change-transform pointer-events-none"
          style={{ transform: 'scaleY(0)' }}
        />

        {/* Framing Corner Brackets */}
        <div
          aria-hidden="true"
          className="absolute inset-4 md:inset-5 top-[4.75rem] z-30 pointer-events-none"
        >
          <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/25" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/25" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/25" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/25" />
        </div>

        {/* 7 Deterministic Copy Beats */}
        <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none px-6">
          {CINEMATIC_BEATS.map((beat, idx) => (
            <div
              key={beat.id}
              ref={(el) => {
                beatElsRef.current[idx] = el;
              }}
              data-beat={beat.id}
              aria-hidden={activeBeatIndex !== idx}
              className="absolute flex flex-col items-center text-center max-w-4xl px-4 will-change-transform"
              style={{ opacity: idx === 0 ? 1 : 0 }}
            >
              {beat.eyebrow && (
                <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#f5b8d0] mb-4">
                  {beat.eyebrow}
                </p>
              )}
              {idx === 0 ? (
                <h1
                  className="font-display font-semibold tracking-tight text-[#f8f6f3]"
                  style={{
                    fontSize: 'clamp(2.6rem, 7.6vw, 5.75rem)',
                    lineHeight: 0.96,
                    textShadow: '0 8px 36px rgba(0,0,0,0.75)',
                  }}
                >
                  {beat.title}
                  {beat.titleLineTwo && (
                    <>
                      <br />
                      {beat.titleLineTwo}
                    </>
                  )}
                </h1>
              ) : (
                <h2
                  className={`font-display font-semibold tracking-tight text-[#f8f6f3] ${
                    beat.uppercaseTitle ? 'uppercase' : ''
                  }`}
                  style={{
                    fontSize: beat.uppercaseTitle
                      ? 'clamp(2.5rem, 7.8vw, 5.5rem)'
                      : 'clamp(2.2rem, 6.8vw, 4.85rem)',
                    lineHeight: 1.0,
                    textShadow: '0 8px 36px rgba(0,0,0,0.75)',
                  }}
                >
                  {beat.title}
                </h2>
              )}
              {beat.subtitle && (
                <p
                  className="mt-4 text-sm md:text-base text-[#f0ece6] max-w-[28rem] leading-relaxed"
                  style={{ textShadow: '0 2px 16px rgba(0,0,0,0.85)' }}
                >
                  {beat.subtitle}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Scroll Cue on Initial Paint */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1.5 text-xs text-[#c7c2ba] pointer-events-none"
        >
          <span className="tracking-wide">Scroll to explore sequence</span>
          <ChevronDown className="w-4 h-4 text-[#f5b8d0]" aria-hidden="true" />
        </div>

        {/* Bottom HUD: Timeline Track + 7 Accessible Chapter Buttons */}
        <div className="absolute left-8 right-8 md:left-12 md:right-12 bottom-9 md:bottom-10 z-45 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className="w-32 sm:w-44 h-[3px] rounded-full bg-white/15 overflow-hidden"
              role="progressbar"
              aria-label="Cinematic sequence timeline"
              aria-valuemin={0}
              aria-valuemax={CINEMATIC_DURATION_SECONDS}
              aria-valuenow={Number(
                ((activeBeatIndex / (CINEMATIC_BEATS.length - 1)) * CINEMATIC_DURATION_SECONDS).toFixed(2),
              )}
            >
              <div
                ref={timelineFillRef}
                className="h-full w-full origin-left will-change-transform"
                style={{
                  transform: 'scaleX(0.015)',
                  background: 'linear-gradient(90deg, #f5b8d0, #c26a97)',
                }}
              />
            </div>
            <span
              ref={timeLabelRef}
              data-testid="timeline-seconds"
              className="font-mono text-xs tabular-nums text-[#c4c0b9]"
            >
              0.00s
            </span>
          </div>

          <div
            role="group"
            aria-label="Sequence chapters"
            className="flex items-center gap-1.5 sm:gap-2"
          >
            {CINEMATIC_BEATS.map((beat, idx) => {
              const isActive = activeBeatIndex === idx;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => jumpToBeat(idx)}
                  aria-label={`Jump to chapter ${idx + 1}: ${beat.title}${beat.titleLineTwo ? ` ${beat.titleLineTwo}` : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="group p-2 -m-1 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5b8d0] rounded-full"
                >
                  <span
                    className={`block w-2 h-2 rounded-full transition-transform duration-200 ${
                      isActive
                        ? 'bg-[#f5b8d0] scale-135'
                        : 'bg-white/30 group-hover:bg-white/65 group-hover:scale-125'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
