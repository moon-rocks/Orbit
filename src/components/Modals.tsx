import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import {
  AGENTS,
  DEPLOYMENT_REGIONS,
  PIPELINE_METRICS,
  type AgentProfile,
  type ClusterNode,
} from '../data/nexusData';
import {
  calculateAgentPrice,
  formatMonthlyPrice,
  validateDeploymentForm,
  type BillingCycle,
  type DeploymentFormInput,
} from '../utils/cinematic';

interface AgentDetailModalProps {
  agent: AgentProfile | null;
  billingCycle: BillingCycle;
  onClose: () => void;
  onDeployAgent: (agentId: string) => void;
}

export function AgentDetailModal({
  agent,
  billingCycle,
  onClose,
  onDeployAgent,
}: AgentDetailModalProps) {
  useEffect(() => {
    if (!agent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [agent, onClose]);

  if (!agent) return null;

  const price = calculateAgentPrice(agent.monthlyPrice, billingCycle);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-modal-title"
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-white/12 bg-[#111116] text-[#f4f2ef] overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-5">
          <div className="sm:col-span-2 bg-[#0c0c10] aspect-[4/3] sm:aspect-auto">
            <img
              src={agent.image}
              alt={agent.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="sm:col-span-3 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5b8d0]">
                    {agent.architectureRole}
                  </p>
                  <h3
                    id="agent-modal-title"
                    className="mt-1 font-display text-2xl font-semibold tracking-tight text-white"
                  >
                    {agent.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close agent specification"
                  className="p-2 rounded-full text-[#9c988f] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-3 text-sm text-[#b8b4ae] leading-relaxed">{agent.description}</p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/[0.08] py-4 text-xs">
                <div>
                  <dt className="text-[#9c988f]">Throughput</dt>
                  <dd className="mt-0.5 font-mono tabular-nums text-white">{agent.throughput}</dd>
                </div>
                <div>
                  <dt className="text-[#9c988f]">Median Latency</dt>
                  <dd className="mt-0.5 font-mono tabular-nums text-[#f5b8d0]">
                    {agent.medianLatency}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#9c988f]">Concurrency</dt>
                  <dd className="mt-0.5 font-mono tabular-nums text-white">
                    {agent.concurrentNodes}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#9c988f]">Footprint</dt>
                  <dd className="mt-0.5 font-mono tabular-nums text-white">
                    {agent.memoryFootprint}
                  </dd>
                </div>
              </dl>

              <ul className="mt-4 space-y-2 text-xs text-[#d2cdc6]">
                {agent.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2">
                    <span className="text-[#f5b8d0]" aria-hidden="true">
                      ·
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-base tabular-nums text-[#f5b8d0]">
                  {formatMonthlyPrice(price)}
                </p>
                <p className="text-xs text-[#9c988f]">
                  {billingCycle === 'annual' ? 'Billed annually (15% off)' : 'Billed monthly'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDeployAgent(agent.id)}
                className="px-5 py-2.5 rounded-full text-sm font-medium bg-[#f4f2ef] text-[#0a0a0c] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Deploy {agent.name}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DeployClusterModalProps {
  open: boolean;
  initialAgentId: string;
  initialRegion: string;
  billingCycle: BillingCycle;
  onClose: () => void;
  onClusterDeployed: (cluster: ClusterNode) => void;
}

export function DeployClusterModal({
  open,
  initialAgentId,
  initialRegion,
  billingCycle,
  onClose,
  onClusterDeployed,
}: DeployClusterModalProps) {
  const [workspaceName, setWorkspaceName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [agentId, setAgentId] = useState(initialAgentId);
  const [region, setRegion] = useState(initialRegion);
  const [errors, setErrors] = useState<Partial<Record<keyof DeploymentFormInput, string>>>({});
  const [deployedName, setDeployedName] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setAgentId(initialAgentId || AGENTS[0].id);
      setRegion(initialRegion || DEPLOYMENT_REGIONS[0]);
      setErrors({});
      setDeployedName(null);
    }
  }, [open, initialAgentId, initialRegion]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedAgent = AGENTS.find((a) => a.id === agentId) ?? AGENTS[0];
  const price = calculateAgentPrice(selectedAgent.monthlyPrice, billingCycle);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateDeploymentForm({
      workspaceName,
      workEmail,
      agentId,
      region,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const cleanName = workspaceName.trim();
    const newCluster: ClusterNode = {
      id: `custom-${Date.now()}`,
      category: selectedAgent.architectureRole,
      titleLineOne: cleanName,
      titleLineTwo: 'Provisioned',
      region,
      metricLabel: selectedAgent.medianLatency,
      latencyMs: Number.parseFloat(selectedAgent.medianLatency) || 8,
      uptimePct: '99.99%',
      activeAgents: selectedAgent.id === 'logic-synthesizer' ? 42 : 16,
      throughputLabel: selectedAgent.throughput,
      isUserDeployed: true,
    };

    onClusterDeployed(newCluster);
    setDeployedName(cleanName);
    setWorkspaceName('');
    setWorkEmail('');
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="deploy-modal-title"
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-white/12 bg-[#111116] text-[#f4f2ef] p-6 sm:p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5b8d0]">
              Cluster Provisioning
            </p>
            <h3
              id="deploy-modal-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-white"
            >
              Deploy Autonomous Cluster
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close deployment modal"
            className="p-2 rounded-full text-[#9c988f] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {deployedName ? (
          <div className="mt-6 rounded-xl border border-[#f5b8d0]/35 bg-[#17171f] p-5">
            <div className="flex items-center gap-2.5 text-[#f5b8d0]">
              <Check className="w-5 h-5" aria-hidden="true" />
              <span className="font-display font-semibold text-base text-white">
                {deployedName} is now live
              </span>
            </div>
            <p className="mt-2 text-sm text-[#c4c0b9] leading-relaxed">
              Your {selectedAgent.name} cluster has been provisioned in {region} and added to the
              Active Neural Clusters board.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#noema-board"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-medium bg-[#f4f2ef] text-[#0a0a0c] hover:bg-white transition-colors"
              >
                View on Cluster Board
              </a>
              <button
                type="button"
                onClick={() => setDeployedName(null)}
                className="px-4 py-2 rounded-full text-xs font-medium border border-white/15 text-[#d2cdc6] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
              >
                Deploy Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="workspace-name" className="block text-xs font-medium text-[#d2cdc6] mb-1.5">
                Cluster / Workspace Name
              </label>
              <input
                id="workspace-name"
                type="text"
                value={workspaceName}
                onChange={(e) => {
                  setWorkspaceName(e.target.value);
                  if (errors.workspaceName) setErrors((prev) => ({ ...prev, workspaceName: undefined }));
                }}
                placeholder="e.g. Atlas Core"
                className="w-full rounded-xl border border-white/12 bg-[#0a0a0e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#f5b8d0]"
              />
              {errors.workspaceName && (
                <p role="alert" className="mt-1.5 text-xs text-[#fb7185]">
                  {errors.workspaceName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="work-email" className="block text-xs font-medium text-[#d2cdc6] mb-1.5">
                Work Email
              </label>
              <input
                id="work-email"
                type="email"
                value={workEmail}
                onChange={(e) => {
                  setWorkEmail(e.target.value);
                  if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }));
                }}
                placeholder="ops@company.com"
                className="w-full rounded-xl border border-white/12 bg-[#0a0a0e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#f5b8d0]"
              />
              {errors.workEmail && (
                <p role="alert" className="mt-1.5 text-xs text-[#fb7185]">
                  {errors.workEmail}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="agent-select" className="block text-xs font-medium text-[#d2cdc6] mb-1.5">
                  Autonomous Agent
                </label>
                <select
                  id="agent-select"
                  value={agentId}
                  onChange={(e) => setAgentId(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-[#0a0a0e] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#f5b8d0]"
                >
                  {AGENTS.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="region-select" className="block text-xs font-medium text-[#d2cdc6] mb-1.5">
                  Deployment Region
                </label>
                <select
                  id="region-select"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-[#0a0a0e] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#f5b8d0]"
                >
                  {DEPLOYMENT_REGIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0b0b0f] px-4 py-3 flex items-center justify-between text-xs">
              <span className="text-[#b8b4ae]">
                Estimated plan ({billingCycle === 'annual' ? 'Annual · 15% off' : 'Monthly'})
              </span>
              <span className="font-mono tabular-nums text-[#f5b8d0]">
                {formatMonthlyPrice(price)}
              </span>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full text-xs font-medium text-[#b8b4ae] hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full text-sm font-medium bg-[#f4f2ef] text-[#0a0a0c] hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Provision Cluster
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface MetricsModalProps {
  open: boolean;
  onClose: () => void;
}

export function MetricsModal({ open, onClose }: MetricsModalProps) {
  const [regionFilter, setRegionFilter] = useState<string>('All');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const regions = ['All', 'US-East', 'EU-Central', 'US-West', 'Global'];
  const rows =
    regionFilter === 'All'
      ? PIPELINE_METRICS
      : PIPELINE_METRICS.filter((row) => row.region === regionFilter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="metrics-modal-title"
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl rounded-2xl border border-white/12 bg-[#111116] text-[#f4f2ef] p-6 sm:p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5b8d0]">
              Pipeline Telemetry
            </p>
            <h3
              id="metrics-modal-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-white"
            >
              Synthesis & Edge Metrics
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pipeline metrics"
            className="p-2 rounded-full text-[#9c988f] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          role="group"
          aria-label="Filter metrics by region"
          className="mt-5 flex flex-wrap items-center gap-1.5"
        >
          {regions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setRegionFilter(region)}
              aria-pressed={regionFilter === region}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                regionFilter === region
                  ? 'bg-[#f4f2ef] text-[#0a0a0c]'
                  : 'bg-white/[0.05] text-[#b8b4ae] hover:text-white'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="mt-5 overflow-x-auto border border-white/[0.08] rounded-xl">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.03] text-[#9c988f] font-mono text-xs">
              <tr>
                <th className="py-3 px-4 font-medium">Stage</th>
                <th className="py-3 px-4 font-medium">Region</th>
                <th className="py-3 px-4 font-medium">Throughput</th>
                <th className="py-3 px-4 font-medium">P50</th>
                <th className="py-3 px-4 font-medium">P99</th>
                <th className="py-3 px-4 font-medium">Success</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] font-mono text-xs tabular-nums">
              {rows.map((row) => (
                <tr key={`${row.stage}-${row.region}`} className="hover:bg-white/[0.02]">
                  <td className="py-3 px-4 font-sans text-[#f4f2ef] font-medium">{row.stage}</td>
                  <td className="py-3 px-4 text-[#b8b4ae]">{row.region}</td>
                  <td className="py-3 px-4 text-white">{row.throughput}</td>
                  <td className="py-3 px-4 text-[#f5b8d0]">{row.p50Latency}</td>
                  <td className="py-3 px-4 text-[#d2cdc6]">{row.p99Latency}</td>
                  <td className="py-3 px-4 text-white">{row.successRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full text-xs font-medium bg-[#f4f2ef] text-[#0a0a0c] hover:bg-white transition-colors cursor-pointer"
          >
            Close Metrics
          </button>
        </div>
      </div>
    </div>
  );
}

export type ReferenceSheetTab = 'documentation' | 'changelog' | null;

interface ReferenceModalProps {
  activeTab: ReferenceSheetTab;
  onClose: () => void;
}

export function ReferenceModal({ activeTab, onClose }: ReferenceModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reference-modal-title"
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-2xl border border-white/12 bg-[#111116] text-[#f4f2ef] p-6 sm:p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5b8d0]">
              Nexus AI Reference
            </p>
            <h3
              id="reference-modal-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-white"
            >
              {activeTab === 'documentation' ? 'Architecture Documentation' : 'Release Changelog'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reference sheet"
            className="p-2 rounded-full text-[#9c988f] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {activeTab === 'documentation' ? (
          <div className="mt-5 space-y-4 text-sm text-[#c4c0b9] leading-relaxed">
            <p>
              Nexus AI coordinates three specialized autonomous tiers — Ingestion, Orchestration,
              and Multi-Model Synthesis — behind a single deterministic routing mesh.
            </p>
            <div className="rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4 space-y-2 text-xs">
              <p className="font-mono text-[#f5b8d0]">01. Sovereign Edge Execution</p>
              <p>
                Run clusters inside managed US-East, EU-Central, US-West, or private AWS/GCP/Azure
                VPCs with zero cross-region payload egress.
              </p>
              <p className="font-mono text-[#f5b8d0] pt-2">02. Forty-Two Agent Consensus</p>
              <p>
                Logic Synthesizer executes parallel verification lanes so downstream API mutations
                are signed against deterministic policy contracts.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-sm text-[#c4c0b9]">
            <div className="border-b border-white/[0.08] pb-3">
              <p className="font-mono text-xs text-[#f5b8d0]">Edition 07 · November 2026</p>
              <p className="mt-1 text-white font-medium">
                Forty-two simultaneous model synthesis & sub-5ms edge extraction
              </p>
              <p className="mt-1 text-xs text-[#9c988f]">
                Reduced median dispatch jitter by 38% across EU-Central and US-East nodes.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#9c988f]">Edition 06 · August 2026</p>
              <p className="mt-1 text-white font-medium">
                Zero-Trust Firewall edge mesh for sovereign VPC deployments
              </p>
              <p className="mt-1 text-xs text-[#9c988f]">
                Added Helm and Terraform blueprints for AWS, GCP, and Azure private subnets.
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full text-xs font-medium bg-[#f4f2ef] text-[#0a0a0c] hover:bg-white transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
