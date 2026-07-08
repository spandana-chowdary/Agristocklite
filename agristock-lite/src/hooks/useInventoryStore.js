import { useCallback, useEffect, useState } from "react";
import { SEED_INVENTORY, SEED_SALES } from "../utils/seedData";

const INVENTORY_KEY = "agristock:inventory";
const SALES_KEY = "agristock:sales";

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage unavailable (private browsing, quota, etc.) — fail quietly.
  }
}

function isToday(isoString) {
  const d = new Date(isoString);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

/**
 * useInventoryStore
 * ------------------
 * Single source of truth for inventory + sales, persisted to localStorage.
 * Seeds itself with realistic dummy data on first run.
 */
export function useInventoryStore() {
  const [inventory, setInventory] = useState(() =>
    readJSON(INVENTORY_KEY, SEED_INVENTORY)
  );
  const [sales, setSales] = useState(() => readJSON(SALES_KEY, SEED_SALES));

  useEffect(() => {
    writeJSON(INVENTORY_KEY, inventory);
  }, [inventory]);

  useEffect(() => {
    writeJSON(SALES_KEY, sales);
  }, [sales]);

  // Record a confirmed sale entry: decrements matching stock (if found)
  // and appends to the sales log. If the item name has no existing match,
  // a new inventory row is created with the sold quantity as a starting
  // negative-adjusted baseline of 0, so the shop owner can correct it later.
  const recordSale = useCallback(({ item, quantity, price }) => {
    const now = new Date().toISOString();

    setInventory((prev) => {
      const idx = prev.findIndex(
        (row) => row.name.toLowerCase() === item.toLowerCase()
      );
      if (idx === -1) {
        return [
          ...prev,
          {
            id: `itm_${Date.now()}`,
            name: item,
            unit: "unit",
            quantity: 0,
            unitPrice: quantity > 0 ? price / quantity : price,
            category: "Uncategorized",
            lastUpdated: now,
          },
        ];
      }
      const next = [...prev];
      const row = next[idx];
      next[idx] = {
        ...row,
        quantity: Math.max(0, row.quantity - quantity),
        lastUpdated: now,
      };
      return next;
    });

    setSales((prev) => [
      {
        id: `sale_${Date.now()}`,
        itemName: item,
        quantity,
        unitPrice: quantity > 0 ? price / quantity : price,
        total: price,
        timestamp: now,
      },
      ...prev,
    ]);
  }, []);

  const todaysSalesTotal = sales
    .filter((s) => isToday(s.timestamp))
    .reduce((sum, s) => sum + s.total, 0);

  const lowStockItems = inventory.filter((i) => i.quantity < 10);

  // Aggregate quantity sold per item across all recorded sales, top 5.
  const topSellers = Object.values(
    sales.reduce((acc, s) => {
      acc[s.itemName] = acc[s.itemName] || { name: s.itemName, sold: 0 };
      acc[s.itemName].sold += s.quantity;
      return acc;
    }, {})
  )
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  return {
    inventory,
    sales,
    recordSale,
    stats: {
      totalItems: inventory.length,
      lowStockItems,
      todaysSalesTotal,
      topSellers,
    },
  };
}
