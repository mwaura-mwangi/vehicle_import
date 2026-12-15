const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const SHIPPING_COUNTRIES = [
  "Japan",
  "Singapore",
  "UK",
  "UAE",
  "Thailand",
  "Korea",
  "China",
  "Taiwan",
  "Australia",
  "Belgium",
  "Philippines",
];

export const SORT_OPTIONS = [
  { value: "price_low_to_high", label: "Price: Low to High" },
  { value: "price_high_to_low", label: "Price: High to Low" },
  { value: "discount_high_to_low", label: "Discount %: High to Low" },
  { value: "year_new_to_old", label: "Year: New to Old" },
  { value: "year_old_to_new", label: "Year: Old to New" },
  { value: "engine_high_to_low", label: "Engine CC: High to Low" },
  { value: "new_arrivals", label: "New Arrivals" },
];

export const MOCK_VEHICLES = [
  {
    vehicle_id: 1,
    ref_code: "REF-10001",
    title: "2020 Toyota Corolla Fielder Hybrid",
    subtitle: "1.5 Hybrid G WxB Edition · NKE165G · Grade 4.5 B",
    category: "used_car",
    make: "Toyota",
    model: "Corolla Fielder",
    model_code: "NKE165G",
    fuel: "Hybrid",
    body_type: "Wagon",
    transmission: "CVT",
    steering: "Right Hand Drive (RHD)",
    shipping_from: "Japan",
    port: "Yokohama Port, Japan",
    price: 8400,
    original_price: 9350,
    discount_pct: 10,
    manufacture_year: 2020,
    manufacture_month: 6,
    mileage_km: 62000,
    engine_cc: 1500,
    color: "Pearl White",
    drive: "2WD (Front Wheel Drive)",
    interior: "Dark Fabric / 5 Seats",
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
    ],
    reviews: [
      {
        id: 1,
        author: "David M.",
        country: "Kenya",
        rating: 5,
        comment: "Clean inspection sheet and smooth export paperwork.",
      },
    ],
  },
  {
    vehicle_id: 2,
    ref_code: "REF-10002",
    title: "2019 Toyota Land Cruiser Prado TX",
    subtitle: "2.7 TX Package · TRJ150W · Grade 4.5 A",
    category: "used_car",
    make: "Toyota",
    model: "Land Cruiser Prado",
    model_code: "TRJ150W",
    fuel: "Petrol",
    body_type: "SUV",
    transmission: "Automatic",
    steering: "Right Hand Drive (RHD)",
    shipping_from: "UAE",
    port: "Jebel Ali Port, UAE",
    price: 29500,
    original_price: 31050,
    discount_pct: 5,
    manufacture_year: 2019,
    manufacture_month: 3,
    mileage_km: 78500,
    engine_cc: 2700,
    color: "Attitude Black",
    drive: "4WD",
    interior: "Beige Leather / 7 Seats",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80",
    ],
    reviews: [],
  },
  {
    vehicle_id: 3,
    ref_code: "REF-10003",
    title: "2018 Nissan X-Trail 2.0X",
    subtitle: "2.0X Emergency Brake Pkg · DBA-T32 · Grade 4.0 B",
    category: "used_car",
    make: "Nissan",
    model: "X-Trail",
    model_code: "DBA-T32",
    fuel: "Petrol",
    body_type: "SUV",
    transmission: "CVT",
    steering: "Right Hand Drive (RHD)",
    shipping_from: "Singapore",
    port: "PSA Port, Singapore",
    price: 11200,
    original_price: 13175,
    discount_pct: 15,
    manufacture_year: 2018,
    manufacture_month: 9,
    mileage_km: 84000,
    engine_cc: 2000,
    color: "Brilliant Silver",
    drive: "2WD",
    interior: "Black Cloth / 5 Seats",
    images: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80",
    ],
    reviews: [],
  },
  {
    vehicle_id: 4,
    ref_code: "REF-10004",
    title: "2017 Isuzu Elf Light Duty Truck",
    subtitle: "3.0 Diesel Flatbed · NPR85 · Commercial Grade",
    category: "used_truck",
    make: "Isuzu",
    model: "Elf",
    model_code: "NPR85",
    fuel: "Diesel",
    body_type: "Truck",
    transmission: "Manual",
    steering: "Right Hand Drive (RHD)",
    shipping_from: "Japan",
    port: "Nagoya Port, Japan",
    price: 15800,
    original_price: 15800,
    discount_pct: 0,
    manufacture_year: 2017,
    manufacture_month: 11,
    mileage_km: 115000,
    engine_cc: 3000,
    color: "Arc White",
    drive: "2WD",
    interior: "Grey Vinyl / 3 Seats",
    images: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80",
    ],
    reviews: [],
  },
  {
    vehicle_id: 5,
    ref_code: "REF-10005",
    title: "2018 Isuzu Elf Shuttle Bus",
    subtitle: "3.0 Diesel 26-Seater · NPR85 · Tour Spec",
    category: "used_bus",
    make: "Isuzu",
    model: "Elf",
    model_code: "NPR85",
    fuel: "Diesel",
    body_type: "Bus",
    transmission: "Manual",
    steering: "Right Hand Drive (RHD)",
    shipping_from: "Thailand",
    port: "Laem Chabang Port, Thailand",
    price: 18900,
    original_price: 20430,
    discount_pct: 7.5,
    manufacture_year: 2018,
    manufacture_month: 4,
    mileage_km: 96000,
    engine_cc: 3000,
    color: "White / Silver",
    drive: "2WD",
    interior: "High-Back Fabric / 26 Seats",
    images: [
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1000&q=80",
    ],
    reviews: [],
  },
];

export async function fetchVehicles(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== "all") params.append("category", filters.category);
    if (filters.countries?.length) params.append("countries", filters.countries.join(","));
    if (filters.transmissions?.length) params.append("transmissions", filters.transmissions.join(","));
    if (filters.make) params.append("make", filters.make);
    if (filters.model) params.append("model", filters.model);
    if (filters.fuel) params.append("fuel", filters.fuel);
    if (filters.maxPrice) params.append("max_price", filters.maxPrice);
    if (filters.minYear) params.append("min_year", filters.minYear);
    if (filters.minEngineCc) params.append("min_engine_cc", filters.minEngineCc);
    if (filters.sortBy) params.append("sort_by", filters.sortBy);

    const res = await fetch(`${API_BASE}/vehicles?${params.toString()}`);
    if (!res.ok) throw new Error("API unavailable");
    return await res.json();
  } catch {
    let list = [...MOCK_VEHICLES];

    if (filters.category && filters.category !== "all") {
      list = list.filter((v) => v.category === filters.category);
    }
    if (filters.countries?.length) {
      list = list.filter((v) => filters.countries.includes(v.shipping_from));
    }
    if (filters.transmissions?.length) {
      list = list.filter((v) => filters.transmissions.includes(v.transmission));
    }
    if (filters.make) {
      list = list.filter((v) => v.make === filters.make);
    }
    if (filters.model) {
      list = list.filter((v) => v.model === filters.model);
    }
    if (filters.fuel) {
      list = list.filter((v) => v.fuel.toLowerCase() === filters.fuel.toLowerCase());
    }
    if (filters.maxPrice) {
      list = list.filter((v) => v.price <= Number(filters.maxPrice));
    }
    if (filters.minYear) {
      list = list.filter((v) => v.manufacture_year >= Number(filters.minYear));
    }
    if (filters.minEngineCc) {
      list = list.filter((v) => v.engine_cc >= Number(filters.minEngineCc));
    }

    const sorters = {
      price_low_to_high: (a, b) => a.price - b.price,
      price_high_to_low: (a, b) => b.price - a.price,
      discount_high_to_low: (a, b) => b.discount_pct - a.discount_pct,
      year_new_to_old: (a, b) => b.manufacture_year - a.manufacture_year,
      year_old_to_new: (a, b) => a.manufacture_year - b.manufacture_year,
      engine_high_to_low: (a, b) => b.engine_cc - a.engine_cc,
      new_arrivals: (a, b) => b.vehicle_id - a.vehicle_id,
    };
    if (filters.sortBy && sorters[filters.sortBy]) {
      list.sort(sorters[filters.sortBy]);
    }
    return list;
  }
}