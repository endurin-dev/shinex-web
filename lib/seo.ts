import type { Metadata } from "next";

export const SITE_URL = "https://www.shinexproperty.com.au";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const brandedTitle = `${title} | ShineX Property Services`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: brandedTitle,
      description,
      url: path,
      images: [
        {
          url: "/images/hero-placeholder.webp",
          alt: "ShineX cleaning professional at work in Perth",
        },
      ],
      siteName: "ShineX Property Services",
      locale: "en_AU",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [
        {
          url: "/images/hero-placeholder.webp",
          alt: "ShineX cleaning professional at work in Perth",
        },
      ],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
