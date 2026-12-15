import type { MetadataRoute } from "next";
import { getPublicGallery } from "@/lib/content-store";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const publicPaths = [
  "/",
  "/services",
  "/pricing",
  "/about",
  "/contact",
  "/faq",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [...publicPaths];
  if ((await getPublicGallery()).length > 0) paths.push("/gallery");

  return paths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }));
}
