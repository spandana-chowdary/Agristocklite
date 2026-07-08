import React from "react";

// A stamped-ledger badge — the signature visual motif for anything
// flagged low. Deliberately tilted, like an ink stamp on a stock register.
export default function LowStockBadge({ small = false }) {
  return (
    <span
      className={[
        "stamp inline-flex items-center gap-1 rounded-md font-mono font-semibold uppercase text-rust-600",
        small ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-1",
      ].join(" ")}
    >
      Low stock
    </span>
  );
}
