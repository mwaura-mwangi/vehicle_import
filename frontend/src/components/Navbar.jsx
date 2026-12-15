import React from "react";

export default function Navbar({ onNavigateHome, onOpenAuth }) {
  const navLinks = [
    { label: "Browse Vehicles", active: true },
    { label: "Auto Parts", active: false },
    { label: "Shipping Origins", active: false },
    { label: "Content Hub", active: false },
    { label: "Reviews", active: false },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-900 font-bold text-slate-900">
              A
            </div>
            <span className="text-base font-bold tracking-tight text-slate-900">
              AUTO PLATFORM
            </span>
          </button>
          <span className="hidden rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase sm:inline-block">
            GLOBAL VEHICLE IMPORT
          </span>
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={onNavigateHome}
              className={`text-sm font-medium transition ${
                item.active
                  ? "text-slate-950"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onOpenAuth("login")}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Sign In
          </button>
          <button
            onClick={() => onOpenAuth("register")}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 shadow-2xs hover:bg-slate-50"
          >
            Create Account
          </button>
        </div>
      </div>
    </header>
  );
}