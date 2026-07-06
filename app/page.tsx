"use client";

import { useEffect, useMemo, useState } from "react";
import aiThreatsRaw from "@/data/ai-threats.json";
import ProfileBuilder from "@/components/ProfileBuilder";
import WarningCard from "@/components/WarningCard";
import { buildWarnings } from "@/lib/matching";
import { AiThreat, KevEntry, Profile, Warning } from "@/lib/types";

const PROFILE_KEY = "cti-sentinel-profile-v1";
const AI_THREATS = aiThreatsRaw as AiThreat[];

type FeedMeta = { source: string; dateReleased: string | null; count: number };
type Filter = "all" | "kev" | "ai";

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editing, setEditing] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [kev, setKev] = useState<KevEntry[]>([]);
  const [meta, setMeta] = useState<FeedMeta | null>(null);
  const [fetching, setFetching] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) setProfile(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    fetch("/api/kev")
      .then((r) => r.json())
      .then((d) => {
        setKev(d.vulnerabilities ?? []);
        setMeta({ source: d.source, dateReleased: d.dateReleased, count: d.count });
      })
      .catch(() => setMeta({ source: "unavailable", dateReleased: null, count: 0 }))
      .finally(() => setFetching(false));
  }, []);

  const warnings: Warning[] = useMemo(() => {
    if (!profile) return [];
    return buildWarnings(kev, AI_THREATS, profile);
  }, [kev, profile]);

  const visible = warnings.filter((w) =>
    filter === "all"
      ? true
      : filter === "kev"
      ? w.source === "CISA KEV"
      : w.source === "AI Threat Feed"
  );

  const counts = {
    critical: warnings.filter((w) => w.severity === "critical").length,
    high: warnings.filter((w) => w.severity === "high").length,
    medium: warnings.filter((w) => w.severity === "medium").length,
    low: warnings.filter((w) => w.severity === "low").length,
  };

  const saveProfile = (p: Profile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    setProfile(p);
    setEditing(false);
  };

  return (
    <div className="flex-1 flex flex-col">
      <header className="border-b border-slate-800/80 sticky top-0 bg-slate-950/90 backdrop-blur z-10">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold">
            ◉
          </div>
          <div className="flex-1">
            <h1 className="font-semibold tracking-tight">CTI Sentinel</h1>
            <p className="text-[11px] text-slate-500 -mt-0.5">
              Interpretation · Matching · Warning — automated
            </p>
          </div>
          {profile && !editing && (
            <button
              onClick={() => setEditing(true)}
              className="text-sm px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 transition-colors"
            >
              Edit stack profile
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-5 py-8">
        {!loaded ? null : !profile || editing ? (
          <>
            {!profile && <Hero />}
            <ProfileBuilder initial={profile} onSave={saveProfile} />
          </>
        ) : (
          <>
            <section className="mb-6">
              <div className="flex flex-wrap items-end justify-between gap-3 mb-1">
                <h2 className="text-xl font-semibold">
                  {profile.orgName
                    ? `${profile.orgName} — top risks right now`
                    : "Your top risks right now"}
                </h2>
                <span className="text-xs text-slate-500">
                  {fetching
                    ? "Syncing feeds…"
                    : meta?.source === "live"
                    ? `CISA KEV live · released ${meta.dateReleased ?? "n/a"} · ${meta.count} recent entries scanned`
                    : meta?.source === "fallback"
                    ? "CISA KEV unreachable — using bundled snapshot"
                    : "KEV feed unavailable"}
                </span>
              </div>
              <p className="text-sm text-slate-400">
                {warnings.length} of your monitored technologies matched active
                threats. Every card below affects something you actually run.
              </p>
            </section>

            <section className="grid grid-cols-4 gap-3 mb-6">
              <StatCard label="Critical" value={counts.critical} color="text-red-400" />
              <StatCard label="High" value={counts.high} color="text-orange-400" />
              <StatCard label="Medium" value={counts.medium} color="text-amber-400" />
              <StatCard label="Low" value={counts.low} color="text-slate-400" />
            </section>

            <div className="flex flex-wrap gap-2 mb-5">
              {(
                [
                  ["all", `All (${warnings.length})`],
                  ["kev", `Exploited CVEs (${warnings.filter((w) => w.source === "CISA KEV").length})`],
                  ["ai", `AI-agent threats (${warnings.filter((w) => w.source === "AI Threat Feed").length})`],
                ] as [Filter, string][]
              ).map(([f, label]) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
                    filter === f
                      ? "bg-slate-100 text-slate-950 border-slate-100 font-medium"
                      : "border-slate-700 text-slate-400 hover:border-slate-500"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {fetching && warnings.length === 0 ? (
              <p className="text-slate-500 py-12 text-center">
                Matching feeds against your stack…
              </p>
            ) : visible.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-slate-800 rounded-xl">
                <p className="text-slate-400 mb-1">No matching warnings in this view.</p>
                <p className="text-sm text-slate-600">
                  That&apos;s a good day. Feeds re-sync hourly.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {visible.map((w, i) => (
                  <WarningCard key={w.id} warning={w} rank={i + 1} />
                ))}
              </div>
            )}

            <footer className="mt-12 pt-6 border-t border-slate-800/60 text-xs text-slate-600 leading-relaxed">
              Sources: CISA Known Exploited Vulnerabilities catalog (live, hourly
              revalidation) and the CTI Sentinel curated AI-agent threat feed.
              Warning scores blend confirmed exploitation, recency, ransomware
              linkage, and match breadth against your profile. MVP — not a
              substitute for a full vulnerability management program.
            </footer>
          </>
        )}
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section className="max-w-3xl mx-auto text-center py-10 mb-6">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
        Threat intel that reads itself,
        <br />
        <span className="text-cyan-400">matched to what you run.</span>
      </h2>
      <p className="text-slate-400 leading-relaxed max-w-xl mx-auto">
        AI-driven attackers weaponize new vulnerabilities in hours. CTI Sentinel
        ingests live exploited-vulnerability and AI-agent threat feeds, matches
        them against your tech stack, and hands you a prioritized, plain-language
        warning list — what it is, why it&apos;s yours, what to do now.
      </p>
    </section>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
    </div>
  );
}
