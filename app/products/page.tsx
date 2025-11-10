import { Metadata } from "next";
import { generateMetadata } from "@/lib/metadata";
import { ProductsHero } from "@/components/products/ProductsHero";
import { CategoryGrid } from "@/components/products/CategoryGrid";

export const metadata: Metadata = generateMetadata({
  title: "Products & Services",
  description:
    "Explore our comprehensive range of oil and gas equipment and supplies in Kuwait. From pipe fittings to safety gear, we provide quality solutions for the energy sector.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <ProductsHero />
      <CategoryGrid />
    </>
  );
}
