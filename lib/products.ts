export type ProductCategory =
  | "pipe-fittings"
  | "valves"
  | "electrical"
  | "oilfield"
  | "instrumentation"
  | "safety";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  features?: string[];
  image?: string;
}

export const categoryInfo: Record<
  ProductCategory,
  { name: string; description: string; image?: string }
> = {
  "pipe-fittings": {
    name: "Pipe Fittings",
    description:
      "Comprehensive range of high-quality pipe fittings for various industrial applications",
    image: "/pipe-fittings.png",
  },
  valves: {
    name: "Valves",
    description:
      "Industrial valves for precise flow control and system management",
  },
  electrical: {
    name: "Electrical Products",
    description:
      "Complete electrical solutions for industrial and oilfield applications",
  },
  oilfield: {
    name: "Oil Field Related Items",
    description:
      "Specialized equipment and supplies for oil field operations",
  },
  instrumentation: {
    name: "Instrumentation Products",
    description:
      "Precision instruments for monitoring, control, and measurement",
  },
  safety: {
    name: "Safety Products",
    description:
      "Industry-leading safety equipment to protect your workforce",
  },
};

export const products: Product[] = [
  // Pipe Fittings
  {
    id: "pf-001",
    name: "Butt Weld Fittings",
    category: "pipe-fittings",
    description:
      "High-quality butt weld fittings including elbows, tees, reducers, and caps",
    features: [
      "ASME B16.9 compliant",
      "Various materials available",
      "Multiple size ranges",
      "Seamless and welded options",
    ],
  },
  {
    id: "pf-002",
    name: "Threaded Fittings",
    category: "pipe-fittings",
    description:
      "NPT and BSP threaded fittings for easy installation and maintenance",
    features: [
      "ASME B16.11 standard",
      "Forged construction",
      "High-pressure rated",
      "Corrosion resistant",
    ],
  },
  {
    id: "pf-003",
    name: "Socket Weld Fittings",
    category: "pipe-fittings",
    description:
      "Socket weld fittings for permanent, leak-proof connections",
    features: [
      "ASME B16.11 compliant",
      "Easy installation",
      "High strength",
      "Various pressure classes",
    ],
  },
  {
    id: "pf-004",
    name: "Flanges",
    category: "pipe-fittings",
    description:
      "Wide range of flanges including weld neck, slip-on, blind, and threaded",
    features: [
      "ASME B16.5 standard",
      "Multiple facing types",
      "Class 150 to 2500",
      "Carbon and stainless steel",
    ],
  },
  {
    id: "pf-005",
    name: "Pipe Nipples",
    category: "pipe-fittings",
    description:
      "Threaded pipe nipples in various lengths and materials",
    features: [
      "Close, short, and long nipples",
      "Schedule 40 and 80",
      "Black and galvanized",
      "Custom lengths available",
    ],
  },
  {
    id: "pf-006",
    name: "Pipe Caps & Plugs",
    category: "pipe-fittings",
    description:
      "End caps and plugs for sealing pipe ends",
    features: [
      "Threaded and welded options",
      "Various materials",
      "Multiple sizes",
      "High-pressure rated",
    ],
  },

  // Valves
  {
    id: "valve-001",
    name: "Ball Valves",
    category: "valves",
    description:
      "Industrial ball valves for on/off and throttling applications",
    features: [
      "Full port and reduced port",
      "2-piece and 3-piece designs",
      "Manual and automated options",
      "API 6D compliant",
    ],
  },
  {
    id: "valve-002",
    name: "Gate Valves",
    category: "valves",
    description:
      "Heavy-duty gate valves for isolation service",
    features: [
      "Rising and non-rising stem",
      "Wedge and parallel slide designs",
      "API 600 and API 6D standards",
      "Class 150 to 2500",
    ],
  },
  {
    id: "valve-003",
    name: "Globe Valves",
    category: "valves",
    description:
      "Precision globe valves for flow regulation",
    features: [
      "Excellent throttling capability",
      "Y-pattern and angle designs",
      "ASME B16.34 compliant",
      "Renewable seat rings",
    ],
  },
  {
    id: "valve-004",
    name: "Check Valves",
    category: "valves",
    description:
      "Non-return valves to prevent backflow",
    features: [
      "Swing and lift designs",
      "Silent check options",
      "Spring-loaded models",
      "API 594 standard",
    ],
  },
  {
    id: "valve-005",
    name: "Butterfly Valves",
    category: "valves",
    description:
      "Compact butterfly valves for large diameter applications",
    features: [
      "Wafer and lug styles",
      "Resilient and metal seated",
      "Manual and actuated",
      "API 609 compliant",
    ],
  },

  // Electrical Products
  {
    id: "elec-001",
    name: "Cables & Wiring",
    category: "electrical",
    description:
      "Industrial-grade electrical cables for power and control",
    features: [
      "Various voltage ratings",
      "Armored and flexible options",
      "Flame retardant",
      "Oil and chemical resistant",
    ],
  },
  {
    id: "elec-002",
    name: "Junction Boxes",
    category: "electrical",
    description:
      "Weatherproof and explosion-proof electrical enclosures",
    features: [
      "IP65/IP66 rated",
      "Corrosion resistant",
      "Multiple entry points",
      "ATEX certified options",
    ],
  },
  {
    id: "elec-003",
    name: "Lighting Systems",
    category: "electrical",
    description:
      "Industrial and hazardous area lighting solutions",
    features: [
      "LED and conventional options",
      "Explosion-proof designs",
      "Energy efficient",
      "Long service life",
    ],
  },
  {
    id: "elec-004",
    name: "Control Panels",
    category: "electrical",
    description:
      "Custom-built control and distribution panels",
    features: [
      "Modular design",
      "UL/CE certified",
      "Custom configurations",
      "Built-in protection",
    ],
  },

  // Oil Field Related Items
  {
    id: "oil-001",
    name: "Drilling Equipment",
    category: "oilfield",
    description:
      "Essential drilling tools and equipment for oil field operations",
    features: [
      "API certified",
      "High durability",
      "Various sizes available",
      "Compatible with standard systems",
    ],
  },
  {
    id: "oil-002",
    name: "Wellhead Equipment",
    category: "oilfield",
    description:
      "Wellhead components and Christmas tree assemblies",
    features: [
      "API 6A compliant",
      "Pressure tested",
      "Corrosion resistant",
      "Complete assemblies available",
    ],
  },
  {
    id: "oil-003",
    name: "Pumps & Compressors",
    category: "oilfield",
    description:
      "Heavy-duty pumps and compressors for oil field applications",
    features: [
      "High-pressure rated",
      "Continuous duty",
      "Easy maintenance",
      "Various configurations",
    ],
  },
  {
    id: "oil-004",
    name: "Drilling Fluids & Chemicals",
    category: "oilfield",
    description:
      "Specialized chemicals and drilling mud systems",
    features: [
      "Temperature stable",
      "Environmentally compliant",
      "Custom formulations",
      "Technical support available",
    ],
  },

  // Instrumentation Products
  {
    id: "inst-001",
    name: "Pressure Gauges",
    category: "instrumentation",
    description:
      "Precision pressure measurement instruments",
    features: [
      "Analog and digital options",
      "Various pressure ranges",
      "High accuracy",
      "Chemical filled for vibration",
    ],
  },
  {
    id: "inst-002",
    name: "Flow Meters",
    category: "instrumentation",
    description:
      "Advanced flow measurement systems for liquids and gases",
    features: [
      "Turbine, vortex, and ultrasonic types",
      "High accuracy",
      "Digital output",
      "Custody transfer approved",
    ],
  },
  {
    id: "inst-003",
    name: "Temperature Sensors",
    category: "instrumentation",
    description:
      "RTD and thermocouple temperature measurement devices",
    features: [
      "Wide temperature range",
      "Fast response time",
      "Various probe designs",
      "Explosion-proof options",
    ],
  },
  {
    id: "inst-004",
    name: "Level Transmitters",
    category: "instrumentation",
    description:
      "Tank and vessel level monitoring solutions",
    features: [
      "Radar and ultrasonic technology",
      "4-20mA and digital output",
      "Intrinsically safe",
      "Remote configuration",
    ],
  },
  {
    id: "inst-005",
    name: "Control Valves",
    category: "instrumentation",
    description:
      "Automated control valves with pneumatic or electric actuators",
    features: [
      "Precise control",
      "Various trim options",
      "Fail-safe designs",
      "Positioner options",
    ],
  },

  // Safety Products
  {
    id: "safe-001",
    name: "Personal Protective Equipment",
    category: "safety",
    description:
      "Comprehensive PPE kits including helmets, gloves, and coveralls",
    features: [
      "Industry certified",
      "Comfortable design",
      "Durable materials",
      "Various sizes available",
    ],
  },
  {
    id: "safe-002",
    name: "Gas Detection Systems",
    category: "safety",
    description:
      "Fixed and portable gas monitoring equipment",
    features: [
      "Multi-gas detection",
      "Real-time monitoring",
      "Audible and visual alarms",
      "Data logging capability",
    ],
  },
  {
    id: "safe-003",
    name: "Fire Safety Equipment",
    category: "safety",
    description:
      "Fire extinguishers, suppression systems, and safety equipment",
    features: [
      "Various extinguisher types",
      "Automatic systems available",
      "Compliant with standards",
      "Regular inspection service",
    ],
  },
  {
    id: "safe-004",
    name: "Fall Protection",
    category: "safety",
    description:
      "Harnesses, lanyards, and fall arrest systems",
    features: [
      "Load tested and certified",
      "Adjustable sizing",
      "Shock absorbing lanyards",
      "Complete kits available",
    ],
  },
  {
    id: "safe-005",
    name: "Emergency Eyewash & Showers",
    category: "safety",
    description:
      "Safety showers and eyewash stations for emergency response",
    features: [
      "ANSI Z358.1 compliant",
      "Stainless steel construction",
      "Freeze protection options",
      "Easy installation",
    ],
  },
];
