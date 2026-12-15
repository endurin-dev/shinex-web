"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { title: string; before: string; after: string };

export default function CompareSlider({ title, before, after }: Props) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="compare" style={{ "--pos": `${pos}%` } as React.CSSProperties}>
      <Image className="compare-img" src={after} alt={`${title} after cleaning`} width={800} height={640} sizes="(max-width: 560px) 100vw, 25vw" />
      <Image className="compare-img compare-before" src={before} alt={`${title} before cleaning`} width={800} height={640} sizes="(max-width: 560px) 100vw, 25vw" />

      <span className="compare-tag compare-tag--before">Before</span>
      <span className="compare-tag compare-tag--after">After</span>

      <div className="compare-handle" aria-hidden="true">
        <span>‹ ›</span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="compare-range"
        aria-label={`${title}: drag to compare before and after`}
      />

      <figcaption className="compare-title">{title}</figcaption>
    </figure>
  );
}