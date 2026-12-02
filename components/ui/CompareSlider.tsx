"use client";

import { useState } from "react";

type Props = { title: string; before: string; after: string };

export default function CompareSlider({ title, before, after }: Props) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="compare" style={{ "--pos": `${pos}%` } as React.CSSProperties}>
      <div className="compare-img" style={{ backgroundImage: `url("${after}")` }} />
      <div className="compare-img compare-before" style={{ backgroundImage: `url("${before}")` }} />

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