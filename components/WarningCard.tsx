"use client";

import { useState } from "react";
import { Warning } from "@/lib/types";
import { AI_CATEGORY_LABELS } from "@/lib/interpret";

const SEVERITY_STYLES: Record<
  Warning["severity"],
  { badge: string; bar: string; label: string }
> = {
  critical: {
    badge: "bg-red-500/15 text-red-400 border-red-500/40",
    bar: "bg-red-500",
    label: "CRITICAL",
  },
  high: {
    badge: "bg-orange-500/15 text-orange-400 border-orange-500/40",
    bar: "bg-orange-500",
    label: "HIGH",
  },
  medium: {
    badge: "bg-amber-500/15 text-amber-400 border-amber-500/40",
    bar: "bg-amber-500",
    label: "MEDIUM",
  },
  low: {
    badge: "bg-slate-500/15 text-slate-400 border-slate-500/40",
    bar: "bg-slate-500",
    label: "LOW",
  },
};

export default function WarningCard({
  warning,
  rank,
}: {
  warning: Warning;
  rank: number;
}) {
  const [open, setOpen] = useState(rank <= 3);
  const sev = SEVERITY_STYLES[warning.severity];

  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-slate-900 transition-colors"
      >
        <div className="flex flex-col items-center shrink-0 w-12">
          <span className="text-2xl font-bold text-slate-200">
            {warning.score}
          </span>
          <div className="w-10 h-1 rounded-full bg-slate-800 mt-1">
            <div
              className={`h-1 rounded-full ${sev.bar}`}
              style={{ width: `${warning.score}%` }}
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${sev.badge}`}
            >
              {sev.label}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded border border-slate-700 text-slate-400">
              {warning.source}
            </span>
            {warning.category && (
              <span className="text-[11px] px-2 py-0.5 rounded border border-violet-500/40 bg-violet-500/10 text-violet-300">
                {AI_CATEGORY_LABELS[warning.category]}
              </span>
            )}
            {warning.ransomware && (
              <span className="text-[11px] px-2 py-0.5 rounded border border-red-500/40 bg-red-500/10 text-red-300">
                Ransomware-linked
              </span>
            )}
            <span className="text-[11px] text-slate-500 ml-auto shrink-0">
              {warning.date}
            </span>
          </div>
          <h3 className="font-medium text-slate-100 leading-snug">
            {warning.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Matched: {warning.matchedStack.join(" · ")}
          </p>
        </div>

        <span className="text-slate-600 mt-1 shrink-0">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="px-5 pb-5 pt-1 space-y-3 border-t border-slate-800/60">
          <InterpretRow label="What it is" text={warning.interpretation.what} />
          <InterpretRow
            label="Why it's yours"
            text={warning.interpretation.whyYou}
            accent="text-cyan-400"
          />
          <InterpretRow
            label="Do now"
            text={warning.interpretation.doNow}
            accent="text-emerald-400"
          />
          <div className="flex items-center gap-4 pt-1">
            {warning.dueDate && (
              <span className="text-xs text-slate-500">
                CISA remediation due:{" "}
                <span className="text-slate-300">{warning.dueDate}</span>
              </span>
            )}
            {warning.reference && (
              <a
                href={warning.reference}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-cyan-500 hover:text-cyan-400 underline underline-offset-2"
              >
                NVD details ↗
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

function InterpretRow({
  label,
  text,
  accent = "text-slate-400",
}: {
  label: string;
  text: string;
  accent?: string;
}) {
  return (
    <div className="mt-3">
      <span
        className={`text-[11px] font-semibold uppercase tracking-wider ${accent}`}
      >
        {label}
      </span>
      <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">{text}</p>
    </div>
  );
}
