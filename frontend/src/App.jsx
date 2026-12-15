import React, { useState } from "react";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import BrowsePage from "./pages/BrowsePage";
import VehicleDetailPage from "./pages/VehicleDetailPage";

export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [authMode, setAuthMode] = useState(null); // "login" | "register" | null

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        onNavigateHome={() => setSelectedVehicle(null)}
        onOpenAuth={(mode) => setAuthMode(mode)}
      />

      {selectedVehicle ? (
        <VehicleDetailPage
          vehicle={selectedVehicle}
          onBack={() => setSelectedVehicle(null)}
        />
      ) : (
        <BrowsePage onSelectVehicle={(v) => setSelectedVehicle(v)} />
      )}

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={(mode) => setAuthMode(mode)}
      />
    </div>
  );
}