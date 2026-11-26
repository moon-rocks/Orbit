import { useState } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { TopNav } from './components/TopNav';
import { CinematicStage } from './components/CinematicStage';
import { AgentsSection } from './components/AgentsSection';
import { CraftStrip } from './components/CraftStrip';
import { IntegrationSection } from './components/IntegrationSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ClusterBoardSection } from './components/ClusterBoardSection';
import { ScalePipelineSection } from './components/ScalePipelineSection';
import { Footer } from './components/Footer';
import {
  AgentDetailModal,
  DeployClusterModal,
  MetricsModal,
  ReferenceModal,
  type ReferenceSheetTab,
} from './components/Modals';
import {
  AGENTS,
  DEPLOYMENT_REGIONS,
  INITIAL_CLUSTERS,
  type AgentProfile,
  type ClusterNode,
} from './data/nexusData';
import type { BillingCycle } from './utils/cinematic';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [clusters, setClusters] = useState<ClusterNode[]>([...INITIAL_CLUSTERS]);
  const [selectedAgent, setSelectedAgent] = useState<AgentProfile | null>(null);
  const [deployOpen, setDeployOpen] = useState(false);
  const [deployAgentId, setDeployAgentId] = useState<string>(AGENTS[0].id);
  const [deployRegion, setDeployRegion] = useState<string>(DEPLOYMENT_REGIONS[0]);
  const [metricsOpen, setMetricsOpen] = useState(false);
  const [referenceTab, setReferenceTab] = useState<ReferenceSheetTab>(null);

  const openDeployModal = (agentId?: string, region?: string) => {
    if (agentId) setDeployAgentId(agentId);
    if (region && DEPLOYMENT_REGIONS.includes(region as (typeof DEPLOYMENT_REGIONS)[number])) {
      setDeployRegion(region);
    }
    setSelectedAgent(null);
    setDeployOpen(true);
  };

  const handleClusterDeployed = (newCluster: ClusterNode) => {
    setClusters((prev) => [...prev, newCluster]);
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-[#f4f2ef]">
      <ParticleBackground />
      <TopNav onOpenDeploy={() => openDeployModal()} />

      <main>
        <CinematicStage />
        <AgentsSection
          billingCycle={billingCycle}
          onBillingChange={setBillingCycle}
          onSelectAgent={(agent) => setSelectedAgent(agent)}
        />
        <CraftStrip />
        <IntegrationSection />
        <ManifestoSection />
        <ClusterBoardSection
          clusters={clusters}
          onDeployInRegion={(region) => openDeployModal(undefined, region)}
        />
        <ScalePipelineSection onOpenMetrics={() => setMetricsOpen(true)} />
      </main>

      <Footer
        onOpenDeploy={() => openDeployModal()}
        onOpenReference={(tab) => setReferenceTab(tab)}
      />

      <AgentDetailModal
        agent={selectedAgent}
        billingCycle={billingCycle}
        onClose={() => setSelectedAgent(null)}
        onDeployAgent={(agentId) => openDeployModal(agentId)}
      />

      <DeployClusterModal
        open={deployOpen}
        initialAgentId={deployAgentId}
        initialRegion={deployRegion}
        billingCycle={billingCycle}
        onClose={() => setDeployOpen(false)}
        onClusterDeployed={handleClusterDeployed}
      />

      <MetricsModal open={metricsOpen} onClose={() => setMetricsOpen(false)} />
      <ReferenceModal activeTab={referenceTab} onClose={() => setReferenceTab(null)} />
    </div>
  );
}
