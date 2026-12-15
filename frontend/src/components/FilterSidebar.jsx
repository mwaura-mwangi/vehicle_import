import React from "react";
import { SHIPPING_COUNTRIES } from "../api/client";

export default function FilterSidebar({ filters, onChange }) {
  const toggleArrayItem = (key, value) => {
    const current = filters[key] || [];
    const exists = current.includes(value);
    onChange({
      [key]: exists ? current.filter((v) => v !== value) : [...current, value],
    });
  };

  return (
    <aside className="w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-5 lg:w-64">
      {/* Shipping Origin */}
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
          Shipping Origin
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {SHIPPING_COUNTRIES.map((country) => (
            <label
              key={country}
              className="flex cursor-pointer items-center gap-2 text-xs text-slate-700"
            >
              <input
                type="checkbox"
                checked={filters.countries.includes(country)}
                onChange={() => toggleArrayItem("countries", country)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>{country}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="border-b border-slate-100 py-4">
        <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
          Category
        </h3>
        <div className="mt-3 space-y-2">
          {[
            { id: "all", label: "All Vehicles" },
            { id: "used_car", label: "Used Cars" },
            { id: "used_truck", label: "Used Trucks" },
            { id: "used_bus", label: "Used Buses" },
          ].map((cat) => (
            <label
              key={cat.id}
              className="flex cursor-pointer items-center gap-2 text-xs text-slate-700"
            >
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.id}
                onChange={() => onChange({ category: cat.id })}
                className="h-3.5 w-3.5 border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div className="border-b border-slate-100 py-4">
        <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
          Transmission
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["Automatic", "CVT", "Manual"].map((tr) => (
            <label
              key={tr}
              className="flex cursor-pointer items-center gap-2 text-xs text-slate-700"
            >
              <input
                type="checkbox"
                checked={filters.transmissions.includes(tr)}
                onChange={() => toggleArrayItem("transmissions", tr)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>{tr}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-b border-slate-100 py-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
            Max Price
          </h3>
          <span className="text-xs font-medium text-blue-600">
            {filters.maxPrice ? `$${Number(filters.maxPrice).toLocaleString()}` : "$50,000"}
          </span>
        </div>
        <input
          type="range"
          min="5000"
          max="50000"
          step="1000"
          value={filters.maxPrice || 50000}
          onChange={(e) => onChange({ maxPrice: e.target.value })}
          className="mt-2.5 w-full accent-blue-600"
        />
      </div>

      {/* Engine CC */}
      <div className="pt-4">
        <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
          Min Engine CC
        </h3>
        <select
          value={filters.minEngineCc}
          onChange={(e) => onChange({ minEngineCc: e.target.value })}
          className="mt-2 w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs text-slate-700"
        >
          <option value="">Any Displacement</option>
          <option value="1500">1,500 cc +</option>
          <option value="2000">2,000 cc +</option>
          <option value="2500">2,500 cc +</option>
          <option value="3000">3,000 cc +</option>
        </select>
      </div>
    </aside>
  );
}