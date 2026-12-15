import type { Metadata } from "next";
import CompareSlider from "@/components/ui/CompareSlider";
import Link from "next/link";
import { getPublicGallery } from "@/lib/content-store";
import { createPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const items = await getPublicGallery();

  return createPageMetadata({
    title: "Before and After Cleaning Gallery Perth",
    description:
      "Browse ShineX Property Services' before-and-after cleaning photos from homes and businesses across Perth.",
    path: "/gallery",
    noIndex: items.length === 0,
  });
}

export default async function GalleryPage() {
  const items = await getPublicGallery();

  return (
    <div className="gallery-page">
      <header className="gallery-page-hero">
        <p className="eyebrow">SHINEX PROPERTY SERVICES · PERTH, WA</p>
        <h1>Before &amp; after cleaning gallery</h1>
        <p>Explore our cleaning transformations. Drag each slider to compare the before and after.</p>
      </header>

      <section className="gallery-page-content" aria-label="Before-and-after cleaning photos">
        {items.length > 0 ? (
          <div className="gallery-page-grid">
            {items.map((item) => (
              <CompareSlider key={item.id} {...item} />
            ))}
          </div>
        ) : (
          <p>
            We’re preparing photos of completed ShineX projects. In the meantime,{" "}
            <Link href="/contact">contact us about a cleaning service</Link>.
          </p>
        )}
      </section>
    </div>
  );
}
