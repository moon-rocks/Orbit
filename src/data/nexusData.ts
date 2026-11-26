import heroSculptureImg from '../assets/images/hero_neural_sculpture_1795710329391.jpg';
import dataHarvesterImg from '../assets/images/agent_data_harvester_1795710329997.jpg';
import neuralOrchestratorImg from '../assets/images/agent_neural_orchestrator_1795710331925.jpg';
import logicSynthesizerImg from '../assets/images/agent_logic_synthesizer_1795710332668.jpg';
import craftArchitectureImg from '../assets/images/craft_architecture_bg_1795710333904.jpg';

export const ASSETS = {
  heroSculpture: heroSculptureImg,
  craftArchitecture: craftArchitectureImg,
} as const;

export interface AgentProfile {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  image: string;
  imageAlt: string;
  architectureRole: string;
  throughput: string;
  medianLatency: string;
  concurrentNodes: string;
  memoryFootprint: string;
  description: string;
  capabilities: string[];
}

export const AGENTS: readonly AgentProfile[] = [
  {
    id: 'data-harvester',
    name: 'Data Harvester',
    tagline: 'High-frequency extraction for real-time insights.',
    monthlyPrice: 780,
    image: dataHarvesterImg,
    imageAlt: 'Faceted obsidian glass and rose-quartz prism sculpture representing Data Harvester',
    architectureRole: 'Ingestion Layer',
    throughput: '1.8M events / sec',
    medianLatency: '4.2 ms',
    concurrentNodes: '16 edge collectors',
    memoryFootprint: '12 GB unified VRAM',
    description:
      'Continuously ingests structured telemetry, unstructured streams, and webhook bursts with zero-copy schema normalization and automatic backpressure damping.',
    capabilities: [
      'Sub-5ms streaming schema validation and deduplication',
      'Adaptive backpressure across Kafka, Kinesis, and HTTP/3 endpoints',
      'End-to-end encrypted payloads with deterministic replay logs',
    ],
  },
  {
    id: 'neural-orchestrator',
    name: 'Neural Orchestrator',
    tagline: 'Dynamic load balancing that shifts with any traffic.',
    monthlyPrice: 940,
    image: neuralOrchestratorImg,
    imageAlt: 'Brushed titanium gyroscopic rings suspending a frosted rose-quartz core representing Neural Orchestrator',
    architectureRole: 'Routing & Dispatch',
    throughput: '640K dispatches / sec',
    medianLatency: '8.6 ms',
    concurrentNodes: '28 adaptive routers',
    memoryFootprint: '24 GB unified VRAM',
    description:
      'Balances multi-region agent workloads in real time by scoring token complexity, region saturation, and tail-latency SLAs on every inference frame.',
    capabilities: [
      'Automatic failover across US-East, EU-Central, and US-West edge zones',
      'Cost-aware routing between lightweight classifiers and deep reasoning clusters',
      'Live circuit breaking with zero dropped in-flight tasks',
    ],
  },
  {
    id: 'logic-synthesizer',
    name: 'Logic Synthesizer',
    tagline: 'Statement deployment, forty-two simultaneous models.',
    monthlyPrice: 1260,
    image: logicSynthesizerImg,
    imageAlt: 'Forty-two layered obsidian glass monolith illuminated in soft blush rose representing Logic Synthesizer',
    architectureRole: 'Multi-Model Reasoning',
    throughput: '92K syntheses / min',
    medianLatency: '14.8 ms',
    concurrentNodes: '42 synchronized models',
    memoryFootprint: '64 GB unified VRAM',
    description:
      'Coordinates forty-two specialized reasoning agents in parallel consensus graphs, verifying deterministic invariants before committing operational actions.',
    capabilities: [
      'Forty-two concurrent model lanes with cross-verification voting',
      'Deterministic policy guardrails before executing downstream tool calls',
      'Full audit lineage for every decision node in your production stack',
    ],
  },
];

export interface ClusterNode {
  id: string;
  category: string;
  titleLineOne: string;
  titleLineTwo: string;
  region: string;
  metricLabel: string;
  latencyMs: number;
  uptimePct: string;
  activeAgents: number;
  throughputLabel: string;
  accentCard?: boolean;
  isUserDeployed?: boolean;
}

export const INITIAL_CLUSTERS: readonly ClusterNode[] = [
  {
    id: 'cluster-alpha',
    category: 'Deployment',
    titleLineOne: 'Cluster Alpha:',
    titleLineTwo: 'Online',
    region: 'US-East',
    metricLabel: '99.9% Uptime',
    latencyMs: 9,
    uptimePct: '99.98%',
    activeAgents: 42,
    throughputLabel: '1.42M req/min',
  },
  {
    id: 'neural-node',
    category: 'Processing',
    titleLineOne: 'Neural Node',
    titleLineTwo: 'Active',
    region: 'EU-Central',
    metricLabel: '12ms Ping',
    latencyMs: 12,
    uptimePct: '99.95%',
    activeAgents: 28,
    throughputLabel: '890K req/min',
  },
  {
    id: 'deep-learning',
    category: 'Training',
    titleLineOne: 'Deep Learning',
    titleLineTwo: 'Epoch 42',
    region: 'Global',
    metricLabel: 'Continuous',
    latencyMs: 15,
    uptimePct: '99.99%',
    activeAgents: 64,
    throughputLabel: '3.10M tokens/sec',
  },
  {
    id: 'zero-trust',
    category: 'Security',
    titleLineOne: 'Zero-Trust',
    titleLineTwo: 'Firewall',
    region: 'US-West',
    metricLabel: 'Protected',
    latencyMs: 3,
    uptimePct: '100.0%',
    activeAgents: 18,
    throughputLabel: '4.80M checks/min',
    accentCard: true,
  },
];

export const DEPLOYMENT_REGIONS = ['US-East', 'EU-Central', 'US-West', 'AP-Northeast'] as const;

export interface IntegrationStack {
  id: 'api' | 'cloud';
  title: string;
  summary: string;
  language: string;
  snippetLabel: string;
  snippet: string;
  highlights: string[];
}

export const INTEGRATION_STACKS: readonly IntegrationStack[] = [
  {
    id: 'api',
    title: 'Enterprise API',
    summary:
      'Connect your infrastructure directly to our neural clusters with a single API key. Highly scalable, sub-millisecond latency.',
    language: 'TypeScript SDK',
    snippetLabel: 'Initialize & dispatch a 42-agent synthesis cluster',
    snippet: `import { NexusClient } from "@nexus-ai/sdk";

const nexus = new NexusClient({ region: "us-east" });

const run = await nexus.clusters.dispatch({
  agent: "logic-synthesizer",
  concurrency: 42,
  stream: true,
  guardrails: { zeroTrust: true },
});

console.log(run.clusterId, run.p99LatencyMs);`,
    highlights: [
      'Typed SDKs for TypeScript, Python, and Go',
      'Streaming Server-Sent Events & gRPC bidirectional transport',
      'Scoped service keys with per-cluster rate ceilings',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Native',
    summary:
      'Deploy edge nodes directly inside your AWS, GCP, or Azure environments. Keep your data localized and compliant.',
    language: 'Cluster Manifest',
    snippetLabel: 'Deploy sovereign edge nodes in your VPC',
    snippet: `apiVersion: nexus.ai/v1
kind: AutonomousCluster
metadata:
  name: sovereign-eu-edge
  region: eu-central-1
spec:
  provider: gcp-vpc # aws-vpc | azure-vnet
  agents:
    - id: data-harvester
      replicas: 16
    - id: neural-orchestrator
      replicas: 28
  residency: strict-local`,
    highlights: [
      'Zero data egress outside your private VPC boundary',
      'SOC 2 Type II, ISO 27001, and GDPR-ready edge images',
      'Terraform module and Helm chart included',
    ],
  },
];

export interface PipelineMetricRow {
  stage: string;
  region: string;
  throughput: string;
  p50Latency: string;
  p99Latency: string;
  successRate: string;
}

export const PIPELINE_METRICS: readonly PipelineMetricRow[] = [
  {
    stage: '01. Ingestion (Collected)',
    region: 'US-East',
    throughput: '1,840,200 ev/s',
    p50Latency: '3.1 ms',
    p99Latency: '6.8 ms',
    successRate: '99.99%',
  },
  {
    stage: '01. Ingestion (Collected)',
    region: 'EU-Central',
    throughput: '1,210,450 ev/s',
    p50Latency: '4.4 ms',
    p99Latency: '9.2 ms',
    successRate: '99.98%',
  },
  {
    stage: '02. Synthesis (Processed)',
    region: 'US-East',
    throughput: '642,800 ops/s',
    p50Latency: '7.9 ms',
    p99Latency: '14.1 ms',
    successRate: '99.97%',
  },
  {
    stage: '02. Synthesis (Processed)',
    region: 'EU-Central',
    throughput: '518,300 ops/s',
    p50Latency: '9.6 ms',
    p99Latency: '16.8 ms',
    successRate: '99.96%',
  },
  {
    stage: '03. Output (Deployed)',
    region: 'US-West',
    throughput: '488,900 commits/s',
    p50Latency: '5.2 ms',
    p99Latency: '11.4 ms',
    successRate: '99.99%',
  },
  {
    stage: '03. Output (Deployed)',
    region: 'Global',
    throughput: '3,120,000 tok/s',
    p50Latency: '8.4 ms',
    p99Latency: '15.2 ms',
    successRate: '99.98%',
  },
];
