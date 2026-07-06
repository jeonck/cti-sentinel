export type StackCategory =
  | "os"
  | "network"
  | "server"
  | "cloud"
  | "app"
  | "ai";

export interface StackItem {
  id: string;
  label: string;
  category: StackCategory;
  /** lowercase substrings matched against KEV vendor/product, or AI-feed `affects` keys */
  matchTerms: string[];
}

export interface Profile {
  orgName: string;
  stack: string[]; // StackItem ids
  createdAt: string;
}

export interface KevEntry {
  cveID: string;
  vendorProject: string;
  product: string;
  vulnerabilityName: string;
  dateAdded: string;
  shortDescription: string;
  requiredAction: string;
  dueDate: string;
  knownRansomwareCampaignUse: string;
}

export type AiThreatCategory =
  | "prompt-injection"
  | "malicious-mcp"
  | "agent-tool-abuse"
  | "llm-credential-theft"
  | "data-poisoning"
  | "autonomous-exploitation"
  | "ai-supply-chain";

export interface AiThreat {
  id: string;
  title: string;
  category: AiThreatCategory;
  affects: string[]; // match keys against StackItem.matchTerms for category "ai"
  severityBase: number; // 0-100
  datePublished: string;
  summary: string;
  action: string;
  source: string;
}

export type Severity = "critical" | "high" | "medium" | "low";

export interface Warning {
  id: string;
  source: "CISA KEV" | "AI Threat Feed";
  title: string;
  score: number;
  severity: Severity;
  matchedStack: string[]; // labels of matched stack items
  date: string;
  dueDate?: string;
  ransomware: boolean;
  category?: AiThreatCategory;
  interpretation: {
    what: string;
    whyYou: string;
    doNow: string;
  };
  reference?: string;
}
