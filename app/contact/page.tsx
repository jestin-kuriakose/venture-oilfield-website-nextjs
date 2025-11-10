import { Metadata } from "next";
import { generateMetadata } from "@/lib/metadata";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const metadata: Metadata = generateMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Venture Oilfield Solutions. Contact us for inquiries, quotes, or support. We're here to help with your oilfield equipment needs.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <div className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </div>
    </>
  );
}
