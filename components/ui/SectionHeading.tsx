type Props = { eyebrow?: string; title: React.ReactNode; centered?: boolean; subtitle?: string };
export default function SectionHeading({ eyebrow, title, centered = false, subtitle }: Props) {
  return (
    <div className={`section-heading ${centered ? "section-heading--center" : ""}`}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
