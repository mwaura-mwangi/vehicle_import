import React, { useEffect, useState } from "react";
import HeroSearch from "../components/HeroSearch";
import FilterSidebar from "../components/FilterSidebar";
import VehicleCard from "../components/VehicleCard";
import { fetchVehicles, SORT_OPTIONS } from "../api/client";

const INITIAL_FILTERS = {
  category: "all",
  countries: [],
  transmissions: [],
  make: "",
  model: "",
  fuel: "",
  maxPrice: "",
  minYear: "",
  minEngineCc: "",
  sortBy: "price_low_to_high",
};

export default function BrowsePage({ onSelectVehicle }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const updateFilters = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchVehicles(filters).then((data) => {
      if (active) {
        setVehicles(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [filters]);

  return (
    <div className="pb-16">
      <HeroSearch
        filters={filters}
        onChange={updateFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />

      <main className="mx-auto mt-6 flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row">
        <FilterSidebar filters={filters} onChange={updateFilters} />

        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900">
              {vehicles.length} {vehicles.length === 1 ? "Vehicle" : "Vehicles"} Found
            </h2>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Sort by:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => updateFilters({ sortBy: e.target.value })}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 shadow-2xs focus:border-blue-600 focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Vehicle Grid */}
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
              ))}
            </div>
          ) : vehicles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="text-sm font-medium text-slate-700">
                No vehicles match your current filters.
              </p>
              <button
                onClick={() => setFilters(INITIAL_FILTERS)}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {vehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.vehicle_id}
                  vehicle={vehicle}
                  onSelect={onSelectVehicle}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}