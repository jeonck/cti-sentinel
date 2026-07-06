import { StackItem } from "./types";

export const STACK_CATALOG: StackItem[] = [
  // Operating systems
  { id: "windows", label: "Microsoft Windows", category: "os", matchTerms: ["windows", "microsoft"] },
  { id: "linux", label: "Linux", category: "os", matchTerms: ["linux", "kernel"] },
  { id: "macos", label: "Apple macOS", category: "os", matchTerms: ["apple", "macos"] },
  { id: "android", label: "Android", category: "os", matchTerms: ["android"] },
  { id: "ios", label: "Apple iOS", category: "os", matchTerms: ["ios", "iphone"] },

  // Network & security appliances
  { id: "cisco", label: "Cisco", category: "network", matchTerms: ["cisco"] },
  { id: "fortinet", label: "Fortinet", category: "network", matchTerms: ["fortinet", "fortios", "fortigate"] },
  { id: "paloalto", label: "Palo Alto Networks", category: "network", matchTerms: ["palo alto", "pan-os"] },
  { id: "ivanti", label: "Ivanti", category: "network", matchTerms: ["ivanti", "pulse secure"] },
  { id: "citrix", label: "Citrix", category: "network", matchTerms: ["citrix", "netscaler"] },
  { id: "f5", label: "F5 BIG-IP", category: "network", matchTerms: ["f5", "big-ip"] },
  { id: "sonicwall", label: "SonicWall", category: "network", matchTerms: ["sonicwall"] },
  { id: "checkpoint", label: "Check Point", category: "network", matchTerms: ["check point"] },

  // Servers & infrastructure
  { id: "vmware", label: "VMware", category: "server", matchTerms: ["vmware", "vcenter", "esxi"] },
  { id: "exchange", label: "Microsoft Exchange", category: "server", matchTerms: ["exchange"] },
  { id: "sharepoint", label: "Microsoft SharePoint", category: "server", matchTerms: ["sharepoint"] },
  { id: "apache", label: "Apache HTTP / Tomcat", category: "server", matchTerms: ["apache", "tomcat", "http server"] },
  { id: "nginx", label: "nginx", category: "server", matchTerms: ["nginx"] },
  { id: "oracle", label: "Oracle (DB / WebLogic)", category: "server", matchTerms: ["oracle", "weblogic"] },
  { id: "postgresql", label: "PostgreSQL", category: "server", matchTerms: ["postgresql", "postgres"] },
  { id: "mysql", label: "MySQL / MariaDB", category: "server", matchTerms: ["mysql", "mariadb"] },
  { id: "redis", label: "Redis", category: "server", matchTerms: ["redis"] },
  { id: "docker", label: "Docker / Kubernetes", category: "server", matchTerms: ["docker", "kubernetes"] },

  // Cloud & SaaS
  { id: "aws", label: "AWS", category: "cloud", matchTerms: ["amazon", "aws"] },
  { id: "azure", label: "Microsoft Azure", category: "cloud", matchTerms: ["azure"] },
  { id: "gcp", label: "Google Cloud", category: "cloud", matchTerms: ["google"] },
  { id: "atlassian", label: "Atlassian (Jira / Confluence)", category: "cloud", matchTerms: ["atlassian", "confluence", "jira"] },
  { id: "gitlab", label: "GitLab", category: "cloud", matchTerms: ["gitlab"] },
  { id: "github-ent", label: "GitHub Enterprise", category: "cloud", matchTerms: ["github"] },

  // Business applications
  { id: "office", label: "Microsoft Office / 365", category: "app", matchTerms: ["office", "outlook", "word", "excel"] },
  { id: "chrome", label: "Google Chrome", category: "app", matchTerms: ["chrome", "chromium"] },
  { id: "adobe", label: "Adobe (Acrobat / Reader)", category: "app", matchTerms: ["adobe", "acrobat"] },
  { id: "wordpress", label: "WordPress", category: "app", matchTerms: ["wordpress"] },
  { id: "sap", label: "SAP", category: "app", matchTerms: ["sap"] },
  { id: "zoom", label: "Zoom", category: "app", matchTerms: ["zoom"] },

  // AI stack — matched against the AI threat feed
  { id: "llm-api", label: "LLM APIs (OpenAI / Anthropic / etc.)", category: "ai", matchTerms: ["llm-api"] },
  { id: "ai-agents", label: "Autonomous AI agents", category: "ai", matchTerms: ["ai-agents"] },
  { id: "mcp", label: "MCP servers / tool plugins", category: "ai", matchTerms: ["mcp"] },
  { id: "rag", label: "RAG / vector databases", category: "ai", matchTerms: ["rag"] },
  { id: "ai-coding", label: "AI coding assistants", category: "ai", matchTerms: ["ai-coding"] },
  { id: "chatbot", label: "Customer-facing AI chatbot", category: "ai", matchTerms: ["chatbot"] },
];

export const CATEGORY_LABELS: Record<string, string> = {
  os: "Operating Systems",
  network: "Network & Security Appliances",
  server: "Servers & Infrastructure",
  cloud: "Cloud & SaaS",
  app: "Business Applications",
  ai: "AI Stack",
};

export function getStackItem(id: string): StackItem | undefined {
  return STACK_CATALOG.find((s) => s.id === id);
}
