import { Metadata } from "next";

const siteConfig = {
  name: "Venture Oilfield Solutions",
  fullName: "Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L.",
  description:
    "Leading retail and wholesale trading company in Kuwait specializing in oil and gas equipment, supplies, and solutions. Your trusted partner in the energy sector.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ventureoilfield.com",
  ogImage: "/home.png",
  location: "Kuwait",
  links: {
    email: "sales@ventureoilfield.com",
  },
};

export function generateMetadata({
  title,
  description,
  image,
  path = "",
}: {
  title: string;
  description?: string;
  image?: string;
  path?: string;
}): Metadata {
  const metaTitle = `${title} | ${siteConfig.name}`;
  const metaDescription = description || siteConfig.description;
  const metaImage = image || siteConfig.ogImage;
  const url = `${siteConfig.url}${path}`;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: [
      "oil and gas Kuwait",
      "oilfield solutions Kuwait",
      "pipe fittings Kuwait",
      "valves Kuwait",
      "electrical products Kuwait",
      "instrumentation Kuwait",
      "safety equipment Kuwait",
      "oil field equipment Kuwait",
      "energy sector Kuwait",
      "wholesale trading Kuwait",
      "retail trading Kuwait",
    ],
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: metaTitle,
      description: metaDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export { siteConfig };
