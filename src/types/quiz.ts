export type ClusterId =
  | "fit"
  | "iai"
  | "fet"
  | "fema"
  | "fcte"
  | "sae"
  | "fepn"
  | "fat";

export interface InterestCluster {
  id: ClusterId;
  stampCode: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accentColor: string;
  badgeBg: string;
  riasecBasis: string;
}

export interface Major {
  code: string;
  admissionCode: string | null;
  name: string;
  programNote?: string;
  faculty: string;
  clusterId: ClusterId;
  secondaryClusterId?: ClusterId;
  summary: string;
  whatYouStudy: string[];
  highlights: string[];
  careerPaths: string[];
  officialUrl: string;
}

export interface QuizOption {
  id: string;
  label: string;
  detail: string;
  reasonSnippet: string;
  isUnsure?: boolean;
  clusterWeights: Partial<Record<ClusterId, number>>;
  majorWeights?: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  phase: "core" | "branch";
  branchCluster?: ClusterId | "general-explorer";
  prompt: string;
  subtitle: string;
  options: QuizOption[];
}

export type QuizAnswers = Record<string, string>;

export interface RecommendedMajor {
  major: Major;
  rank: 1 | 2 | 3;
  badge: string;
  reasons: string[];
}

export interface ClusterSummary {
  cluster: InterestCluster;
  normalizedScore: number;
  rawScore: number;
}

export interface QuizResult {
  confidenceLevel: "clear" | "moderate" | "low";
  isCloseTie: boolean;
  primaryStamp: InterestCluster;
  secondaryStamp: InterestCluster | null;
  clusterRankings: ClusterSummary[];
  recommendations: RecommendedMajor[];
  answeredCount: number;
  unsureCount: number;
  summaryNote: string;
}
