import React from "react";
import { NavLink } from "react-router-dom";

const TABS = [
  { to: "/", label: "Dashboard", icon: LeafIcon },
  { to: "/add", label: "Add Entry", icon: PlusIcon },
  { to: "/stock", label: "Stock List", icon: CrateIcon },
];

export default function Nav() {
  return (
    <>
      {/* Top brand bar */}
      <header className="sticky top-0 z-20 bg-cream/90 backdrop-blur border-b border-soil-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-leaf-600 text-cream flex items-center justify-center">
              <LeafIcon className="w-4 h-4" />
            </div>
            <span className="font-display font-semibold text-lg text-soil-800 tracking-tight">
              AgriStock <span className="text-leaf-600">Lite</span>
            </span>
          </div>
          <nav className="hidden sm:flex items-center gap-1">
            {TABS.map((tab) => (
              <TabLink key={tab.to} {...tab} />
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile bottom tab bar */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-20 bg-cream/95 backdrop-blur border-t border-soil-100 pb-[env(safe-area-inset-bottom)]">
        <div className="flex">
          {TABS.map((tab) => (
            <MobileTabLink key={tab.to} {...tab} />
          ))}
        </div>
      </nav>
    </>
  );
}

function TabLink({ to, label, icon: Icon }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        [
          "flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-colors",
          isActive
            ? "bg-leaf-600 text-cream shadow-soft"
            : "text-soil-600 hover:bg-husk",
        ].join(" ")
      }
    >
      <Icon className="w-4 h-4" />
      {label}
    </NavLink>
  );
}

function MobileTabLink({ to, label, icon: Icon }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        [
          "flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors",
          isActive ? "text-leaf-700" : "text-soil-400",
        ].join(" ")
      }
    >
      <Icon className="w-5 h-5" />
      {label}
    </NavLink>
  );
}

function LeafIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M20 4C10 4 4 10 4 18v2h2c8 0 14-6 14-16z"
        fill="currentColor"
      />
      <path d="M6 18C10 14 14 10 19 5" stroke="#FAF6EE" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function PlusIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function CrateIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3.5" y="7" width="17" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 12h17M9 7v13M15 7v13" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3 7l3.5-3h11L21 7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
