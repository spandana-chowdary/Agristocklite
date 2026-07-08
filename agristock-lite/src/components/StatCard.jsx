import React from "react";

export default function StatCard({ label, value, sub, tone = "default" }) {
  const toneClasses = {
    default: "bg-white border-soil-100",
    warn: "bg-rust-100/60 border-rust-400/40",
    accent: "bg-leaf-50 border-leaf-100",
  }[tone];

  const valueClasses = {
    default: "text-soil-800",
    warn: "text-rust-600",
    accent: "text-leaf-700",
  }[tone];

  return (
    <div className={`rounded-2xl border ${toneClasses} shadow-card p-5 flex flex-col gap-1`}>
      <span className="text-xs font-medium uppercase tracking-wide text-soil-400">
        {label}
      </span>
      <span className={`font-display text-3xl font-semibold ${valueClasses}`}>
        {value}
      </span>
      {sub && <span className="text-xs text-soil-400 font-body">{sub}</span>}
    </div>
  );
}
