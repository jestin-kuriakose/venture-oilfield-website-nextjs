import { Metadata } from "next";
import { generateMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { StatsSection } from "@/components/home/StatsSection";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = generateMetadata({
  title: "Home",
  description:
    "Venture Oilfield Solutions - Your trusted partner in oil and gas equipment, supplies, and solutions. Leading retail and wholesale trading company in the energy sector.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseUs />
      <StatsSection />
      <CTASection />
    </>
  );
}
