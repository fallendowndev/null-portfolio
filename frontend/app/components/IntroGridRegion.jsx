"use client";

import { useRef } from "react";

export default function IntroGridRegion({ children }) {
  const regionRef = useRef(null);

  function handlePointerMove(event) {
    const region = regionRef.current;
    if (!region) return;

    const bounds = region.getBoundingClientRect();
    region.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    region.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
    region.dataset.active = "true";
  }

  function handlePointerLeave() {
    if (regionRef.current) regionRef.current.dataset.active = "false";
  }

  return (
    <div
      className="intro-grid-region"
      data-active="false"
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      ref={regionRef}
    >
      {children}
    </div>
  );
}
