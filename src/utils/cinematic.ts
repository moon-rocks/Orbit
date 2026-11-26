export interface CinematicBeat {
  id: number;
  eyebrow?: string;
  title: string;
  titleLineTwo?: string;
  subtitle?: string;
  start: number;
  end: number;
  uppercaseTitle?: boolean;
}

export const CINEMATIC_DURATION_SECONDS = 12.75;

export const CINEMATIC_BEATS: readonly CinematicBeat[] = [
  {
    id: 0,
    eyebrow: 'Edition 07',
    title: 'Quiet Nodes,',
    titleLineTwo: 'Waiting Data',
    start: 0.0,
    end: 0.12,
  },
  {
    id: 1,
    title: 'The First Boot',
    subtitle: 'Algorithms unfold as raw data moves through the neural network.',
    start: 0.13,
    end: 0.25,
  },
  {
    id: 2,
    eyebrow: 'The Initialization',
    title: 'Connected Swarms',
    start: 0.26,
    end: 0.37,
  },
  {
    id: 3,
    title: 'A Full Cluster',
    subtitle: 'Forty-two autonomous agents, architected to scale from every angle.',
    start: 0.38,
    end: 0.51,
  },
  {
    id: 4,
    eyebrow: 'Data Lift',
    title: 'Carried by Cloud',
    start: 0.52,
    end: 0.66,
  },
  {
    id: 5,
    title: 'Into the Stream',
    start: 0.67,
    end: 0.81,
  },
  {
    id: 6,
    eyebrow: 'Deployed Live',
    title: 'Nexus AI',
    subtitle: 'System active — explore the agents below.',
    start: 0.82,
    end: 1.0,
    uppercaseTitle: true,
  },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

/**
 * Computes deterministic beat opacity for a normalized scroll progress [0..1].
 * Beat 0 starts at full opacity at progress = 0 so initial paint is immediately legible,
 * and the final beat holds full opacity through progress = 1.
 */
export function computeBeatOpacity(
  progress: number,
  start: number,
  end: number,
  isFirst = false,
  isLast = false,
): number {
  const p = clamp01(progress);
  const span = Math.max(0.001, end - start);
  const fade = span * 0.28;

  if (isFirst && p <= start + fade) {
    return 1;
  }
  if (isLast && p >= end - fade) {
    return 1;
  }

  if (p < start || p > end) return 0;
  if (p < start + fade) return clamp01((p - start) / fade);
  if (p > end - fade) return clamp01((end - p) / fade);
  return 1;
}

export function getActiveBeatIndex(progress: number): number {
  const p = clamp01(progress);
  for (let i = 0; i < CINEMATIC_BEATS.length; i += 1) {
    const beat = CINEMATIC_BEATS[i];
    if (p >= beat.start && p <= beat.end) {
      return i;
    }
  }
  // If between beat windows, pick nearest beat midpoint
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < CINEMATIC_BEATS.length; i += 1) {
    const mid = (CINEMATIC_BEATS[i].start + CINEMATIC_BEATS[i].end) / 2;
    const dist = Math.abs(p - mid);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

export interface CinematicFrameState {
  progress: number;
  scale: number;
  rollDeg: number;
  translateY: number;
  bgScale: number;
  bgTranslateY: number;
  midTranslateY: number;
  petalDensity: number;
  windAmt: number;
  gradeOpacity: number;
  letterboxScaleY: number;
  elapsedSeconds: number;
  activeBeatIndex: number;
}

export function computeCinematicFrame(rawProgress: number): CinematicFrameState {
  const p = clamp01(rawProgress);
  const scale = 1 + p * 0.48 - Math.max(0, p - 0.5) * 0.32;
  const rollDeg = p * 3.6 - Math.max(0, p - 0.65) * 2.8;
  const translateY = p * -36;
  const bgScale = 1.08 + p * 0.14;
  const bgTranslateY = p * -52;
  const midTranslateY = p * 26;
  const petalDensity = p < 0.45 ? 0.18 + p * 0.45 : Math.min(1, 0.38 + (p - 0.42) * 1.45);
  const windAmt = Math.max(0, p - 0.58) * 1.4;
  const gradeOpacity = 0.42 + Math.sin(p * Math.PI) * 0.48;

  let letterboxScaleY = 0;
  if (p <= 0 || p >= 1) {
    letterboxScaleY = 0;
  } else if (p < 0.06) {
    letterboxScaleY = p / 0.06;
  } else if (p > 0.92) {
    letterboxScaleY = Math.max(0, 1 - (p - 0.92) / 0.08);
  } else {
    letterboxScaleY = 1;
  }

  return {
    progress: p,
    scale,
    rollDeg,
    translateY,
    bgScale,
    bgTranslateY,
    midTranslateY,
    petalDensity,
    windAmt,
    gradeOpacity,
    letterboxScaleY: clamp01(letterboxScaleY),
    elapsedSeconds: p * CINEMATIC_DURATION_SECONDS,
    activeBeatIndex: getActiveBeatIndex(p),
  };
}

export type BillingCycle = 'monthly' | 'annual';

export function calculateAgentPrice(monthlyPrice: number, cycle: BillingCycle): number {
  if (cycle === 'annual') {
    return Math.round(monthlyPrice * 0.85);
  }
  return monthlyPrice;
}

export function formatMonthlyPrice(price: number): string {
  return `$${price.toLocaleString('en-US')}/mo`;
}

export interface DeploymentFormInput {
  workspaceName: string;
  workEmail: string;
  agentId: string;
  region: string;
}

export interface DeploymentValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof DeploymentFormInput, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateDeploymentForm(input: DeploymentFormInput): DeploymentValidationResult {
  const errors: Partial<Record<keyof DeploymentFormInput, string>> = {};
  const trimmedName = input.workspaceName.trim();
  const trimmedEmail = input.workEmail.trim();

  if (trimmedName.length < 2) {
    errors.workspaceName = 'Enter a cluster or workspace name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.workEmail = 'Enter a valid work email address.';
  }
  if (!input.agentId.trim()) {
    errors.agentId = 'Select an autonomous agent to deploy.';
  }
  if (!input.region.trim()) {
    errors.region = 'Select a deployment region.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
