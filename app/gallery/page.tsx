import type { Metadata } from "next";
import CompareSlider from "@/components/ui/CompareSlider";
import { getPublicGallery } from "@/lib/content-store";
import { createPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Before and After Cleaning Gallery Perth",
  description:
    "Browse ShineX Property Services' before-and-after cleaning photos from homes and businesses across Perth.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const items = await getPublicGallery();

  return (
    <main className="gallery-page">
      <header className="gallery-page-hero">
        <p className="eyebrow">SHINEX PROPERTY SERVICES · PERTH, WA</p>
        <h1>Before &amp; after cleaning gallery</h1>
        <p>Explore our cleaning transformations. Drag each slider to compare the before and after.</p>
      </header>

      <section className="gallery-page-content" aria-label="All before-and-after cleaning photos">
        <div className="gallery-page-grid">
          {items.map((item) => (
            <CompareSlider key={item.id} {...item} />
          ))}
        </div>
      </section>
    </main>
  );
}
