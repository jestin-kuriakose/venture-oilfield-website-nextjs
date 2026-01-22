import { Metadata } from "next";
import { generateMetadata } from "@/lib/metadata";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { ProductGallery } from "@/components/gallery/ProductGallery";

export const metadata: Metadata = generateMetadata({
  title: "Gallery",
  description:
    "Browse our product gallery showcasing premium industrial equipment including check valves, expansion bellows, flanges, and tube fittings for the oil and gas industry.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <ProductGallery />
    </>
  );
}
