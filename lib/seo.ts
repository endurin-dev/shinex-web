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
      siteName: "ShineX Property Services",
      locale: "en_AU",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
