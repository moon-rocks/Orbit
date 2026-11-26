import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ClusterNode } from '../data/nexusData';

interface ClusterBoardSectionProps {
  clusters: ClusterNode[];
  onDeployInRegion: (region: string) => void;
}

export function ClusterBoardSection({
  clusters,
  onDeployInRegion,
}: ClusterBoardSectionProps) {
  const [selectedClusterId, setSelectedClusterId] = useState<string>(clusters[0]?.id ?? '');
  const prevCountRef = useRef(clusters.length);

  useEffect(() => {
    if (clusters.length > prevCountRef.current) {
      const latest = clusters[clusters.length - 1];
      if (latest) setSelectedClusterId(latest.id);
    }
    prevCountRef.current = clusters.length;
  }, [clusters]);

  const selectedCluster =
    clusters.find((cluster) => cluster.id === selectedClusterId) ?? clusters[0];

  const totalAgents = clusters.reduce((sum, node) => sum + node.activeAgents, 0);

  return (
    <section
      id="noema-board"
      data-testid="cluster-board"
      className="relative z-10 scroll-mt-20 min-h-[88vh] bg-[#0a0a0c]/90 border-t border-white/[0.06] py-24 md:py-28 px-6 flex items-center"
    >
      <div className="relative z-10 w-full max-w-[77.5rem] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#f5b8d0]">
              Global Infrastructure
            </p>
            <h2
              className="mt-3 font-display font-semibold tracking-tight text-[#f4f2ef]"
              style={{ fontSize: 'clamp(1.9rem, 4.2vw, 3.25rem)', lineHeight: 1.06 }}
            >
              Active neural clusters
            </h2>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#b8b4ae] font-mono tabular-nums">
            <span data-testid="cluster-count">{clusters.length} active clusters</span>
            <span aria-hidden="true">·</span>
            <span>{totalAgents} autonomous agents</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {clusters.map((cluster) => {
            const isSelected = selectedCluster?.id === cluster.id;
            const isAccent = Boolean(cluster.accentCard);
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => setSelectedClusterId(cluster.id)}
                aria-pressed={isSelected}
                aria-label={`${cluster.titleLineOne} ${cluster.titleLineTwo} — ${cluster.region}, ${cluster.metricLabel}`}
                className={`text-left min-h-[188px] p-5 flex flex-col justify-between border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b8d0] ${
                  isAccent
                    ? isSelected
                      ? 'bg-[#F43F5E] text-[#050505] border-white'
                      : 'bg-[#F43F5E] text-[#050505] border-black/20 hover:bg-[#fb506d]'
                    : isSelected
                      ? 'bg-[#121218] text-white border-[#f5b8d0]/60'
                      : 'bg-[#050507] text-white border-white/20 hover:border-white/40'
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-xs uppercase tracking-[0.18em] ${
                      isAccent ? 'text-black/65' : 'text-white/50'
                    }`}
                  >
                    {cluster.category}
                  </p>
                  <h3 className="font-display font-extrabold text-[1.7rem] leading-[1.02] tracking-tight mt-3">
                    {cluster.titleLineOne}
                    <br />
                    {cluster.titleLineTwo}
                  </h3>
                </div>

                <div
                  className={`mt-6 flex items-end justify-between text-xs font-mono tabular-nums ${
                    isAccent ? 'text-black/75' : 'text-white/60'
                  }`}
                >
                  <span>
                    {cluster.region}
                    <br />
                    {cluster.metricLabel}
                  </span>
                  {cluster.isUserDeployed && (
                    <span className="text-[#f5b8d0] font-medium">Custom</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Cluster Telemetry Strip */}
        {selectedCluster && (
          <div className="mt-6 border border-white/[0.1] bg-[#0e0e13] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-grow">
              <div>
                <p className="text-xs text-[#9c988f]">Selected Cluster</p>
                <p className="mt-1 font-display text-sm font-semibold text-white">
                  {selectedCluster.titleLineOne} {selectedCluster.titleLineTwo}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9c988f]">Region Latency</p>
                <p className="mt-1 font-mono text-sm tabular-nums text-[#f5b8d0]">
                  {selectedCluster.latencyMs} ms · {selectedCluster.region}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9c988f]">Throughput</p>
                <p className="mt-1 font-mono text-sm tabular-nums text-white">
                  {selectedCluster.throughputLabel}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9c988f]">Availability</p>
                <p className="mt-1 font-mono text-sm tabular-nums text-white">
                  {selectedCluster.uptimePct} ({selectedCluster.activeAgents} agents)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onDeployInRegion(selectedCluster.region)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[#f4f2ef] text-[#0a0a0c] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Deploy to {selectedCluster.region}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
