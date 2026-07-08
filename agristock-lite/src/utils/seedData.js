// Realistic starter inventory so the dashboard isn't empty on first load.
// Quantities are in the shop's natural units (bags, packets, bottles, kg).

const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

export const SEED_INVENTORY = [
  {
    id: "itm_001",
    name: "DAP Fertilizer",
    unit: "bag",
    quantity: 42,
    unitPrice: 1350,
    category: "Fertilizer",
    lastUpdated: daysAgo(0),
  },
  {
    id: "itm_002",
    name: "Urea",
    unit: "bag",
    quantity: 8,
    unitPrice: 320,
    category: "Fertilizer",
    lastUpdated: daysAgo(1),
  },
  {
    id: "itm_003",
    name: "Cotton Seed (Bt)",
    unit: "packet",
    quantity: 25,
    unitPrice: 810,
    category: "Seed",
    lastUpdated: daysAgo(0),
  },
  {
    id: "itm_004",
    name: "Chilli Seed",
    unit: "packet",
    quantity: 6,
    unitPrice: 450,
    category: "Seed",
    lastUpdated: daysAgo(3),
  },
  {
    id: "itm_005",
    name: "Imidacloprid Pesticide",
    unit: "bottle",
    quantity: 17,
    unitPrice: 260,
    category: "Pesticide",
    lastUpdated: daysAgo(2),
  },
  {
    id: "itm_006",
    name: "Potash (MOP)",
    unit: "bag",
    quantity: 30,
    unitPrice: 1700,
    category: "Fertilizer",
    lastUpdated: daysAgo(4),
  },
];

// A handful of recent sale entries, used to compute "today's sales" and
// the top-5 best-sellers chart on the dashboard.
export const SEED_SALES = [
  { id: "sale_001", itemName: "DAP Fertilizer", quantity: 3, unitPrice: 1350, total: 4050, timestamp: daysAgo(0) },
  { id: "sale_002", itemName: "Cotton Seed (Bt)", quantity: 4, unitPrice: 810, total: 3240, timestamp: daysAgo(0) },
  { id: "sale_003", itemName: "Urea", quantity: 5, unitPrice: 320, total: 1600, timestamp: daysAgo(1) },
  { id: "sale_004", itemName: "Imidacloprid Pesticide", quantity: 6, unitPrice: 260, total: 1560, timestamp: daysAgo(1) },
  { id: "sale_005", itemName: "Potash (MOP)", quantity: 2, unitPrice: 1700, total: 3400, timestamp: daysAgo(2) },
  { id: "sale_006", itemName: "DAP Fertilizer", quantity: 2, unitPrice: 1350, total: 2700, timestamp: daysAgo(3) },
  { id: "sale_007", itemName: "Cotton Seed (Bt)", quantity: 3, unitPrice: 810, total: 2430, timestamp: daysAgo(4) },
  { id: "sale_008", itemName: "Chilli Seed", quantity: 2, unitPrice: 450, total: 900, timestamp: daysAgo(5) },
];
