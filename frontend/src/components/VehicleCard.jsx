import React from "react";

export default function VehicleCard({ vehicle, onSelect }) {
  return (
    <article
      onClick={() => onSelect(vehicle)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={vehicle.images?.[0]}
          alt={vehicle.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        {/* Status Badges */}
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-blue-700 uppercase">
            {vehicle.fuel}
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-slate-600 uppercase">
            {vehicle.body_type}
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-slate-600 uppercase">
            FROM: {vehicle.shipping_from}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-blue-600">
          {vehicle.title}
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          {vehicle.mileage_km.toLocaleString()} km · {vehicle.engine_cc.toLocaleString()} cc · {vehicle.transmission}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">
          Ref: {vehicle.ref_code}
        </p>

        {/* Price Footer */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-900">
              ${vehicle.price.toLocaleString()}
            </span>
            {vehicle.discount_pct > 0 && (
              <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                -{vehicle.discount_pct}%
              </span>
            )}
          </div>

          <span className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
            View Details
          </span>
        </div>
      </div>
    </article>
  );
}