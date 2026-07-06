"use client";

import { useState } from "react";
import { CATEGORY_LABELS, STACK_CATALOG } from "@/lib/stack-catalog";
import { Profile, StackCategory } from "@/lib/types";

const CATEGORY_ORDER: StackCategory[] = [
  "ai",
  "os",
  "network",
  "server",
  "cloud",
  "app",
];

export default function ProfileBuilder({
  initial,
  onSave,
}: {
  initial?: Profile | null;
  onSave: (profile: Profile) => void;
}) {
  const [orgName, setOrgName] = useState(initial?.orgName ?? "");
  const [selected, setSelected] = useState<Set<string>>(
    new Set(initial?.stack ?? [])
  );

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">
          Tell Sentinel what you run
        </h2>
        <p className="text-slate-400">
          Pick the technologies in your environment. Every incoming advisory is
          matched against this profile — you only see warnings that are yours.
          Stored locally in your browser, never uploaded.
        </p>
      </div>

      <label className="block mb-8">
        <span className="text-sm text-slate-400 mb-1 block">
          Organization name <span className="text-slate-600">(optional)</span>
        </span>
        <input
          value={orgName}
          onChange={(e) => setOrgName(e.target.value)}
          placeholder="e.g. Acme Corp"
          className="w-full max-w-sm rounded-lg bg-slate-900 border border-slate-700 px-4 py-2.5 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
        />
      </label>

      {CATEGORY_ORDER.map((cat) => (
        <section key={cat} className="mb-7">
          <h3 className="text-sm font-medium uppercase tracking-wider text-slate-500 mb-3">
            {CATEGORY_LABELS[cat]}
            {cat === "ai" && (
              <span className="ml-2 normal-case tracking-normal text-cyan-400 font-normal">
                — matched against the AI-agent threat feed
              </span>
            )}
          </h3>
          <div className="flex flex-wrap gap-2">
            {STACK_CATALOG.filter((s) => s.category === cat).map((item) => {
              const active = selected.has(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggle(item.id)}
                  className={`px-3.5 py-2 rounded-full text-sm border transition-colors ${
                    active
                      ? "bg-cyan-500/15 border-cyan-500 text-cyan-300"
                      : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {active ? "✓ " : ""}
                  {item.label}
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <div className="sticky bottom-0 py-4 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent">
        <button
          disabled={selected.size === 0}
          onClick={() =>
            onSave({
              orgName: orgName.trim(),
              stack: Array.from(selected),
              createdAt: initial?.createdAt ?? new Date().toISOString(),
            })
          }
          className="w-full sm:w-auto px-8 py-3 rounded-lg bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {selected.size === 0
            ? "Select at least one technology"
            : `Build my threat picture (${selected.size} selected)`}
        </button>
      </div>
    </div>
  );
}
