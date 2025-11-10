import { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateMetadata as genMeta } from "@/lib/metadata";
import {
  productCategories,
  getCategoryBySlug,
  ProductCategory,
} from "@/lib/product-categories";
import { CategoryHero } from "@/components/products/CategoryHero";
import { ProductsList } from "@/components/products/ProductsList";

interface Props {
  params: {
    category: string;
  };
}

export async function generateStaticParams() {
  return productCategories.map((category) => ({
    category: category.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategoryBySlug(params.category);

  if (!category) {
    return genMeta({
      title: "Category Not Found",
      description: "The requested product category could not be found.",
      path: `/products/${params.category}`,
    });
  }

  return genMeta({
    title: category.name,
    description: `${category.description} - Available in Kuwait from Venture Oilfield Solutions.`,
    path: `/products/${params.category}`,
  });
}

export default function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug(params.category);

  if (!category) {
    notFound();
  }

  return (
    <>
      <CategoryHero category={category} />
      <ProductsList category={category} />
    </>
  );
}
