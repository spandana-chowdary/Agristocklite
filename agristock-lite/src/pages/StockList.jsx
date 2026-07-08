import React, { useMemo, useState } from "react";
import LowStockBadge from "../components/LowStockBadge";
import { useInventoryStore } from "../hooks/useInventoryStore";

const currency = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

const dateFmt = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

export default function StockList() {
  const { inventory } = useInventoryStore();
  const [query, setQuery] = useState("");
  const [sortDir, setSortDir] = useState("asc"); // sort by quantity

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = q
      ? inventory.filter(
          (i) =>
            i.name.toLowerCase().includes(q) ||
            i.category.toLowerCase().includes(q)
        )
      : inventory;

    return [...rows].sort((a, b) =>
      sortDir === "asc" ? a.quantity - b.quantity : b.quantity - a.quantity
    );
  }, [inventory, query, sortDir]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-10 space-y-5">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-soil-800">
          Stock list
        </h1>
        <p className="text-soil-400 text-sm mt-1">
          {inventory.length} item{inventory.length === 1 ? "" : "s"} tracked
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <SearchIcon className="w-4 h-4 text-soil-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by item or category…"
          className="w-full rounded-xl border border-soil-100 bg-white shadow-card pl-10 pr-4 py-2.5 text-sm text-soil-800 placeholder:text-soil-400 focus:border-leaf-500 outline-none"
        />
      </div>

      {inventory.length === 0 ? (
        <EmptyState />
      ) : filtered.length === 0 ? (
        <NoResultsState query={query} onClear={() => setQuery("")} />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden sm:block bg-white rounded-2xl border border-soil-100 shadow-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-husk/60 text-left text-soil-500 text-xs uppercase tracking-wide">
                  <th className="px-5 py-3 font-medium">Item</th>
                  <th className="px-5 py-3 font-medium">
                    <button
                      onClick={() =>
                        setSortDir((d) => (d === "asc" ? "desc" : "asc"))
                      }
                      className="inline-flex items-center gap-1 hover:text-soil-700"
                    >
                      Quantity
                      <SortIcon dir={sortDir} />
                    </button>
                  </th>
                  <th className="px-5 py-3 font-medium">Unit price</th>
                  <th className="px-5 py-3 font-medium">Last updated</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soil-50">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-cream/60 transition-colors">
                    <td className="px-5 py-3">
                      <p className="font-medium text-soil-800">{item.name}</p>
                      <p className="text-xs text-soil-400">{item.category}</p>
                    </td>
                    <td className="px-5 py-3 font-mono text-soil-700">
                      {item.quantity} {item.unit}
                      {item.quantity === 1 ? "" : "s"}
                    </td>
                    <td className="px-5 py-3 font-mono text-soil-700">
                      {currency(item.unitPrice)}
                    </td>
                    <td className="px-5 py-3 text-soil-500">
                      {dateFmt(item.lastUpdated)}
                    </td>
                    <td className="px-5 py-3">
                      {item.quantity < 10 ? (
                        <LowStockBadge small />
                      ) : (
                        <span className="text-xs text-leaf-700">In stock</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-soil-100 shadow-card p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-soil-800">{item.name}</p>
                    <p className="text-xs text-soil-400">{item.category}</p>
                  </div>
                  {item.quantity < 10 && <LowStockBadge small />}
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-soil-400 uppercase tracking-wide">Qty</p>
                    <p className="font-mono text-soil-700 mt-0.5">
                      {item.quantity} {item.unit}
                    </p>
                  </div>
                  <div>
                    <p className="text-soil-400 uppercase tracking-wide">Price</p>
                    <p className="font-mono text-soil-700 mt-0.5">
                      {currency(item.unitPrice)}
                    </p>
                  </div>
                  <div>
                    <p className="text-soil-400 uppercase tracking-wide">Updated</p>
                    <p className="text-soil-700 mt-0.5">{dateFmt(item.lastUpdated)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="bg-white rounded-2xl border border-soil-100 shadow-card p-10 text-center">
      <p className="font-display text-soil-600 font-medium">No stock yet</p>
      <p className="text-sm text-soil-400 mt-1">
        Log a sale from Add Entry and items will appear here automatically.
      </p>
    </div>
  );
}

function NoResultsState({ query, onClear }) {
  return (
    <div className="bg-white rounded-2xl border border-soil-100 shadow-card p-10 text-center">
      <p className="font-display text-soil-600 font-medium">
        No matches for "{query}"
      </p>
      <p className="text-sm text-soil-400 mt-1">Try a different item or category name.</p>
      <button
        onClick={onClear}
        className="mt-3 text-sm text-leaf-700 font-medium hover:underline"
      >
        Clear search
      </button>
    </div>
  );
}

function SearchIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SortIcon({ dir }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
      <path
        d="M12 5v14M12 5l-4 4M12 5l4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: dir === "desc" ? "rotate(180deg)" : "none",
          transformOrigin: "center",
        }}
      />
    </svg>
  );
}
