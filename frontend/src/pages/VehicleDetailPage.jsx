import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  FileText,
  Fuel,
  Gauge,
  MapPin,
  Settings,
  Wrench,
} from "lucide-react";

const PORT_SHIPPING_FEES = {
  "Mombasa / Dar es Salaam": 1850,
  "Durban / Walvis Bay": 1950,
  "Lagos / Tema": 2100,
  "Port Klang / Manila": 1250,
};

export default function VehicleDetailPage({ vehicle, onBack }) {
  const images = vehicle.images || [];
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [destinationPort, setDestinationPort] = useState("Mombasa / Dar es Salaam");
  const [question, setQuestion] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  const shippingFee = PORT_SHIPPING_FEES[destinationPort] || 1850;
  const totalCif = vehicle.price + shippingFee;

  const specs = [
    {
      icon: Calendar,
      label: "Manufacture",
      value: `${vehicle.manufacture_year} / ${String(vehicle.manufacture_month).padStart(2, "0")}`,
    },
    {
      icon: Gauge,
      label: "Mileage",
      value: `${vehicle.mileage_km.toLocaleString()} km`,
    },
    {
      icon: Wrench,
      label: "Engine",
      value: `${vehicle.engine_cc.toLocaleString()} cc (${vehicle.fuel})`,
    },
    {
      icon: Settings,
      label: "Transmission",
      value: vehicle.transmission,
    },
    {
      icon: Settings,
      label: "Steering",
      value: vehicle.steering,
    },
    {
      icon: FileText,
      label: "Chassis / Model Code",
      value: vehicle.model_code,
    },
    {
      icon: Fuel,
      label: "Fuel",
      value: vehicle.fuel,
    },
    {
      icon: MapPin,
      label: "Origin Country",
      value: vehicle.shipping_from,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-16 sm:px-6">
      {/* Breadcrumb Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Browse
          </button>
          <span>
            Home / Vehicles / {vehicle.make} / {vehicle.model} /{" "}
            <strong className="font-semibold text-slate-800">{vehicle.ref_code}</strong>
          </span>
        </div>

        <span className="text-xs text-slate-400">
          Ref: {vehicle.ref_code} · Verified Export Stock
        </span>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Gallery + Specifications */}
        <div className="space-y-6 lg:col-span-8">
          {/* Gallery */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
              <img
                src={selectedImage}
                alt={vehicle.title}
                className="h-full w-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-5">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-[16/10] overflow-hidden rounded-lg border-2 transition ${
                      selectedImage === img
                        ? "border-blue-600"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Vehicle Specifications */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-slate-900">Vehicle Specifications</h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-[11px] font-medium text-slate-400">{label}</p>
                    <p className="text-xs font-semibold text-slate-800">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Certified Inspection Passed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Odometer Verified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Export Certificate Available
              </span>
            </div>
          </div>

          {/* Buyer Reviews */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-slate-900">
              Buyer Reviews for {vehicle.model}
            </h2>
            {vehicle.reviews?.length ? (
              <div className="mt-4 space-y-3">
                {vehicle.reviews.map((rev) => (
                  <div key={rev.id} className="rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">
                        {rev.author} ({rev.country})
                      </span>
                      <span className="font-semibold text-amber-500">
                        {"★".repeat(rev.rating)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-500">
                No buyer reviews posted for this unit yet.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Pricing & Inquiry Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-22 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <h1 className="text-xl font-bold text-slate-900">{vehicle.title}</h1>
            <p className="mt-1 text-xs text-slate-500">{vehicle.subtitle}</p>

            {/* FOB Price */}
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-medium text-slate-500">FOB Price</p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="text-3xl font-bold text-slate-900">
                  ${vehicle.price.toLocaleString()}
                </span>
                {vehicle.discount_pct > 0 && (
                  <>
                    <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-700">
                      -{vehicle.discount_pct}%
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      ${vehicle.original_price.toLocaleString()}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Destination Port & CIF Estimate */}
            <div className="mt-4 rounded-xl bg-slate-50 p-3.5">
              <label className="block text-[11px] font-semibold text-slate-600">
                Destination Port (CIF Estimate)
              </label>
              <select
                value={destinationPort}
                onChange={(e) => setDestinationPort(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-800"
              >
                {Object.keys(PORT_SHIPPING_FEES).map((port) => (
                  <option key={port} value={port}>
                    {port} (+${PORT_SHIPPING_FEES[port].toLocaleString()})
                  </option>
                ))}
              </select>

              <div className="mt-3 flex items-baseline justify-between border-t border-slate-200/70 pt-2.5">
                <span className="text-xs font-medium text-slate-600">Total Estimated Cost</span>
                <span className="text-xl font-bold text-slate-900">
                  ${totalCif.toLocaleString()} CIF
                </span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-5 space-y-2.5">
              <button
                onClick={() => setInquirySent(true)}
                className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Inquire & Request Invoice
              </button>
              <button
                type="button"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Download Inspection Sheet (PDF)
              </button>
            </div>

            <p className="mt-3.5 flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              Shipping from {vehicle.port || vehicle.shipping_from}
            </p>

            {/* Quick Question Box */}
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-800">Interested in this vehicle?</p>
              {inquirySent ? (
                <p className="mt-2 rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-700">
                  Inquiry sent for {vehicle.ref_code}. Our export team will reply shortly.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (question.trim()) setInquirySent(true);
                  }}
                  className="mt-2 flex gap-2"
                >
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask a question..."
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Send
                  </button>
                </form>
              )}
              <p className="mt-2.5 text-[11px] text-slate-400">
                Expected delivery: 4–6 weeks via Ro-Ro
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}