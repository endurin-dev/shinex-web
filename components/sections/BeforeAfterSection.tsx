import SectionHeading from "@/components/ui/SectionHeading";
import CompareSlider from "@/components/ui/CompareSlider";
import { getPublicGallery } from "@/lib/content-store";
import Link from "next/link";

export default async function BeforeAfterSection() {
  const items = await getPublicGallery();
  if (items.length === 0) return null;

  return (
    <section className="gallery-section section-wrap" data-scroll-reveal aria-label="Before and after gallery">
      <SectionHeading
        centered
        title={<>Before-and-After Cleaning Gallery</>}
        subtitle="See the amazing difference our professional cleaning makes!"
      />

      <div className="before-grid">
        {items.slice(0, 4).map((item) => (
          <CompareSlider key={item.title} {...item} />
        ))}
      </div>

      <p className="gallery-hint">Drag the slider on each photo to compare</p>
      <Link className="button button--outline gallery-view-all" href="/gallery">
        View all before-and-after photos <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}