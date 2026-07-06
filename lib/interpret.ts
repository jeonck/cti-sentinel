import { AiThreat, AiThreatCategory, KevEntry, StackItem } from "./types";

/**
 * Rule-based "analyst layer": turns a raw advisory into a plain-language
 * three-part interpretation scoped to the user's own stack.
 */

const AI_CATEGORY_CONTEXT: Record<AiThreatCategory, string> = {
  "prompt-injection":
    "Prompt injection turns content your AI reads into commands it obeys — no malware or exploit needed, just text.",
  "malicious-mcp":
    "Tool integrations run with your agent's permissions; a malicious one is equivalent to installing an untrusted binary.",
  "agent-tool-abuse":
    "Legitimate agent capabilities (browsing, HTTP, file access) become the attack surface once an attacker steers the prompt.",
  "llm-credential-theft":
    "AI service credentials are money: stolen keys are resold and abused within minutes of exposure.",
  "data-poisoning":
    "What your model learns from is part of your supply chain — poisoned data yields backdoored behavior that testing rarely catches.",
  "autonomous-exploitation":
    "AI-driven attackers compress disclosure-to-exploitation from weeks to hours, so patch SLAs built for human-speed attacks are obsolete.",
  "ai-supply-chain":
    "AI development tools sit inside your trust boundary; compromising them poisons everything they touch downstream.",
};

export function interpretKev(
  entry: KevEntry,
  matched: StackItem[],
  ransomware: boolean
) {
  const stackList = matched.map((m) => m.label).join(", ");
  const overdue =
    entry.dueDate && new Date(entry.dueDate) < new Date()
      ? " The federal remediation due date has already passed — treat this as overdue."
      : "";

  return {
    what: entry.shortDescription,
    whyYou:
      `Your profile includes ${stackList}, which this vulnerability directly affects. ` +
      `It is in CISA's Known Exploited Vulnerabilities catalog, meaning exploitation in the wild is confirmed — not theoretical.` +
      (ransomware
        ? " It is also linked to active ransomware campaigns, raising the impact of a successful breach."
        : ""),
    doNow:
      (entry.requiredAction || "Apply vendor updates immediately.") +
      ` Prioritize internet-facing instances first.${overdue}`,
  };
}

export function interpretAiThreat(threat: AiThreat, matched: StackItem[]) {
  const stackList = matched.map((m) => m.label).join(", ");
  return {
    what: threat.summary,
    whyYou:
      `Your AI stack includes ${stackList}, which this campaign targets. ` +
      AI_CATEGORY_CONTEXT[threat.category],
    doNow: threat.action,
  };
}

export const AI_CATEGORY_LABELS: Record<AiThreatCategory, string> = {
  "prompt-injection": "Prompt Injection",
  "malicious-mcp": "Malicious MCP",
  "agent-tool-abuse": "Agent Tool Abuse",
  "llm-credential-theft": "Credential Theft",
  "data-poisoning": "Data Poisoning",
  "autonomous-exploitation": "Autonomous Exploitation",
  "ai-supply-chain": "AI Supply Chain",
};
