import React, { useState } from "react";
import { parseEntryWithAI } from "../utils/parseEntryWithAI";
import { useInventoryStore } from "../hooks/useInventoryStore";

const EXAMPLES = [
  "sold 3 bags DAP fertilizer, 2 packets cotton seed",
  "sold 5 bags urea for 1200 rupees",
  "sold 2 bottles imidacloprid pesticide",
];

export default function AddEntry() {
  const { recordSale } = useInventoryStore();
  const [text, setText] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | parsed | saved | error
  const [parsed, setParsed] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim() || status === "loading") return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const result = await parseEntryWithAI(text.trim());
      setParsed(result);
      setStatus("parsed");
    } catch (err) {
      setErrorMsg(err.message || "Couldn't parse that entry. Try rephrasing it.");
      setStatus("error");
    }
  }

  function handleConfirm() {
    if (!parsed) return;
    recordSale(parsed);
    setStatus("saved");
  }

  function handleEditField(field, value) {
    setParsed((prev) => ({ ...prev, [field]: value }));
  }

  function reset() {
    setText("");
    setParsed(null);
    setStatus("idle");
    setErrorMsg("");
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-10 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-soil-800">
          Add a sale
        </h1>
        <p className="text-soil-400 text-sm mt-1">
          Type it the way you'd say it out loud — no forms to fill.
        </p>
      </div>

      {status !== "saved" && (
        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor="entry-text" className="sr-only">
            Describe the sale
          </label>
          <textarea
            id="entry-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='e.g. "sold 3 bags DAP fertilizer, 2 packets cotton seed"'
            rows={3}
            disabled={status === "loading"}
            className="w-full rounded-xl border border-soil-100 bg-white shadow-card p-4 text-soil-800 placeholder:text-soil-400 font-body resize-none focus:border-leaf-500 outline-none disabled:opacity-60"
          />

          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                type="button"
                key={ex}
                onClick={() => setText(ex)}
                className="text-xs px-3 py-1.5 rounded-full bg-husk text-soil-600 hover:bg-soil-100 transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!text.trim() || status === "loading"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-leaf-600 text-cream font-medium px-6 py-3 shadow-soft hover:bg-leaf-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "loading" ? (
              <>
                <Spinner /> AI is reading your entry…
              </>
            ) : (
              "Parse entry"
            )}
          </button>

          {status === "error" && (
            <p className="text-sm text-rust-600 bg-rust-100/50 border border-rust-400/30 rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}
        </form>
      )}

      {status === "parsed" && parsed && (
        <div className="rounded-2xl border border-leaf-100 bg-leaf-50 p-5 space-y-4">
          <p className="text-xs font-medium uppercase tracking-wide text-leaf-700">
            Confirm before saving
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Field
              label="Item"
              value={parsed.item}
              onChange={(v) => handleEditField("item", v)}
            />
            <Field
              label="Quantity"
              type="number"
              value={parsed.quantity}
              onChange={(v) => handleEditField("quantity", Number(v))}
            />
            <Field
              label="Sale value (₹)"
              type="number"
              value={parsed.price}
              onChange={(v) => handleEditField("price", Number(v))}
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={handleConfirm}
              className="rounded-xl bg-leaf-600 text-cream font-medium px-5 py-2.5 shadow-soft hover:bg-leaf-700 transition-colors"
            >
              Confirm &amp; save
            </button>
            <button
              onClick={reset}
              className="rounded-xl bg-white text-soil-600 font-medium px-5 py-2.5 border border-soil-100 hover:bg-husk transition-colors"
            >
              Discard
            </button>
          </div>
        </div>
      )}

      {status === "saved" && (
        <div className="rounded-2xl border border-leaf-100 bg-leaf-50 p-6 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-leaf-700">
            Entry saved
          </p>
          <p className="text-sm text-soil-500">
            {parsed.quantity} × {parsed.item} logged for ₹{parsed.price}.
          </p>
          <button
            onClick={reset}
            className="mt-2 rounded-xl bg-leaf-600 text-cream font-medium px-5 py-2.5 shadow-soft hover:bg-leaf-700 transition-colors"
          >
            Log another sale
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-soil-400 uppercase tracking-wide">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-soil-100 bg-white px-3 py-2 text-sm font-mono text-soil-800 focus:border-leaf-500 outline-none"
      />
    </label>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4 text-cream" viewBox="0 0 24 24" fill="none">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}
