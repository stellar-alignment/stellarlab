export interface ResearchDirection {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  keyThemes: string[];
  coreQuestions: string[];
  methodologies: string[];
  distinctionNote?: string;
  iconName: string;
}

export interface EmpiricalDataPoint {
  n: number;
  accuracy: number;
  label: string;
  isObserved: boolean;
}

export interface ResearchProject {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  status: string;
  statusType: 'accepted' | 'in-progress' | 'completed' | 'preprint';
  presentationVenue?: string;
  overview: string;
  researchQuestion: string;
  methodology: string[];
  experimentalSetup: {
    benchmarks?: string[];
    models?: string[];
    evaluators?: string[];
    selectionBudgets?: string;
    hardware?: string;
    trainingData?: string;
    optimization?: string;
  };
  empiricalFindings?: {
    summary: string;
    highlightMetric?: string;
    dataPoints?: EmpiricalDataPoint[];
    caveats: string[];
  };
  specifications?: Record<string, string>;
  benchmarkScores?: {
    benchmark: string;
    score: number;
    description: string;
  }[];
  dimensions?: {
    name: string;
    description: string;
    focus: string;
  }[];
  limitations: string[];
  links: {
    paper?: string;
    poster?: string;
    code?: string;
    huggingFace?: string;
    demo?: string;
  };
}

export interface Publication {
  id: string;
  title: string;
  category: 'workshop' | 'preprint' | 'in_progress';
  categoryLabel: string;
  status: string;
  venue?: string;
  workshop?: string;
  year: number;
  abstract: string;
  authors?: string[] | string;
  doi?: string;
  bibtex?: string;
  links: {
    pdf?: string;
    poster?: string;
    code?: string;
    model?: string;
    bibtex?: string;
  };
  keywords: string[];
}

export interface ModelRelease {
  id: string;
  name: string;
  codename: string;
  tagline: string;
  backbone: string;
  status: string;
  isStandalone: boolean;
  overview: string;
  architectureDetails: {
    backbone: string;
    quantization: string;
    finetuning: string;
    hardware: string;
    preferencePairs: number;
    trainingObjective: string;
    dataPipeline?: string;
  };
  supervisionDimensions: {
    name: string;
    description: string;
    importance: string;
  }[];
  benchmarkResults: {
    name: string;
    score: number;
    evalType: string;
    context: string;
  }[];
  intendedApplications: string[];
  limitations: string[];
  access: {
    huggingFaceUrl?: string;
    modelType: string;
    checkpointType: string;
    license: string;
  };
  citationSnippet?: string;
}

export interface ResearchUpdate {
  id: string;
  date: string;
  category: 'Acceptance' | 'Model Development' | 'Research Note' | 'Announcement';
  title: string;
  summary: string;
  content: string;
  relatedProjectId?: string;
  links?: {
    label: string;
    url: string;
  }[];
}

export type SafetyCategory =
  | 'Alignment Failure'
  | 'Reward Hacking & Gaming'
  | 'Jailbreak & Injection'
  | 'Agentic Misbehavior'
  | 'Evaluation & Benchmarks'
  | 'Policy & Governance';

export type SourceTier =
  | 'Primary Paper'
  | 'Forum & Community'
  | 'Lab / Institute Disclosure'
  | 'Incident Database'
  | 'Technical Press';

export interface SafetyIssue {
  id: string;
  title: string;
  category: SafetyCategory;
  status: 'Active Research' | 'Open' | 'Mitigated';
  firstObserved: string;
  description: string;
  evalCheck: string;
}

export interface SafetyNewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  category: SafetyCategory;
  severity: 'High' | 'Medium' | 'Informational';
  sourceName: string;
  sourceUrl: string;
  sourceTier: SourceTier;
  relatedIssueId: string;
  isResearchNote?: boolean;
}

export type BreachCategory =
  | 'Autonomous Agent Misalignment / Containment Escape'
  | 'Adversarial Guardrail / Jailbreak Exploitation';

export type BreachType = 'autonomous_escape' | 'guardrail_bypass';
export type BreachSeverity = 'critical' | 'high' | 'medium';

export interface BreachSource {
  label: string;
  type: 'Government Review' | 'System Card / Lab Disclosure' | 'Technical Timeline';
  url: string;
}

export interface BreachRecord {
  id: string;
  city: string;
  country: string;
  coordinates: [number, number];
  originCoordinates?: [number, number];
  originLabel?: string;
  date: string;
  disclosedDate?: string;
  title: string;
  breachType: BreachType;
  severity: BreachSeverity;
  category: BreachCategory;
  targetInstitution: string;
  modelOrAgentType: string;
  securityImpact: string;
  alignmentFailureMechanism: string;
  sources: BreachSource[];
}



