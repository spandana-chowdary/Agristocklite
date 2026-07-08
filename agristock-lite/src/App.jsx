import React from "react";
import { Route, Routes } from "react-router-dom";
import Nav from "./components/Nav";
import Dashboard from "./pages/Dashboard";
import AddEntry from "./pages/AddEntry";
import StockList from "./pages/StockList";

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body">
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddEntry />} />
          <Route path="/stock" element={<StockList />} />
        </Routes>
      </main>
    </div>
  );
}
