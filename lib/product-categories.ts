export type ProductCategory =
  | "pipe-fittings"
  | "valves"
  | "electrical"
  | "oilfield"
  | "instrumentation"
  | "safety";

export interface CategoryDetail {
  id: ProductCategory;
  name: string;
  description: string;
  image: string;
  products: string[];
}

export const productCategories: CategoryDetail[] = [
  {
    id: "pipe-fittings",
    name: "Pipe Fittings",
    description:
      "Comprehensive range of pipe fittings for all industrial applications in Kuwait's oil and gas sector.",
    image: "/pipe-fittings.png",
    products: [
      "Carbon Steel Pipes",
      "Stainless Steel Pipes",
      "Alloy Steel Pipes",
      "Duplex Stainless-Steel Pipes",
      "Inconel and Hastelloy Pipes",
      "HDPE (High-Density Polyethylene) Pipes",
      "PVC (Polyvinyl Chloride) Pipes",
      "Seamless Pipes",
      "Welded Pipes",
      "ERW (Electric Resistance Welded) Pipes",
      "LSAW (Longitudinal Submerged Arc Welded) Pipes",
      "SAW (Submerged Arc Welded) Pipes",
      "Casing and Tubing",
      "Line Pipes",
      "Drill Pipes",
      "Elbows",
      "Tees",
      "Reducers",
      "Couplings",
      "Flanges",
      "Nipples",
      "Swages",
      "Crosses",
      "Caps",
      "Adapters",
      "Olets (Weldolets, Sockolets, etc.)",
      "Gaskets",
      "Stud Bolts",
      "Expansion Joints",
      "Strainers",
      "Sight Glasses",
      "Hose and Hose Fittings",
      "Manifolds",
      "Joints and Clamps",
      "Compression Fittings",
      "Quick Couplings",
    ],
  },
  {
    id: "valves",
    name: "Valves",
    description:
      "Complete range of manual, pneumatic, hydraulic, and electric valves for precise flow control.",
    image: "/valves-products.png",
    products: [
      "Gate Valves",
      "Globe Valves",
      "Check Valves",
      "Ball Valves",
      "Butterfly Valves",
      "Manual Valves",
      "Pneumatic Valves",
      "Hydraulic Valves",
      "Electric Valves",
    ],
  },
  {
    id: "oilfield",
    name: "Oil Field Related Items",
    description:
      "Specialized equipment and supplies for oil field operations in Kuwait.",
    image: "/oil-field-products.png",
    products: [
      "Drill Bits",
      "Drill Pipes",
      "Drill Collars",
      "Casing Pipes",
      "Tubing Pipes",
      "Pup Joints",
      "Crossover Subs",
    ],
  },
  {
    id: "electrical",
    name: "Electrical Products",
    description:
      "Extensive range of electrical products for industrial and oilfield applications.",
    image: "/electrical-products.png",
    products: [
      "Cables & Wires (Armoured & Unarmoured Explosion Proof)",
      "Light Fittings (LED & Fluorescent)",
      "Conduit Pipes & Fittings (PVC & GI)",
      "Cable Glands (BW & CW)",
      "Earthing & Lightning Protection (Copper & GI)",
      "Cable Pulling Accessories (Rollers & Winches)",
      "Cadweld (Moulds & Powder)",
    ],
  },
  {
    id: "instrumentation",
    name: "Instrumentation Products",
    description:
      "Precision instrumentation products for monitoring and control systems.",
    image: "/instrumentation-products.png",
    products: [
      "Seamless Tubes (Carbon Steel & Stainless Steel)",
      "Copper Tubes (Soft & Hard)",
      "Monel Tubing (K500 & 400)",
      "Tube Fittings (Single Ferrule & Double Ferrule)",
      "Tee Fittings (Equal & Unequal)",
      "Valves (Needle & Manifold)",
      "Pressure Gauges (Bourdon & Diaphragm)",
      "Thermometers (Bi-Metallic & Mercury)",
    ],
  },
  {
    id: "safety",
    name: "Safety Products",
    description:
      "Comprehensive range of safety products to protect your workforce and operations.",
    image: "/safety-products.png",
    products: [
      "Safety Belts (Full Body Harness & Lanyard)",
      "First Aid Boxes (Small & Large)",
      "Eyewash Stations (Portable & Fixed)",
      "Shower Stations (Emergency & Regular)",
      "Safety Flashlights (Rechargeable & Disposable)",
      "Breathing Apparatus (Self-Contained & Supplied-Air)",
      "Ladders (Aluminium & Fiberglass)",
      "Scaffolding Towers (Mobile & Stationary)",
      "Windsocks (Nylon & Polyester)",
      "Lockouts (Electrical & Mechanical)",
      "Multi-Gas Detectors (Portable & Fixed)",
      "Gas Alarms (Sounder & Strobe)",
    ],
  },
];

export function getCategoryById(
  id: ProductCategory
): CategoryDetail | undefined {
  return productCategories.find((cat) => cat.id === id);
}

export function getCategoryBySlug(slug: string): CategoryDetail | undefined {
  return productCategories.find((cat) => cat.id === slug);
}
