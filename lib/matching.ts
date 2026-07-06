import { AiThreat, KevEntry, Profile, Severity, StackItem, Warning } from "./types";
import { getStackItem } from "./stack-catalog";
import { interpretAiThreat, interpretKev } from "./interpret";

function daysSince(dateStr: string, now = new Date()): number {
  const d = new Date(dateStr + "T00:00:00Z");
  return Math.max(0, (now.getTime() - d.getTime()) / 86400000);
}

function recencyBoost(dateStr: string): number {
  const days = daysSince(dateStr);
  if (days <= 7) return 20;
  if (days <= 30) return 12;
  if (days <= 90) return 6;
  return 0;
}

export function toSeverity(score: number): Severity {
  if (score >= 85) return "critical";
  if (score >= 70) return "high";
  if (score >= 55) return "medium";
  return "low";
}

function profileItems(profile: Profile): StackItem[] {
  return profile.stack
    .map(getStackItem)
    .filter((s): s is StackItem => Boolean(s));
}

/** Which of the user's stack items does this KEV entry hit? */
function matchKevEntry(entry: KevEntry, items: StackItem[]): StackItem[] {
  const haystack = `${entry.vendorProject} ${entry.product} ${entry.vulnerabilityName}`.toLowerCase();
  return items.filter(
    (item) =>
      item.category !== "ai" &&
      item.matchTerms.some((t) => haystack.includes(t))
  );
}

export function buildKevWarnings(entries: KevEntry[], profile: Profile): Warning[] {
  const items = profileItems(profile);
  const warnings: Warning[] = [];

  for (const entry of entries) {
    const matched = matchKevEntry(entry, items);
    if (matched.length === 0) continue;

    const ransomware = entry.knownRansomwareCampaignUse === "Known";
    let score = 55; // in KEV = confirmed exploited in the wild
    score += recencyBoost(entry.dateAdded);
    if (ransomware) score += 15;
    if (matched.length > 1) score += 5;
    // Due date already passed and still matching = overdue urgency
    if (entry.dueDate && daysSince(entry.dueDate) === 0) score += 5;
    score = Math.min(100, score);

    warnings.push({
      id: entry.cveID,
      source: "CISA KEV",
      title: `${entry.cveID} — ${entry.vulnerabilityName}`,
      score,
      severity: toSeverity(score),
      matchedStack: matched.map((m) => m.label),
      date: entry.dateAdded,
      dueDate: entry.dueDate,
      ransomware,
      interpretation: interpretKev(entry, matched, ransomware),
      reference: `https://nvd.nist.gov/vuln/detail/${entry.cveID}`,
    });
  }
  return warnings;
}

export function buildAiWarnings(threats: AiThreat[], profile: Profile): Warning[] {
  const items = profileItems(profile).filter((i) => i.category === "ai");
  const warnings: Warning[] = [];

  for (const threat of threats) {
    const matched = items.filter((item) =>
      item.matchTerms.some((t) => threat.affects.includes(t))
    );
    if (matched.length === 0) continue;

    let score = threat.severityBase;
    score += recencyBoost(threat.datePublished) / 2;
    if (matched.length > 1) score += 3;
    score = Math.min(100, Math.round(score));

    warnings.push({
      id: threat.id,
      source: "AI Threat Feed",
      title: threat.title,
      score,
      severity: toSeverity(score),
      matchedStack: matched.map((m) => m.label),
      date: threat.datePublished,
      ransomware: false,
      category: threat.category,
      interpretation: interpretAiThreat(threat, matched),
    });
  }
  return warnings;
}

export function buildWarnings(
  kev: KevEntry[],
  ai: AiThreat[],
  profile: Profile
): Warning[] {
  return [...buildKevWarnings(kev, profile), ...buildAiWarnings(ai, profile)].sort(
    (a, b) => b.score - a.score || b.date.localeCompare(a.date)
  );
}
