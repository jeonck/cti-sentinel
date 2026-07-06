import { NextResponse } from "next/server";
import fallback from "@/data/kev-fallback.json";
import { KevEntry } from "@/lib/types";

const KEV_URL =
  "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";

// Keep the payload small: most recent N entries are what matter for warnings.
const MAX_ENTRIES = 500;

export const revalidate = 3600;

export async function GET() {
  try {
    const res = await fetch(KEV_URL, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`KEV feed responded ${res.status}`);
    const data = await res.json();
    const vulns: KevEntry[] = (data.vulnerabilities ?? [])
      .sort((a: KevEntry, b: KevEntry) => b.dateAdded.localeCompare(a.dateAdded))
      .slice(0, MAX_ENTRIES);
    return NextResponse.json({
      source: "live",
      dateReleased: data.dateReleased ?? null,
      count: vulns.length,
      vulnerabilities: vulns,
    });
  } catch {
    return NextResponse.json({
      source: "fallback",
      dateReleased: fallback.dateReleased,
      count: fallback.vulnerabilities.length,
      vulnerabilities: fallback.vulnerabilities,
    });
  }
}
