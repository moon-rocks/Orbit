interface ScalePipelineSectionProps {
  onOpenMetrics: () => void;
}

export function ScalePipelineSection({ onOpenMetrics }: ScalePipelineSectionProps) {
  return (
    <section
      id="noema-support"
      className="relative z-10 scroll-mt-20 min-h-[82vh] bg-[#040406] text-white border-t border-white/[0.06] px-6 py-24 md:py-28 flex items-center"
    >
      <div className="relative z-10 w-full max-w-[77.5rem] mx-auto">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f5b8d0]">
            Scale Pipeline
          </p>
          <h2
            className="mt-3 font-display font-semibold tracking-tight text-[#f4f2ef] max-w-xl"
            style={{ fontSize: 'clamp(1.9rem, 4.2vw, 3.25rem)', lineHeight: 1.06 }}
          >
            From raw edge signals to verified production actions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <article className="border border-white/25 bg-[#070709] text-white min-h-[320px] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                01. Ingestion
              </p>
              <h3
                className="font-display font-bold tracking-[-0.03em] mt-6 leading-none"
                style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.5rem)' }}
              >
                COLLECTED
              </h3>
            </div>
            <p className="text-sm text-white/65 mt-8 max-w-[16rem] leading-relaxed">
              Raw data is securely ingested from enterprise edge nodes instantly.
            </p>
          </article>

          <article className="border border-black/15 bg-white text-[#050505] min-h-[320px] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/50">
                02. Synthesis
              </p>
              <h3
                className="font-display font-bold tracking-[-0.03em] mt-6 leading-none"
                style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.5rem)' }}
              >
                PROCESSED
              </h3>
            </div>
            <div className="mt-8">
              <p className="text-sm text-black/65 mb-5 leading-relaxed">
                Parallel consensus routing validates every inference step under 15ms.
              </p>
              <button
                type="button"
                onClick={onOpenMetrics}
                className="w-full bg-[#050505] text-white text-sm font-medium py-3 px-5 rounded-full hover:bg-[#1e1e22] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#050505]"
              >
                View Metrics
              </button>
            </div>
          </article>

          <article className="border border-white/25 bg-[#070709] text-white min-h-[320px] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                03. Output
              </p>
              <h3
                className="font-display font-bold tracking-[-0.03em] mt-6 leading-none"
                style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.5rem)' }}
              >
                DEPLOYED
              </h3>
            </div>
            <p className="text-sm text-white/65 mt-8 max-w-[16rem] leading-relaxed">
              Actionable insights deployed directly into your operational pipelines.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
