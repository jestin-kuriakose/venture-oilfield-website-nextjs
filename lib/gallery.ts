export type GalleryCategory = "operations" | "facilities" | "products" | "projects";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  title: string;
  description?: string;
}

export const categoryInfo: Record<GalleryCategory, { name: string; description: string }> = {
  operations: {
    name: "Operations",
    description: "Our team in action across various oilfield operations",
  },
  facilities: {
    name: "Facilities",
    description: "State-of-the-art facilities and infrastructure",
  },
  products: {
    name: "Products",
    description: "High-quality equipment and supplies we offer",
  },
  projects: {
    name: "Projects",
    description: "Completed projects and installations",
  },
};

// Placeholder images - Replace with actual images
export const galleryImages: GalleryImage[] = [
  {
    id: "ops-001",
    src: "https://images.unsplash.com/photo-1589492477829-c7f1f2b6e4c7?w=800&q=80",
    alt: "Drilling operations",
    category: "operations",
    title: "Offshore Drilling Operations",
    description: "Advanced drilling operations in offshore location",
  },
  {
    id: "ops-002",
    src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    alt: "Field operations",
    category: "operations",
    title: "Field Equipment Setup",
    description: "Equipment installation and setup at field location",
  },
  {
    id: "ops-003",
    src: "https://images.unsplash.com/photo-1621544342-ec6dd43f9f59?w=800&q=80",
    alt: "Maintenance work",
    category: "operations",
    title: "Equipment Maintenance",
    description: "Regular maintenance and inspection procedures",
  },
  {
    id: "fac-001",
    src: "https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b?w=800&q=80",
    alt: "Warehouse facility",
    category: "facilities",
    title: "Main Warehouse",
    description: "Our primary storage and distribution facility",
  },
  {
    id: "fac-002",
    src: "https://images.unsplash.com/photo-1586528116493-a029325540fa?w=800&q=80",
    alt: "Office building",
    category: "facilities",
    title: "Corporate Headquarters",
    description: "Modern office facilities for our team",
  },
  {
    id: "fac-003",
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    alt: "Storage yard",
    category: "facilities",
    title: "Equipment Storage Yard",
    description: "Secure storage for heavy equipment and materials",
  },
  {
    id: "prod-001",
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    alt: "Drilling equipment",
    category: "products",
    title: "Drilling Equipment Range",
    description: "Comprehensive selection of drilling tools",
  },
  {
    id: "prod-002",
    src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
    alt: "Safety equipment",
    category: "products",
    title: "Safety Gear Collection",
    description: "Premium safety equipment and PPE",
  },
  {
    id: "prod-003",
    src: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=800&q=80",
    alt: "Valves and pumps",
    category: "products",
    title: "Valves & Pumps",
    description: "Industrial pumps and valve systems",
  },
  {
    id: "proj-001",
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    alt: "Completed installation",
    category: "projects",
    title: "Pipeline Installation Project",
    description: "Successfully completed pipeline infrastructure",
  },
  {
    id: "proj-002",
    src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
    alt: "Safety system installation",
    category: "projects",
    title: "Safety System Upgrade",
    description: "Comprehensive safety system implementation",
  },
  {
    id: "proj-003",
    src: "https://images.unsplash.com/photo-1621544342-ec6dd43f9f59?w=800&q=80",
    alt: "Equipment commissioning",
    category: "projects",
    title: "Equipment Commissioning",
    description: "New equipment installation and commissioning",
  },
];
