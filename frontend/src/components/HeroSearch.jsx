import React from "react";
import { Search } from "lucide-react";
import { SHIPPING_COUNTRIES } from "../api/client";

const TABS = [
  { id: "used_car", label: "Cars" },
  { id: "used_truck", label: "Trucks" },
  { id: "used_bus", label: "Buses" },
  { id: "auto_parts", label: "Auto Parts" },
];

export default function HeroSearch({ filters, onChange, onReset }) {
  const activeTab = filters.category || "used_car";

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Global Vehicle Import Platform
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Source and import quality used vehicles, trucks, and parts directly from 11 countries
            </p>
          </div>
          <button
            onClick={onReset}
            className="text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            Reset all filters
          </button>
        </div>

        {/* Category Tabs */}
        <div className="mt-5 inline-flex rounded-xl bg-slate-100 p-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChange({ category: tab.id })}
                className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Quick Filter Bar */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
          <select
            value={filters.countries[0] || ""}
            onChange={(e) =>
              onChange({ countries: e.target.value ? [e.target.value] : [] })
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">Shipping From (All)</option>
            {SHIPPING_COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={filters.make}
            onChange={(e) => onChange({ make: e.target.value, model: "" })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">Make (All)</option>
            <option value="Toyota">Toyota</option>
            <option value="Nissan">Nissan</option>
            <option value="Isuzu">Isuzu</option>
          </select>

          <select
            value={filters.model}
            onChange={(e) => onChange({ model: e.target.value })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">Model (All)</option>
            <option value="Corolla Fielder">Corolla Fielder</option>
            <option value="Land Cruiser Prado">Land Cruiser Prado</option>
            <option value="X-Trail">X-Trail</option>
            <option value="Elf">Elf</option>
          </select>

          <select
            value={filters.maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">Max Price (Any)</option>
            <option value="10000">Up to $10,000</option>
            <option value="15000">Up to $15,000</option>
            <option value="20000">Up to $20,000</option>
            <option value="35000">Up to $35,000</option>
          </select>

          <select
            value={filters.minYear}
            onChange={(e) => onChange({ minYear: e.target.value })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">Min Year (Any)</option>
            <option value="2017">2017 & Newer</option>
            <option value="2018">2018 & Newer</option>
            <option value="2019">2019 & Newer</option>
            <option value="2020">2020 & Newer</option>
          </select>

          <select
            value={filters.fuel}
            onChange={(e) => onChange({ fuel: e.target.value })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">Fuel (Any)</option>
            <option value="Petrol">Petrol</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Diesel">Diesel</option>
          </select>

          <button
            type="button"
            onClick={() => onChange({})}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-2xs transition hover:bg-blue-700"
          >
            <Search className="h-4 w-4" />
            Search Vehicles
          </button>
        </div>

        {/* Popular Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>Popular:</span>
          {["Corolla Fielder", "Land Cruiser Prado", "Elf"].map((popular) => (
            <button
              key={popular}
              onClick={() => onChange({ model: popular, category: "all" })}
              className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700 hover:bg-slate-200"
            >
              {popular}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}