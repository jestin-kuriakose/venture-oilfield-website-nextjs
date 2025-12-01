import { Metadata } from "next";
import { generateMetadata } from "@/lib/metadata";
import { AboutHero } from "@/components/about/AboutHero";
import { MissionVision } from "@/components/about/MissionVision";
import { FieldsOfActivity } from "@/components/about/FieldsOfActivity";
import { CoreValues } from "@/components/about/CoreValues";
import { Certifications } from "@/components/about/Certifications";

export const metadata: Metadata = generateMetadata({
  title: "About Us",
  description:
    "Learn about Venture Oilfield Solutions - our mission, vision, values, and commitment to excellence in Kuwait's oil and gas industry.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <FieldsOfActivity />
      <CoreValues />
      <Certifications />
    </>
  );
}
