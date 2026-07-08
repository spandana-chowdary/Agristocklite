/**
 * parseEntryWithAI
 * -----------------
 * Placeholder for the real AI call. Wire your actual API/model request up
 * inside this function — the rest of the app only depends on the signature
 * below, so nothing else needs to change once it's connected for real.
 *
 * @param {string} text - Plain-language sale description, e.g.
 *   "sold 3 bags DAP fertilizer, 2 packets cotton seed"
 * @returns {Promise<{ item: string, quantity: number, price: number }>}
 *   Resolves with the parsed structured entry. `price` is the total sale
 *   value (not necessarily unit price) unless your AI implementation
 *   defines it differently — adjust the confirmation UI in AddEntry.jsx
 *   if you change that contract.
 */
export function parseEntryWithAI(text) {
  return new Promise((resolve, reject) => {
    // ---- MOCK IMPLEMENTATION (remove once the real API call is wired up) ----
    // This exists purely so the UI is demoable end-to-end during the hackathon.
    setTimeout(() => {
      if (!text || !text.trim()) {
        reject(new Error("No text provided to parse."));
        return;
      }

      const qtyMatch = text.match(/(\d+(\.\d+)?)/);
      const quantity = qtyMatch ? parseFloat(qtyMatch[1]) : 1;

      const priceMatch = text.match(/(?:rs\.?|rupees|₹)\s?(\d+(\.\d+)?)/i);
      const price = priceMatch ? parseFloat(priceMatch[1]) : quantity * 500;

      const stripped = text
        .replace(/sold|sale|for|rs\.?|rupees|₹|\d+(\.\d+)?/gi, "")
        .replace(/\s+/g, " ")
        .trim();

      const item = stripped
        ? stripped.charAt(0).toUpperCase() + stripped.slice(1)
        : "Unknown item";

      resolve({ item, quantity, price });
    }, 1200);
    // ---- END MOCK IMPLEMENTATION ----
  });
}
