import React from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import StatCard from "../components/StatCard";
import LowStockBadge from "../components/LowStockBadge";
import { useInventoryStore } from "../hooks/useInventoryStore";

const currency = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export default function Dashboard() {
  const { stats } = useInventoryStore();
  const { totalItems, lowStockItems, todaysSalesTotal, topSellers } = stats;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-10 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-soil-800">
          Good morning, shopkeeper
        </h1>
        <p className="text-soil-400 text-sm mt-1">
          Here's how the register looks today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total stock items" value={totalItems} sub="Distinct SKUs tracked" />
        <StatCard
          label="Low-stock alerts"
          value={lowStockItems.length}
          sub="Below 10 units"
          tone={lowStockItems.length > 0 ? "warn" : "default"}
        />
        <StatCard
          label="Today's sales value"
          value={currency(todaysSalesTotal)}
          sub="All confirmed entries today"
          tone="accent"
        />
      </div>

      {/* Low stock list */}
      <section className="bg-white rounded-2xl border border-soil-100 shadow-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-semibold text-soil-800">
            Needs restocking
          </h2>
          <Link
            to="/stock"
            className="text-sm text-leaf-700 font-medium hover:underline"
          >
            View all stock →
          </Link>
        </div>

        {lowStockItems.length === 0 ? (
          <EmptyState
            title="Everything's well stocked"
            body="No items are below the 10-unit threshold right now."
          />
        ) : (
          <ul className="divide-y divide-soil-50">
            {lowStockItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2.5"
              >
                <div>
                  <p className="font-medium text-soil-800 text-sm">{item.name}</p>
                  <p className="text-xs text-soil-400 font-mono">
                    {item.quantity} {item.unit}
                    {item.quantity === 1 ? "" : "s"} left
                  </p>
                </div>
                <LowStockBadge small />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Top sellers chart */}
      <section className="bg-white rounded-2xl border border-soil-100 shadow-card p-5">
        <h2 className="font-display text-lg font-semibold text-soil-800 mb-4">
          Top 5 best-sellers this week
        </h2>
        {topSellers.length === 0 ? (
          <EmptyState
            title="No sales recorded yet"
            body="Log a sale from Add Entry and it'll show up here."
          />
        ) : (
          <div className="h-64 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topSellers} margin={{ top: 4, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFE7D6" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#8A7259", fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: "#EFE7D6" }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                  height={50}
                />
                <YAxis
                  tick={{ fill: "#8A7259", fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: "#F0E6D2" }}
                  contentStyle={{
                    borderRadius: 10,
                    border: "1px solid #E9DECE",
                    fontSize: 12,
                    fontFamily: "'Work Sans', sans-serif",
                  }}
                  formatter={(value) => [`${value} units`, "Sold"]}
                />
                <Bar dataKey="sold" fill="#4A7C59" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </div>
  );
}

function EmptyState({ title, body }) {
  return (
    <div className="text-center py-8 px-4">
      <p className="font-display text-soil-600 font-medium">{title}</p>
      <p className="text-sm text-soil-400 mt-1">{body}</p>
    </div>
  );
}
